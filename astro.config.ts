import { rename, rmdir } from "node:fs/promises";
import type { AstroIntegration } from "astro";
import { defineConfig, envField } from "astro/config";

// Astro only writes the root 404 page as 404.html; any other one ends up in 404/index.html. Cloudflare serves the
// nearest 404.html to the missing path, so the English one is moved to en/404.html.
const englishNotFound: AstroIntegration = {
  name: "english-404",
  hooks: {
    "astro:build:done": async ({ dir }) => {
      await rename(new URL("en/404/index.html", dir), new URL("en/404.html", dir));
      await rmdir(new URL("en/404/", dir));
    },
  },
};

export default defineConfig({
  site: process.env.SITE_ORIGIN ?? "https://acpdk.com",
  output: "static",
  trailingSlash: "always",
  build: { format: "directory", inlineStylesheets: "never" },
  compressHTML: true,
  devToolbar: { enabled: false },
  integrations: [englishNotFound],
  prefetch: false,
  env: {
    schema: {
      // Public site key of the acpdk.com Turnstile widget (contact form). Locally, the testing key 1x00000000000000000000AA works.
      PUBLIC_TURNSTILE_SITEKEY: envField.string({
        context: "client",
        access: "public",
        default: "0x4AAAAAAGl8oGH-ACjl5_TH",
      }),
    },
  },
  vite: {
    build: { assetsInlineLimit: 0 },
  },
});
