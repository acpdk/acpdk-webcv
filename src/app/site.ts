// Site data: all repeated visible text and the links live here.

import type { Lang } from "#src/app/i18n.ts";

export const owner = {
  name: "Iván Martínez",
  handle: "acpdk",
  role: { es: "Automoción · equipos · código", en: "Cars · teams · code" } satisfies Record<Lang, string>,
  // Only for the legal texts (Spanish LSSI law requires an email) and as the contact form's destination. The home page does not show it.
  email: "hola@acpdk.com",
};

export const site = {
  name: "acpdk",
  themeColor: { light: "#1f7a6b", dark: "#10151d" },
};

export const adkos = {
  url: { es: "https://adkos.dev/es/", en: "https://adkos.dev/en/" } satisfies Record<Lang, string>,
  repo: "https://github.com/adkosdev/adkos",
  x: "https://x.com/adkosdev",
};

// Donations page, linked from the Support section of the home page.
export const coffee = "https://buymeacoffee.com/acpdk";

// Profiles shown beside the contact form. `me` marks the ones that are Iván's own (rel="me").
export const linkedin = "https://www.linkedin.com/in/acpdk";
export const github = "https://github.com/acpdk";
export const profiles = (lang: Lang): { name: string; href: string; me: boolean }[] => [
  { name: "LinkedIn", href: linkedin, me: true },
  { name: "GitHub", href: github, me: true },
  { name: "adkos.dev", href: adkos.url[lang], me: false },
];
