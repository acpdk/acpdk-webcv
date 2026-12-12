import { defineConfig, envField } from "astro/config";

export default defineConfig({
  site: process.env.SITE_ORIGIN ?? "https://acpdk.com",
  output: "static",
  trailingSlash: "always",
  build: { format: "directory", inlineStylesheets: "never" },
  compressHTML: true,
  devToolbar: { enabled: false },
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
