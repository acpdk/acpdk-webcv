// Worker de acpdk.com: sirve los archivos estáticos de dist/, atiende la suscripción a la newsletter y el formulario
// de contacto.
// Hace lo mismo que la API de web-acpdk (api/handlers.ts) pero sin base de datos: Resend guarda los
// contactos y los enlaces van firmados con HMAC. Los tokens son los mismos que los de web-acpdk, así
// que los enlaces de baja de los correos ya enviados siguen funcionando si UNSUBSCRIBE_SECRET no cambia.

import { CONTACT_ACTION, type ContactResult, contactResultPath, LIMITS } from "../src/app/contact.ts";
import { NEWSLETTER, type Result, resultPath, TURNSTILE_ACTION } from "../src/app/newsletter.ts";
import { owner } from "../src/app/site.ts";
import { confirmMail, welcomeMail } from "./mail.ts";

interface Env {
  ASSETS: Fetcher;
  SUBSCRIBE_LIMIT?: RateLimit;
  CONTACT_LIMIT?: RateLimit;
  DAILY_CONTACT_LIMIT?: string;
  CONTACT_FROM?: string;
  LIMITS?: KVNamespace;
  DAILY_CONFIRM_LIMIT?: string;
  TURNSTILE_SECRET?: string;
  TURNSTILE_SECRET_KEY?: string;
  TURNSTILE_VERIFY_URL?: string;
  RESEND_API_KEY?: string;
  RESEND_SEGMENT_ID?: string;
  UNSUBSCRIBE_SECRET?: string;
  NEWSLETTER_FROM?: string;
  SITE_URL?: string;
  RESEND_BASE_URL?: string;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const BODY_BYTES = 8 * 1024;
// Tope de correos de confirmación al día, para que un ataque no agote el cupo de Resend que comparten otras webs.
const DAILY_CONFIRM_LIMIT = 20;
// Un mismo correo no recibe más de una confirmación al día, aunque alguien lo meta muchas veces.
const RESEND_COOLDOWN_SECONDS = 24 * 60 * 60;
// Tope de mensajes de contacto al día, por la misma razón.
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
const confirmToken = (email: string, secret: string) => sign(`confirmar:${email.trim().toLowerCase()}`, secret);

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

const linkQuery = (email: string, token: string) => `email=${encodeURIComponent(email)}&token=${token}`;

const noStore = { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" };

const redirect = (location: string) => new Response(null, { status: 303, headers: { ...noStore, Location: location } });
const go = (site: string, result: Result) => redirect(`${site}${resultPath(result)}`);
const goContact = (site: string, result: ContactResult) => redirect(`${site}${contactResultPath(result)}`);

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

  async inSegment(email: string, segment: string): Promise<boolean> {
    const response = await this.call("GET", `/contacts/${encodeURIComponent(email)}/segments`);
    if (!response.ok) {
      return false;
    }
    const list = (await response.json()) as { data?: { id?: string }[] };
    return (list.data ?? []).some((item) => item.id === segment);
  }

  async addContact(email: string, segment: string): Promise<void> {
    const created = await this.call("POST", "/contacts", { email, unsubscribed: false, segments: [{ id: segment }] });
    if (created.ok) {
      return;
    }
    const id = encodeURIComponent(email);
    await this.call("PATCH", `/contacts/${id}`, { unsubscribed: false });
    const added = await this.call("POST", `/contacts/${id}/segments/${encodeURIComponent(segment)}`);
    if (!added.ok) {
      console.error(`resend contact failed: ${added.status} ${await added.text()}`);
    }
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
  segment: string;
  turnstile: string;
  verifyUrl: string;
  limits: KVNamespace;
  dailyLimit: number;
  dailyContactLimit: number;
  from: string;
  contactFrom: string;
  resend: Resend;
}

function config(env: Env, request: Request): Config | null {
  const secret = env.UNSUBSCRIBE_SECRET ?? "";
  const key = env.RESEND_API_KEY ?? "";
  const segment = env.RESEND_SEGMENT_ID ?? "";
  const turnstile = env.TURNSTILE_SECRET || env.TURNSTILE_SECRET_KEY || "";
  if (secret === "" || key === "" || segment === "" || turnstile === "" || env.LIMITS === undefined) {
    console.error(
      "newsletter disabled: set UNSUBSCRIBE_SECRET, RESEND_API_KEY, RESEND_SEGMENT_ID, TURNSTILE_SECRET and the LIMITS KV",
    );
    return null;
  }
  const daily = Number.parseInt(env.DAILY_CONFIRM_LIMIT ?? "", 10);
  const dailyContact = Number.parseInt(env.DAILY_CONTACT_LIMIT ?? "", 10);
  return {
    site: (env.SITE_URL || new URL(request.url).origin).replace(/\/$/, ""),
    secret,
    segment,
    turnstile,
    verifyUrl: env.TURNSTILE_VERIFY_URL || "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    limits: env.LIMITS,
    dailyLimit: Number.isFinite(daily) && daily >= 0 ? daily : DAILY_CONFIRM_LIMIT,
    dailyContactLimit: Number.isFinite(dailyContact) && dailyContact >= 0 ? dailyContact : DAILY_CONTACT_LIMIT,
    from: env.NEWSLETTER_FROM || "acpdk <newsletter@acpdk.com>",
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

// Valida el token de Turnstile en el servidor: tiene que ser correcto, de la acción del formulario y emitido en
// el dominio de la web. Si Siteverify falla o no responde, se rechaza (falla cerrado).
async function human(token: string, ip: string, c: Config, action = TURNSTILE_ACTION): Promise<boolean> {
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

// Reserva un envío de confirmación: como mucho uno al día por correo y dailyLimit al día en total.
// KV no es atómico, así que con muchas peticiones a la vez el tope puede pasarse por poco; basta para proteger el cupo.
// El correo se guarda como HMAC, nunca en claro.
async function reserve(email: string, c: Config): Promise<"ok" | "recent" | "busy"> {
  const recentKey = `recent:${await sign(`limite:${email}`, c.secret)}`;
  if ((await c.limits.get(recentKey)) !== null) {
    return "recent";
  }
  const dayKey = `day:${new Date().toISOString().slice(0, 10)}`;
  const sent = Number.parseInt((await c.limits.get(dayKey)) ?? "0", 10) || 0;
  if (sent >= c.dailyLimit) {
    return "busy";
  }
  await Promise.all([
    c.limits.put(dayKey, String(sent + 1), { expirationTtl: 2 * 24 * 60 * 60 }),
    c.limits.put(recentKey, "1", { expirationTtl: RESEND_COOLDOWN_SECONDS }),
  ]);
  return "ok";
}

async function subscribe(request: Request, env: Env, c: Config): Promise<Response> {
  const data = await form(request);
  if (data === null) {
    return go(c.site, "error");
  }
  if (clean(data.get("website"), 200) !== "") {
    return go(c.site, "pending");
  }
  const email = clean(data.get("email"), 254).toLowerCase();
  if (!EMAIL.test(email)) {
    return go(c.site, "invalid");
  }
  if (data.get("acepto") !== "si") {
    return go(c.site, "consent");
  }
  const ip = request.headers.get("cf-connecting-ip") ?? "unknown";
  if (env.SUBSCRIBE_LIMIT !== undefined && !(await env.SUBSCRIBE_LIMIT.limit({ key: ip })).success) {
    return go(c.site, "limited");
  }
  if (!(await human(clean(data.get("cf-turnstile-response"), 4096), ip, c))) {
    return go(c.site, "bot");
  }
  if (await c.resend.inSegment(email, c.segment)) {
    return go(c.site, "already");
  }
  const slot = await reserve(email, c);
  if (slot === "recent") {
    return go(c.site, "pending");
  }
  if (slot === "busy") {
    console.error("newsletter: daily confirmation limit reached");
    return go(c.site, "busy");
  }
  const url = `${c.site}${NEWSLETTER}/confirmar/?${linkQuery(email, await confirmToken(email, c.secret))}`;
  const sent = await c.resend.send({ from: c.from, reply_to: owner.email, to: [email], ...confirmMail(c.site, url) });
  return go(c.site, sent ? "pending" : "error");
}

// Reserva un hueco en el tope diario de mensajes de contacto. Como en reserve(), KV no es atómico y el tope puede
// pasarse por poco con muchas peticiones a la vez.
async function reserveContact(c: Config): Promise<boolean> {
  const dayKey = `contact-day:${new Date().toISOString().slice(0, 10)}`;
  const sent = Number.parseInt((await c.limits.get(dayKey)) ?? "0", 10) || 0;
  if (sent >= c.dailyContactLimit) {
    return false;
  }
  await c.limits.put(dayKey, String(sent + 1), { expirationTtl: 2 * 24 * 60 * 60 });
  return true;
}

// Formulario de contacto: el mensaje llega al buzón de owner.email con reply_to al correo de quien escribe, así se
// contesta directamente. Nunca se envía nada a la dirección que pone el formulario, para que no sirva para mandar spam.
async function contactMessage(request: Request, env: Env, c: Config): Promise<Response> {
  const data = await form(request);
  if (data === null) {
    return goContact(c.site, "error");
  }
  if (clean(data.get("website"), 200) !== "") {
    return goContact(c.site, "sent");
  }
  const name = clean(data.get("name"), LIMITS.name);
  const email = clean(data.get("email"), LIMITS.email).toLowerCase();
  const raw = typeof data.get("message") === "string" ? (data.get("message") as string) : "";
  const message = raw.replace(/\r\n?/g, "\n").trim().slice(0, LIMITS.message);
  if (!EMAIL.test(email)) {
    return goContact(c.site, "invalid");
  }
  if (name === "" || message.length < LIMITS.minMessage) {
    return goContact(c.site, "short");
  }
  if ((message.match(URLS) ?? []).length > LIMITS.links || HAS_URL.test(name)) {
    return goContact(c.site, "links");
  }
  if (data.get("acepto") !== "si") {
    return goContact(c.site, "consent");
  }
  const ip = request.headers.get("cf-connecting-ip") ?? "unknown";
  if (env.CONTACT_LIMIT !== undefined && !(await env.CONTACT_LIMIT.limit({ key: ip })).success) {
    return goContact(c.site, "limited");
  }
  if (!(await human(clean(data.get("cf-turnstile-response"), 4096), ip, c, CONTACT_ACTION))) {
    return goContact(c.site, "bot");
  }
  if (!(await reserveContact(c))) {
    console.error("contact: daily limit reached");
    return goContact(c.site, "busy");
  }
  const sent = await c.resend.send({
    from: c.contactFrom,
    to: [owner.email],
    reply_to: email,
    subject: `Contacto web: ${name}`,
    text: `${name} <${email}> te ha escrito desde ${new URL(c.site).hostname}:\n\n${message}\n\n--\nResponde a este correo para contestarle.`,
  });
  return goContact(c.site, sent ? "sent" : "error");
}

async function confirm(request: Request, c: Config): Promise<Response> {
  const data = await form(request);
  const email = clean(data?.get("email") ?? null, 254).toLowerCase();
  const token = clean(data?.get("token") ?? null, 64);
  if (email === "" || !sameToken(token, await confirmToken(email, c.secret))) {
    return go(c.site, "error");
  }
  if (await c.resend.inSegment(email, c.segment)) {
    return go(c.site, "confirmed");
  }
  await c.resend.addContact(email, c.segment);
  const query = linkQuery(email, await unsubscribeToken(email, c.secret));
  await c.resend.send(
    {
      from: c.from,
      reply_to: owner.email,
      to: [email],
      ...welcomeMail(c.site, `${c.site}${NEWSLETTER}/baja/?${query}`),
      headers: {
        "List-Unsubscribe": `<${c.site}/api/unsubscribe?${query}>`,
        "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
      },
    },
    `welcome/${email}`,
  );
  return go(c.site, "confirmed");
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

// Rellena los campos ocultos de las páginas de confirmar y de baja con los datos del enlace del correo,
// así esas páginas funcionan sin JavaScript y la CSP sigue sin permitir scripts.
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
  "/api/subscribe": { handler: subscribe, sameOrigin: true },
  "/api/contact": { handler: contactMessage, sameOrigin: true },
  "/api/confirm": { handler: (request, _env, c) => confirm(request, c), sameOrigin: true },
  "/api/unsubscribe": { handler: (request, _env, c) => unsubscribe(request, c), sameOrigin: false },
};

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const site = (env.SITE_URL || url.origin).replace(/\/$/, "");
    if (
      request.method === "GET" &&
      (url.pathname === `${NEWSLETTER}/confirmar/` || url.pathname === `${NEWSLETTER}/baja/`)
    ) {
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
    const fail = () => (url.pathname === "/api/contact" ? goContact(site, "error") : go(site, "error"));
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
