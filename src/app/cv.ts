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

// Background, without figures or achievements: where he comes from, not what he is looking for.
export const experience = [
  { when: "2023–2025", role: "Jefe de taller y responsable de flota", company: "Feu Vert España, WC Loc España" },
  { when: "2015–2023", role: "Fundador de una consultora tecnológica", company: "DigitalKatt" },
  { when: "2016–2018", role: "Cofundador y responsable tecnológico", company: "Enganchese" },
  { when: "2003–2016", role: "Mecánico y oficial mecánico", company: "CBF Navarro, Buggymania, TechMotor" },
];

// Other open source apps, built with the same method. No link (href) while the repository is still private.
export const projects: { name: string; kind: string; text: string; status: string; href?: string }[] = [
  {
    name: "ObdNex",
    kind: "Diagnosis OBD-II para Android",
    text: "Lee y borra averías con el móvil y un adaptador ELM327, revisa todos los módulos y muestra datos en directo. Sin anuncios ni pagos.",
    status: "En desarrollo · pronto en Google Play",
    href: "https://github.com/acpdk/obdnex",
  },
  {
    name: "MyCheckCar",
    kind: "Gastos y mantenimiento del coche",
    text: "Repostajes, mantenimientos, seguro y cualquier otro gasto, con el consumo, el coste por kilómetro y un aviso antes de la próxima revisión.",
    status: "En desarrollo · código abierto muy pronto",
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
