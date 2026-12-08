import { defineConfig, envField } from "astro/config";

export default defineConfig({
  site: process.env.SITE_ORIGIN ?? "http://localhost:4321",
  output: "static",
  trailingSlash: "always",
  build: { format: "directory", inlineStylesheets: "never" },
  compressHTML: true,
  devToolbar: { enabled: false },
  prefetch: false,
  env: {
    schema: {
      PUBLIC_TURNSTILE_SITEKEY: envField.string({ context: "client", access: "public", default: "" }),
    },
  },
  vite: {
    build: { assetsInlineLimit: 0 },
  },
});
