// Datos de la página: todo el texto visible que se repite y los enlaces viven aquí.

export const owner = {
  name: "Iván Martínez",
  handle: "acpdk",
  role: "Automoción y apps open source",
  // Página de GitHub Sponsors. Vacía mientras GitHub la revisa: sin ella no se muestra ningún enlace de apoyo.
  sponsors: "",
  // Solo para los textos legales (la LSSI exige un correo) y como destino del formulario. La portada no lo muestra.
  email: "hola@acpdk.com",
};

export const site = {
  name: "acpdk",
  claim: "Tecnología útil",
  themeColor: { light: "#1f7a6b", dark: "#10151d" },
};

export const adkos = {
  url: "https://adkos.dev/es/",
  repo: "https://github.com/adkosdev/adkos",
  x: "https://x.com/adkosdev",
  sponsors: "https://github.com/sponsors/adkosdev",
};

export type SocialIcon = "linkedin" | "github" | "adkos" | "newsletter" | "mail";

export const socials: { name: string; label: string; href: string; icon: SocialIcon; me: boolean }[] = [
  { name: "LinkedIn", label: "in/acpdk", href: "https://www.linkedin.com/in/acpdk", icon: "linkedin", me: true },
  { name: "GitHub", label: "@acpdk", href: "https://github.com/acpdk", icon: "github", me: true },
  { name: "adkos", label: "adkos.dev", href: adkos.url, icon: "adkos", me: false },
  { name: "Newsletter", label: "Un correo al día", href: "#newsletter", icon: "newsletter", me: false },
  { name: "Contacto", label: "Escríbeme", href: "#contacto", icon: "mail", me: false },
];
