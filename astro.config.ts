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
      // Clave pública del widget «acpdk.com newsletter». En local se puede usar la de pruebas 1x00000000000000000000AA.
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
