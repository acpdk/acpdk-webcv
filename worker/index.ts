// acpdk.com Worker: serves the static assets from dist/ and handles the contact form.
// The newsletter is closed: sign-ups are gone, but the unsubscribe link of emails already sent keeps working
// (HMAC-signed, the same tokens as web-acpdk) as long as UNSUBSCRIBE_SECRET does not change.

import { CONTACT_ACTION, type ContactResult, contactResultPath, LIMITS } from "../src/app/contact.ts";
import { type Lang, langOf } from "../src/app/i18n.ts";
import { NEWSLETTER, type Result, resultPath } from "../src/app/newsletter.ts";
import { owner } from "../src/app/site.ts";

interface Env {
  ASSETS: Fetcher;
  CONTACT_LIMIT?: RateLimit;
  DAILY_CONTACT_LIMIT?: string;
  CONTACT_FROM?: string;
  LIMITS?: KVNamespace;
  TURNSTILE_SECRET?: string;
  TURNSTILE_SECRET_KEY?: string;
  TURNSTILE_VERIFY_URL?: string;
  RESEND_API_KEY?: string;
  UNSUBSCRIBE_SECRET?: string;
  SITE_URL?: string;
  RESEND_BASE_URL?: string;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const BODY_BYTES = 8 * 1024;
// Daily cap on contact messages, for the same reason.
const DAILY_CONTACT_LIMIT = 30;
const URLS = /https?:\/\/|www\./gi;
const HAS_URL = /https?:\/\/|www\./i;
const encoder = new TextEncoder();

const clean = (value: unknown, max: number) =>
  (typeof value === "string" ? value : "").replace(/\s+/g, " ").trim().slice(0, max);

async function sign(value: string, secret: string): Promise<string> {
  const key = await crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, [
    "sign",
  ]);
  const mac = new Uint8Array(await crypto.subtle.sign("HMAC", key, encoder.encode(value.trim().toLowerCase())));
  return [...mac]
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("")
    .slice(0, 32);
}

const unsubscribeToken = (email: string, secret: string) => sign(email, secret);

function sameToken(a: string, b: string): boolean {
  if (a.length !== b.length) {
    return false;
  }
  let diff = 0;
  for (let index = 0; index < a.length; index += 1) {
    diff |= a.charCodeAt(index) ^ b.charCodeAt(index);
  }
  return diff === 0;
}

const noStore = { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" };

const redirect = (location: string) => new Response(null, { status: 303, headers: { ...noStore, Location: location } });
const go = (site: string, result: Result) => redirect(`${site}${resultPath(result)}`);
const goContact = (site: string, lang: Lang, result: ContactResult) =>
  redirect(`${site}${contactResultPath(lang, result)}`);

// Language of the page that sent a request, for the errors raised before the form is read.
function refererLang(request: Request): Lang {
  try {
    return langOf(new URL(request.headers.get("referer") ?? "").pathname);
  } catch {
    return "es";
  }
}

const text = (status: number, body: string, extra: Record<string, string> = {}) =>
  new Response(body, { status, headers: { ...noStore, "Content-Type": "text/plain; charset=utf-8", ...extra } });

class Resend {
  constructor(
    private readonly key: string,
    private readonly base: string,
  ) {}

  async call(method: string, path: string, body?: unknown, idempotencyKey?: string): Promise<Response> {
    const headers: Record<string, string> = { Authorization: `Bearer ${this.key}`, "User-Agent": "acpdk-webcv" };
    if (body !== undefined) {
      headers["Content-Type"] = "application/json";
    }
    if (idempotencyKey !== undefined) {
      headers["Idempotency-Key"] = idempotencyKey;
    }
    const init: RequestInit = { method, headers };
    if (body !== undefined) {
      init.body = JSON.stringify(body);
    }
    return fetch(`${this.base}${path}`, init);
  }

  async send(message: Record<string, unknown>, idempotencyKey?: string): Promise<boolean> {
    const response = await this.call("POST", "/emails", message, idempotencyKey);
    if (!response.ok) {
      console.error(`resend send failed: ${response.status} ${await response.text()}`);
    }
    return response.ok;
  }

  async removeContact(email: string): Promise<void> {
    const response = await this.call("DELETE", `/contacts/${encodeURIComponent(email)}`);
    if (!response.ok && response.status !== 404) {
      console.error(`resend remove failed: ${response.status} ${await response.text()}`);
    }
  }
}

interface Config {
  site: string;
  secret: string;
  turnstile: string;
  verifyUrl: string;
  limits: KVNamespace;
  dailyContactLimit: number;
  contactFrom: string;
  resend: Resend;
}

function config(env: Env, request: Request): Config | null {
  const secret = env.UNSUBSCRIBE_SECRET ?? "";
  const key = env.RESEND_API_KEY ?? "";
  const turnstile = env.TURNSTILE_SECRET || env.TURNSTILE_SECRET_KEY || "";
  if (secret === "" || key === "" || turnstile === "" || env.LIMITS === undefined) {
    console.error("forms disabled: set UNSUBSCRIBE_SECRET, RESEND_API_KEY, TURNSTILE_SECRET and the LIMITS KV");
    return null;
  }
  const dailyContact = Number.parseInt(env.DAILY_CONTACT_LIMIT ?? "", 10);
  return {
    site: (env.SITE_URL || new URL(request.url).origin).replace(/\/$/, ""),
    secret,
    turnstile,
    verifyUrl: env.TURNSTILE_VERIFY_URL || "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    limits: env.LIMITS,
    dailyContactLimit: Number.isFinite(dailyContact) && dailyContact >= 0 ? dailyContact : DAILY_CONTACT_LIMIT,
    contactFrom: env.CONTACT_FROM || "Web acpdk <web@acpdk.com>",
    resend: new Resend(key, (env.RESEND_BASE_URL || "https://api.resend.com").replace(/\/$/, "")),
  };
}

async function form(request: Request): Promise<FormData | null> {
  const length = Number(request.headers.get("content-length") ?? "0");
  if (length > BODY_BYTES) {
    return null;
  }
  const type = request.headers.get("content-type") ?? "";
  if (!type.startsWith("application/x-www-form-urlencoded") && !type.startsWith("multipart/form-data")) {
    return new FormData();
  }
  return request.formData();
}

// Validates the Turnstile token on the server: it must be valid, for the form's action and issued on
// the site's hostname. If Siteverify fails or does not answer, the request is rejected (fails closed).
async function human(token: string, ip: string, c: Config, action: string): Promise<boolean> {
  if (token === "" || token.length > 2048) {
    return false;
  }
  try {
    const response = await fetch(c.verifyUrl, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ secret: c.turnstile, response: token, remoteip: ip }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      console.error(`siteverify ${response.status}`);
      return false;
    }
    const result = (await response.json()) as { success?: boolean; action?: string; hostname?: string };
    return result.success === true && result.action === action && result.hostname === new URL(c.site).hostname;
  } catch (error) {
    console.error(`siteverify failed: ${error instanceof Error ? error.message : String(error)}`);
    return false;
  }
}

// Reserves a slot in the daily cap on contact messages. KV is not atomic and the cap can be
// slightly exceeded under many concurrent requests.
async function reserveContact(c: Config): Promise<boolean> {
  const dayKey = `contact-day:${new Date().toISOString().slice(0, 10)}`;
  const sent = Number.parseInt((await c.limits.get(dayKey)) ?? "0", 10) || 0;
  if (sent >= c.dailyContactLimit) {
    return false;
  }
  await c.limits.put(dayKey, String(sent + 1), { expirationTtl: 2 * 24 * 60 * 60 });
  return true;
}

// Contact form: the message goes to the owner.email inbox with reply_to set to the sender's address, so a plain
// reply works. Nothing is ever sent to the address typed in the form, so it cannot be used to send spam.
async function contactMessage(request: Request, env: Env, c: Config): Promise<Response> {
  const data = await form(request);
  if (data === null) {
    return goContact(c.site, refererLang(request), "error");
  }
  // The form says which language it was sent from, so the status page answers in the same one.
  const lang: Lang = data.get("lang") === "en" ? "en" : "es";
  if (clean(data.get("website"), 200) !== "") {
    return goContact(c.site, lang, "sent");
  }
  const name = clean(data.get("name"), LIMITS.name);
  const email = clean(data.get("email"), LIMITS.email).toLowerCase();
  const raw = typeof data.get("message") === "string" ? (data.get("message") as string) : "";
  const message = raw.replace(/\r\n?/g, "\n").trim().slice(0, LIMITS.message);
  if (!EMAIL.test(email)) {
    return goContact(c.site, lang, "invalid");
  }
  if (name === "" || message.length < LIMITS.minMessage) {
    return goContact(c.site, lang, "short");
  }
  if ((message.match(URLS) ?? []).length > LIMITS.links || HAS_URL.test(name)) {
    return goContact(c.site, lang, "links");
  }
  if (data.get("acepto") !== "si") {
    return goContact(c.site, lang, "consent");
  }
  const ip = request.headers.get("cf-connecting-ip") ?? "unknown";
  if (env.CONTACT_LIMIT !== undefined && !(await env.CONTACT_LIMIT.limit({ key: ip })).success) {
    return goContact(c.site, lang, "limited");
  }
  if (!(await human(clean(data.get("cf-turnstile-response"), 4096), ip, c, CONTACT_ACTION))) {
    return goContact(c.site, lang, "bot");
  }
  if (!(await reserveContact(c))) {
    console.error("contact: daily limit reached");
    return goContact(c.site, lang, "busy");
  }
  const sent = await c.resend.send({
    from: c.contactFrom,
    to: [owner.email],
    reply_to: email,
    subject: `Contacto web${lang === "en" ? " (en inglés)" : ""}: ${name}`,
    text: `${name} <${email}> te ha escrito desde ${new URL(c.site).hostname}:\n\n${message}\n\n--\nResponde a este correo para contestarle.`,
  });
  return goContact(c.site, lang, sent ? "sent" : "error");
}

async function unsubscribe(request: Request, c: Config): Promise<Response> {
  const query = new URL(request.url).searchParams;
  const oneClick = query.has("email") && query.has("token");
  const data = oneClick ? null : await form(request);
  const read = (name: string) => (oneClick ? query.get(name) : (data?.get(name) ?? null));
  const email = clean(read("email"), 254).toLowerCase();
  const token = clean(read("token"), 64);
  const valid = email !== "" && sameToken(token, await unsubscribeToken(email, c.secret));
  if (valid) {
    await c.resend.removeContact(email);
  }
  if (oneClick) {
    return text(valid ? 200 : 400, valid ? "ok" : "invalid");
  }
  return go(c.site, valid ? "unsubscribed" : "error");
}

// Fills the hidden fields of the unsubscribe page with the data from the email link,
// so those pages work without JavaScript and the CSP still allows no scripts.
async function linkPage(request: Request, env: Env, site: string): Promise<Response> {
  const query = new URL(request.url).searchParams;
  const email = clean(query.get("email"), 254).toLowerCase();
  const token = clean(query.get("token"), 64);
  if (email === "" || token === "") {
    return go(site, "error");
  }
  const page = await env.ASSETS.fetch(request);
  const response = new HTMLRewriter()
    .on('input[name="email"]', { element: (element) => void element.setAttribute("value", email) })
    .on('input[name="token"]', { element: (element) => void element.setAttribute("value", token) })
    .on("[data-email]", { element: (element) => void element.setInnerContent(email) })
    .transform(page);
  const headers = new Headers(response.headers);
  headers.set("Cache-Control", "no-store");
  headers.set("X-Robots-Tag", "noindex");
  return new Response(response.body, { status: response.status, headers });
}

const routes: Record<
  string,
  { handler: (request: Request, env: Env, c: Config) => Promise<Response>; sameOrigin: boolean }
> = {
  "/api/contact": { handler: contactMessage, sameOrigin: true },
  "/api/unsubscribe": { handler: (request, _env, c) => unsubscribe(request, c), sameOrigin: false },
};

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const site = (env.SITE_URL || url.origin).replace(/\/$/, "");
    if (request.method === "GET" && url.pathname === `${NEWSLETTER}/baja/`) {
      return linkPage(request, env, site);
    }
    const route = routes[url.pathname];
    if (route === undefined) {
      return env.ASSETS.fetch(request);
    }
    if (request.method !== "POST") {
      return text(405, "method not allowed", { Allow: "POST" });
    }
    if (route.sameOrigin && request.headers.get("origin") !== new URL(site).origin) {
      return text(403, "cross-site request");
    }
    const fail = () =>
      url.pathname === "/api/contact" ? goContact(site, refererLang(request), "error") : go(site, "error");
    const c = config(env, request);
    if (c === null) {
      return fail();
    }
    try {
      return await route.handler(request, env, c);
    } catch (error) {
      console.error(`${url.pathname} failed: ${error instanceof Error ? error.message : String(error)}`);
      return fail();
    }
  },
} satisfies ExportedHandler<Env>;
