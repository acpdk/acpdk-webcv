// Checks the build output before publishing: that the CSP in public/_headers breaks nothing
// (no own scripts or inline styles), that internal links exist and that the size stays small.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";

const BUDGET = { html: 20 * 1024, css: 15 * 1024 };
const root = fileURLToPath(new URL("../dist/", import.meta.url));
const problems: string[] = [];

const fileFor = (urlPath: string) =>
  join(root, decodeURIComponent(urlPath.endsWith("/") ? `${urlPath}index.html` : urlPath));
const exists = (urlPath: string) => existsSync(fileFor(urlPath)) && statSync(fileFor(urlPath)).isFile();
const gzipped = (path: string) => gzipSync(readFileSync(path)).length;

for (const entry of readdirSync(root, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile() || !entry.name.endsWith(".html")) {
    continue;
  }
  const path = join(entry.parentPath, entry.name);
  const name = `/${relative(root, path)}`;
  const html = readFileSync(path, "utf8");
  const report = (problem: string) => problems.push(`${name}: ${problem}`);

  // The only script allowed is Turnstile's, the same origin the CSP in public/_headers lets through.
  for (const [tag] of html.matchAll(/<script\b[^>]*>/gi)) {
    if (!tag.includes('src="https://challenges.cloudflare.com/turnstile/v0/api.js"')) {
      report(`contains a script the CSP blocks: ${tag}`);
    }
  }
  if (/<style\b/i.test(html)) report("contains an inline <style>, which the CSP blocks");
  if (/\sstyle=/i.test(html)) report("contains a style attribute, which the CSP blocks");
  if (/\son[a-z]+=/i.test(html)) report("contains an inline event handler");
  // Everything under /en/ is English; the rest is Spanish.
  const lang = name.startsWith("/en/") ? "en" : "es";
  if (!html.includes(`<html lang="${lang}"`)) report(`missing lang="${lang}"`);
  if (!/<title>[^<]+<\/title>/.test(html)) report("missing title");
  if (!/<meta name="description" content="[^"]+"/.test(html)) report("missing description");

  let css = 0;
  for (const [, href = ""] of html.matchAll(/\s(?:href|src)="(\/[^"#?]*)/g)) {
    if (!exists(href)) {
      report(`broken link ${href}`);
    } else if (href.endsWith(".css")) {
      css += gzipped(fileFor(href));
    }
  }
  if (gzipped(path) > BUDGET.html) report(`html over ${BUDGET.html / 1024} KB gzip`);
  if (css > BUDGET.css) report(`css over ${BUDGET.css / 1024} KB gzip`);
}

for (const required of ["/index.html", "/404.html", "/en/index.html", "/en/404.html", "/_headers", "/robots.txt"]) {
  if (!exists(required)) problems.push(`missing ${required}`);
}

if (problems.length > 0) {
  process.stderr.write(`${problems.join("\n")}\n`);
  process.exit(1);
}
process.stdout.write("dist verified\n");
