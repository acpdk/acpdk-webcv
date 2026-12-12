// What Iván does now, his method, his background and his projects. No locations on purpose.

// How Iván works with AI, in five steps. The public side of the method behind adkos.
export const steps = [
  {
    title: "Primero, el plan",
    text: "Antes de escribir nada se mira el camino entero y se busca si ya existe algo bueno y revisado. Mejor algo un poco más difícil hoy que rehacerlo mañana.",
  },
  {
    title: "Cambios pequeños",
    text: "Cada cambio tiene un solo objetivo y trae su documentación. Lo escribe la IA.",
  },
  {
    title: "Lo revisa otro",
    text: "Un agente nuevo, que solo ve el código y no lo que pensó el autor, busca fallos, lo simplifica y comprueba que una persona puede seguirlo.",
  },
  {
    title: "Alguien intenta romperlo",
    text: "Cada semana, y en cada cambio delicado, otra revisión ataca el código. Solo cuenta lo que trae una prueba que falla.",
  },
  {
    title: "Las pruebas deciden",
    text: "Tests, fuzzing, pruebas formales y arranques en QEMU y en equipos reales. Si todo está en verde, entra. Lo que falta se apunta como deuda, a la vista.",
  },
];

// Career, short. Where he comes from, not what he is looking for.
export const experience = [
  {
    when: "2023–2025",
    role: "Jefe de taller y responsable de flota",
    text: "Un taller con su equipo a cargo. Después, el área de flota de una empresa de alquiler, montada desde cero.",
  },
  {
    when: "2016–2018",
    role: "Cofundador de una empresa de enganches",
    text: "Con taller propio y una red de más de cien talleres. Yo llevaba la parte técnica.",
  },
  {
    when: "2015–2023",
    role: "Fundador de una empresa digital",
    text: "Webs, integraciones y automatizaciones para negocios del motor.",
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
  { n: "90", suffix: " mil", text: "líneas de Rust, casi todas de la IA" },
  { n: "3", suffix: "", text: "equipos reales donde ya arranca" },
];

// Lessons from adkos. Each one is backed by a pull request of the adkos repository.
const pr = (n: number) => `https://github.com/adkosdev/adkos/pull/${n}`;
export const lessons = [
  {
    title: "Quien escribe no se revisa",
    text: "Las primeras auditorías encontraron lo que el autor no vio: el cargador aceptaba código que se podía escribir y ejecutar a la vez. Desde entonces revisa siempre otro agente, y otro intenta atacar.",
    href: pr(144),
    ref: "PR #144",
  },
  {
    title: "Lo bonito no siempre funciona",
    text: "Redibujar la consola solo donde cambiaba parecía más eficiente. Gastaba más CPU y tumbó las pruebas de arranque. Se deshizo. Primero se mide.",
    href: pr(425),
    ref: "PR #425",
  },
  {
    title: "Un fallo arreglado se queda de guardia",
    text: "Todo lo que rompió algo en el fuzzing se guarda y se repite en cada ejecución. Si vuelve, salta.",
    href: pr(487),
    ref: "PR #487",
  },
  {
    title: "Lo que falta se apunta",
    text: "La revisión de cierre encontró tres huecos. No se taparon deprisa: quedaron en la deuda pública, con la etapa que los cierra. Y en hardware real salieron cosas que QEMU no enseñaba.",
    href: pr(561),
    ref: "PR #561",
  },
];

export const adkosStatus =
  "Experimental: arranca en QEMU y en tres equipos reales. Aún no es para el día a día ni tiene auditoría externa.";
