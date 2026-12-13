// Legal texts: the Spanish ones are the same as in web-acpdk (src/content/legal/es and messages notice_*), adapted
// to this site; the English ones in src/pages/en/legal/ translate them, and the Spanish text prevails.

import type { Lang } from "#src/app/i18n.ts";

// The legal texts exist in both languages with the same slugs, so each page links to its translation.
export const LEGAL = { es: "/es/legal", en: "/en/legal" } as const satisfies Record<Lang, string>;

// Date of the last revision of the legal texts. Update it whenever any of them changes, in either language.
export const legalUpdated = new Date("2026-12-13");

export const legalSlugs = ["notice", "privacy", "cookies", "terms", "accessibility"] as const;

export type LegalSlug = (typeof legalSlugs)[number];

export const legalPages: Record<Lang, readonly { slug: LegalSlug; label: string; text: string }[]> = {
  es: [
    { slug: "notice", label: "Aviso legal", text: "quién está detrás de esta web y cómo contactarme" },
    { slug: "privacy", label: "Política de privacidad", text: "qué datos trato, para qué y cómo ejercer tus derechos" },
    { slug: "cookies", label: "Política de cookies", text: "qué se guarda en tu navegador" },
    { slug: "terms", label: "Condiciones de uso", text: "las reglas de la web" },
    {
      slug: "accessibility",
      label: "Declaración de accesibilidad",
      text: "el nivel de accesibilidad de la web y cómo comunicar una barrera",
    },
  ],
  en: [
    { slug: "notice", label: "Legal notice", text: "who is behind this website and how to contact me" },
    { slug: "privacy", label: "Privacy policy", text: "what data I process, why, and how to exercise your rights" },
    { slug: "cookies", label: "Cookie policy", text: "what is stored in your browser" },
    { slug: "terms", label: "Terms of use", text: "the rules of the website" },
    {
      slug: "accessibility",
      label: "Accessibility statement",
      text: "how accessible the website is and how to report a barrier",
    },
  ],
};

export const legalPath = (lang: Lang, slug: LegalSlug) => `${LEGAL[lang]}/${slug}/`;

// Owner details required by article 10 of the Spanish LSSI law, the same as in the legal notice of web-acpdk.
export const holder = {
  legalName: "Iván Martínez Muñoz",
  taxId: "45857972C",
  address: "Calle de Pau Claris, 162, 08037 Eixample, Barcelona, España",
};

export const supervisoryAuthority = { name: "Agencia Española de Protección de Datos", url: "https://www.aepd.es" };

export interface LegalSection {
  slug: string;
  text: string;
}

export interface LegalSummary {
  title: string;
  text: string;
}
