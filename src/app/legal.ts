// Textos legales: los mismos que en web-acpdk (src/content/legal/es y messages notice_*), adaptados a esta página.

export const LEGAL = "/es/legal";

// Fecha de la última revisión de los textos legales. Cámbiala cuando cambie cualquiera de ellos.
export const legalUpdated = new Date("2026-12-09");

export const legalPages = [
  { slug: "notice", label: "Aviso legal", text: "quién está detrás de esta web y cómo contactarme" },
  { slug: "privacy", label: "Política de privacidad", text: "qué datos trato, para qué y cómo ejercer tus derechos" },
  { slug: "cookies", label: "Política de cookies", text: "qué se guarda en tu navegador" },
  { slug: "terms", label: "Condiciones de uso", text: "las reglas de la web y de la newsletter" },
  {
    slug: "accessibility",
    label: "Declaración de accesibilidad",
    text: "el nivel de accesibilidad de la web y cómo comunicar una barrera",
  },
] as const;

export type LegalSlug = (typeof legalPages)[number]["slug"];

export const legalPath = (slug: LegalSlug) => `${LEGAL}/${slug}/`;

// Datos del titular que exige el artículo 10 de la LSSI, los mismos que en el aviso legal de web-acpdk.
export const holder = {
  legalName: "Iván Martínez Muñoz",
  taxId: "45857972C",
  address: "Calle de Pau Claris, 162, 08037 Eixample, Barcelona, España",
  newsletterEmail: "newsletter@acpdk.com",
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
