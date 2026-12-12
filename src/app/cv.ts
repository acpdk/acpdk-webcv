// What Iván does now, his method, his background and his projects. No locations on purpose.

// Career, short. Where he comes from, not what he is looking for.
export const experience = [
  {
    when: "Hoy",
    role: "adkos y el trabajo con IA",
    text: "A lo que dedico casi todo mi tiempo.",
  },
  {
    when: "2023–2025",
    role: "Jefe de taller y responsable de flota",
    text: "Un taller con su equipo a cargo. Después, el área de flota de una empresa de alquiler, montada desde el principio.",
  },
  {
    when: "2015–2023",
    role: "Fundador de una empresa digital",
    text: "Webs, integraciones y automatizaciones para negocios del motor.",
  },
  {
    when: "2016–2018",
    role: "Cofundador de una empresa de enganches",
    text: "Con taller propio y una red de más de cien talleres. Yo llevaba la parte técnica.",
  },
  {
    when: "2003–2016",
    role: "Mecánico y oficial mecánico",
    text: "Donde aprendí el oficio: diagnóstico, reparación y montaje.",
  },
];

// Public repositories, grouped. Only public ones: a private repository is never listed here.
const gh = (repo: string) => `https://github.com/${repo}`;
export const repoGroups: {
  title: string;
  repos: { name: string; kind: string; text: string; status?: string; href: string }[];
}[] = [
  {
    title: "Apps y webs",
    repos: [
      {
        name: "ObdNex",
        kind: "Diagnosis OBD-II para Android",
        text: "Lee y borra averías con el móvil y un adaptador ELM327, revisa todos los módulos y muestra datos en directo. Sin anuncios ni pagos.",
        status: "En desarrollo · pronto en Google Play",
        href: gh("acpdk/obdnex"),
      },
      {
        name: "MyCheckCar",
        kind: "Gastos y mantenimiento del coche",
        text: "Repostajes, mantenimientos y cualquier otro gasto, con el consumo, el coste por kilómetro y avisos de revisión. Sin cuentas y sin nada que salga del móvil.",
        status: "En desarrollo",
        href: gh("acpdk/mycheckcar"),
      },
      {
        name: "acpdk-webcv",
        kind: "Astro · Cloudflare Workers",
        text: "El código de esta misma web, con sus textos legales y su formulario.",
        href: gh("acpdk/acpdk-webcv"),
      },
    ],
  },
  {
    title: "Bases para construir",
    repos: [
      {
        name: "backend-boilerplate",
        kind: "Rust · Axum · PostgreSQL",
        text: "La base de un backend SaaS: cuentas, passkeys, organizaciones, facturación y privacidad, desplegado con Docker.",
        href: gh("acpdk/backend-boilerplate"),
      },
      {
        name: "frontend-boilerplate",
        kind: "React",
        text: "La aplicación web de esa base, con todos sus flujos de usuario y el sistema de diseño DK.",
        href: gh("acpdk/frontend-boilerplate"),
      },
      {
        name: "web-boilerplate",
        kind: "Astro",
        text: "La web pública: HTML estático, blog bilingüe, textos legales para la UE y SEO.",
        href: gh("acpdk/web-boilerplate"),
      },
      {
        name: "game-boilerplate",
        kind: "Rust · Bevy",
        text: "El punto de partida de un juego para Windows, Linux y macOS con un solo código. Aún muy temprano.",
        href: gh("acpdk/game-boilerplate"),
      },
    ],
  },
  {
    title: "Alrededor de adkos",
    repos: [
      {
        name: "adkos",
        kind: "Sistema operativo · Rust",
        text: "El microkernel, sus drivers y servicios, con la deuda y la hoja de ruta a la vista.",
        href: gh("adkosdev/adkos"),
      },
      {
        name: "design",
        kind: "Sistema de diseño",
        text: "Un solo aspecto y una sola voz para la web, la terminal y cada app de adkos.",
        href: gh("adkosdev/design"),
      },
    ],
  },
];

export const adkosFacts = [
  { label: "kernel", text: "Microkernel pequeño. Drivers, archivos, red e interfaz van fuera, aislados." },
  { label: "arranque", text: "Cargador UEFI propio con firmas híbridas Ed25519 + ML-DSA-65." },
  { label: "permisos", text: "Handles en lugar de root y cifrado de datos por usuario." },
  { label: "propio", text: "Sistema de archivos adkfs con journal y pila de red TCP/IP." },
];

// adkos in figures, taken from its repository (merged pull requests and lines of Rust) and its README.
export const adkosStats = [
  { n: "500", suffix: "+", text: "cambios revisados y aceptados" },
  { n: "100", suffix: " mil", text: "líneas de Rust, casi todas de la IA" },
  { n: "3", suffix: "", text: "equipos reales donde ya arranca" },
];

// Lessons from adkos. Each one is backed by a pull request of the adkos repository.
const pr = (n: number) => `https://github.com/adkosdev/adkos/pull/${n}`;
export const lessons = [
  {
    title: "El autor no revisa su propio código",
    text: "Las primeras auditorías encontraron fallos que no había visto el agente que escribió el código. Desde entonces cada cambio lo revisa otro agente, y uno más intenta atacarlo.",
    href: pr(144),
    ref: "PR #144",
  },
  {
    title: "Medir antes de optimizar",
    text: "Redibujar la consola solo donde cambiaba parecía más eficiente. Resultó que gastaba más CPU y hacía fallar las pruebas de arranque, así que se deshizo.",
    href: pr(425),
    ref: "PR #425",
  },
  {
    title: "Los fallos arreglados se guardan",
    text: "Cada entrada que rompió algo en el fuzzing se queda en el repositorio y se vuelve a probar en cada ejecución, para que el fallo no vuelva sin que se note.",
    href: pr(487),
    ref: "PR #487",
  },
  {
    title: "Lo pendiente se apunta",
    text: "La revisión de cierre de una etapa encontró tres huecos. No se taparon deprisa: quedaron en la deuda pública, con la etapa en la que se cierran. Y las pruebas en equipos reales sacaron problemas que en QEMU no aparecían.",
    href: pr(561),
    ref: "PR #561",
  },
];

export const adkosStatus = "Experimental. Aún no es para el día a día ni tiene auditoría externa.";
