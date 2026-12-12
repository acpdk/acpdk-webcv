// What Iván does now, his method, his background and his projects. No locations on purpose.

// How he works with AI models. Short and concrete: the method behind adkos and the other projects.
export const method = [
  {
    name: "Dirigir, no teclear",
    text: "Yo decido qué se construye, en qué orden y qué se acepta. Los agentes de IA escriben el código.",
  },
  {
    name: "Cambios pequeños",
    text: "Un cambio por tema, fácil de revisar y de deshacer. Nada entra sin que la CI esté en verde.",
  },
  {
    name: "Revisión independiente",
    text: "Cada cambio lo audita un agente nuevo, sin el contexto del que lo escribió, y otro intenta romperlo.",
  },
  {
    name: "Modelo y esfuerzo a medida",
    text: "Elijo el modelo y el nivel de esfuerzo según la tarea, y vigilo lo que cuesta en tokens.",
  },
  {
    name: "Los fallos, a la vista",
    text: "Las deudas y los errores se apuntan, no se esconden. De lo que falla es de donde más aprendo.",
  },
  {
    name: "Comprobar, no suponer",
    text: "Pruebas, fuzzing y verificación formal deciden si algo funciona, no lo que diga el modelo.",
  },
];

// Who Iván is, said plainly: self-taught, not a professional developer, his trade has been the motor trade.
export const honest = [
  {
    title: "Autodidacta",
    text: "Empecé a programar de crío en un juguete con BASIC y todo lo que sé lo he aprendido por mi cuenta.",
  },
  {
    title: "No soy desarrollador profesional",
    text: "Nunca he trabajado de programador en plantilla ni en grandes empresas: solo en las que he montado yo.",
  },
  {
    title: "Mi oficio, la automoción",
    text: "Más de veinte años: de mecánico a jefe de taller. Ahí he aplicado la tecnología siempre que he podido.",
  },
  {
    title: "Mi pasión, programar",
    text: "Webs, automatizaciones y herramientas para talleres y negocios, por mi cuenta. Con la IA llego a lo que antes me quedaba grande.",
  },
];

// Career, short. Where he comes from, not what he is looking for.
export const experience = [
  {
    when: "2023–2025",
    role: "Jefe de taller y responsable de flota",
    company: "Feu Vert España, WC Loc España",
    text: "Dirigí un taller con su equipo y después monté desde cero el área de flota de una empresa de alquiler.",
  },
  {
    when: "2015–2023",
    role: "Fundador",
    company: "DigitalKatt",
    text: "Mi pequeña consultora: webs, integraciones y automatizaciones para negocios del motor.",
  },
  {
    when: "2016–2018",
    role: "Cofundador",
    company: "Enganchese",
    text: "Distribución y montaje de enganches con una red de talleres. Llevé la parte técnica y la tecnología.",
  },
  {
    when: "2003–2016",
    role: "Mecánico y oficial mecánico",
    company: "CBF Navarro, Buggymania, TechMotor",
    text: "Donde aprendí el oficio: diagnóstico, reparación, montaje y atención al cliente.",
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
  { n: "500", suffix: "+", text: "pull requests revisados y fusionados" },
  { n: "90", suffix: " mil", text: "líneas de Rust, casi todas escritas por IA" },
  { n: "3", suffix: "", text: "equipos reales donde ya arranca" },
];

// Lessons from adkos. Each one is backed by a pull request of the adkos repository.
const pr = (n: number) => `https://github.com/adkosdev/adkos/pull/${n}`;
export const lessons = [
  {
    title: "Quien escribe no puede revisarse",
    text: "Cada fase de adkos pasó una auditoría que encontró lo que el autor no vio: el cargador aceptaba código que se podía escribir y ejecutar a la vez, y el kernel arrancaba sin cortar las interrupciones del firmware. Desde entonces revisa siempre un agente nuevo, y otro intenta atacar cada cambio.",
    href: pr(144),
    ref: "La revisión atacante",
  },
  {
    title: "Una mejora bonita puede romperlo todo",
    text: "Redibujar la consola solo donde cambiaba parecía más eficiente. En QEMU gastaba más CPU que copiar la pantalla entera, el sistema dejó de estar en reposo y las pruebas de arranque fallaron. Se deshizo y volvió con un método más barato. Medir antes de creer.",
    href: pr(425),
    ref: "El cambio deshecho",
  },
  {
    title: "Cada fallo se queda como prueba",
    text: "Las entradas que rompieron algo en el fuzzing se guardan en el repositorio y se repiten en cada ejecución. Un error corregido no puede volver sin que salte una alarma.",
    href: pr(487),
    ref: "Las regresiones guardadas",
  },
  {
    title: "Lo que falta se apunta, no se esconde",
    text: "La revisión de cierre encontró tres huecos, como una transferencia con el TPM sin tiempo máximo. En vez de taparlos deprisa, quedaron en la deuda conocida, que es pública, con la etapa que los cierra.",
    href: pr(561),
    ref: "La deuda apuntada",
  },
  {
    title: "El hardware real enseña lo que el emulador no",
    text: "Al arrancar en un portátil, una torre y un mini PC aparecieron tiempos de consola y huecos de USB que en QEMU no existían. Por eso el banco de pruebas incluye máquinas de verdad.",
    href: pr(561),
    ref: "Las máquinas de referencia",
  },
];

export const adkosStatus =
  "Experimental: arranca en QEMU y en tres equipos reales. Aún no es para el día a día ni tiene auditoría externa.";
