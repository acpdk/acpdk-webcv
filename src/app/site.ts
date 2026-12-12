// Site data: all repeated visible text and the links live here.

export const owner = {
  name: "Iván Martínez",
  handle: "acpdk",
  role: "Autodidacta",
  // GitHub Sponsors page. Empty while GitHub reviews it: without it no support link is shown.
  sponsors: "",
  // Only for the legal texts (Spanish LSSI law requires an email) and as the contact form's destination. The home page does not show it.
  email: "hola@acpdk.com",
};

export const site = {
  name: "acpdk",
  themeColor: { light: "#1f7a6b", dark: "#10151d" },
};

export const adkos = {
  url: "https://adkos.dev/es/",
  repo: "https://github.com/adkosdev/adkos",
  x: "https://x.com/adkosdev",
};

// Profiles shown beside the contact form. `me` marks the ones that are Iván's own (rel="me").
export const profiles: { name: string; href: string; me: boolean }[] = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/acpdk", me: true },
  { name: "GitHub", href: "https://github.com/acpdk", me: true },
  { name: "adkos.dev", href: adkos.url, me: false },
];
