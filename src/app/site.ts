// Datos de la página: todo el texto visible que se repite y los enlaces viven aquí.

export const owner = {
  name: "Iván Martínez",
  handle: "acpdk",
  role: "Consultor tecnológico en automoción",
  email: "hola@acpdk.com",
};

export const site = {
  name: "acpdk",
  claim: "Tecnología útil",
  themeColor: { light: "#1f7a6b", dark: "#10151d" },
  // Los datos completos del titular (LSSI) están en el aviso legal de acpdk.com.
  legalNotice: "https://acpdk.com/es/legal/notice/",
  privacyPolicy: "https://acpdk.com/es/legal/privacy/",
};

export const adkos = {
  url: "https://adkos.dev/es/",
  repo: "https://github.com/adkosdev/adkos",
  x: "https://x.com/adkosdev",
};

export type SocialIcon = "linkedin" | "github" | "patreon" | "rss" | "mail";

export const socials: { name: string; label: string; href: string; icon: SocialIcon; me: boolean }[] = [
  { name: "LinkedIn", label: "in/acpdk", href: "https://www.linkedin.com/in/acpdk", icon: "linkedin", me: true },
  { name: "GitHub", label: "@acpdk", href: "https://github.com/acpdk", icon: "github", me: true },
  { name: "Patreon", label: "Apóyame", href: "https://www.patreon.com/acpdk", icon: "patreon", me: true },
  { name: "Blog", label: "acpdk.com", href: "https://acpdk.com", icon: "rss", me: true },
  { name: "Correo", label: owner.email, href: `mailto:${owner.email}`, icon: "mail", me: false },
];
