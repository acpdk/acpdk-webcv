// Languages of the site. Spanish lives at the root, as before; English lives under /en/.
// Every text that changes with the language is keyed by `Lang` in the module that owns it.

export const langs = ["es", "en"] as const;

export type Lang = (typeof langs)[number];

export const other = (lang: Lang): Lang => (lang === "es" ? "en" : "es");

// Home page of each language.
export const homePath = (lang: Lang) => (lang === "es" ? "/" : "/en/");

// Language of a built path: everything under /en/ is English.
export const langOf = (path: string): Lang => (path === "/en" || path.startsWith("/en/") ? "en" : "es");

export const locales = { es: "es_ES", en: "en_US" } as const satisfies Record<Lang, string>;

// Texts of the shared frame: header, footer and the language switch.
export const ui = {
  es: {
    home: "inicio",
    legal: "Textos legales",
    // The switch is written in the language it leads to, as on adkos.dev.
    switchLabel: "English",
  },
  en: {
    home: "home",
    legal: "Legal texts",
    switchLabel: "Español",
  },
} as const satisfies Record<Lang, Record<string, string>>;
