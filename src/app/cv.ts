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

export const adkosStatus = "Experimental: arranca en QEMU y ya en tres equipos reales. Aún no es para el día a día.";
