// Trayectoria, sacada del CV de Iván. Sin ubicaciones a propósito.

export const stats = [
  { n: "20", suffix: "+", text: "años en automoción" },
  { n: "100", suffix: "+", text: "talleres asociados en red" },
  { n: "10", suffix: "+", text: "clientes recurrentes de consultoría" },
];

export const experience = [
  {
    when: "2025",
    role: "Responsable de Flota",
    company: "WC Loc España",
    text: "Creé desde cero el área de flota en una empresa de 200 empleados y más de 10 M€ de facturación. Diseñé las bases para pasar del Excel a una gestión digital y coordiné delegaciones de todo el país con logística, producción y compras.",
  },
  {
    when: "2023–2025",
    role: "Jefe de Taller y Responsable Técnico",
    company: "Feu Vert España",
    text: "Dirigí un equipo de 7 técnicos: planificación diaria, asignación de trabajos y control de calidad. Renové la imagen y la organización del centro, y gestioné stock y equipos.",
  },
  {
    when: "2015–2023",
    role: "Fundador y consultor tecnológico",
    company: "DigitalKatt",
    text: "Consultora tecnológica para empresas de automoción: webs, backend, integraciones y automatizaciones para más de 10 clientes recurrentes.",
  },
  {
    when: "2016–2018",
    role: "Cofundador y Responsable Tecnológico",
    company: "Enganchese",
    text: "Llevé la empresa a ser el mayor distribuidor de enganches de Cataluña, con una red de más de 100 talleres asociados en toda España. Diseñé los procesos operativos y dirigí el equipo técnico.",
  },
  {
    when: "2003–2016",
    role: "Mecánico y oficial mecánico",
    company: "CBF Navarro, Buggymania, TechMotor",
    text: "Donde aprendí el oficio: recambios, diagnóstico, reparación, montaje de enganches y atención posventa.",
  },
];

export const skills = [
  "Coordinación interdepartamental",
  "Transformación digital",
  "Optimización de procesos",
  "Gestión de flotas y talleres",
  "Automatización con IA",
  "Desarrollo a medida",
];

// Apps open source. Sin enlace (href) mientras el repositorio siga siendo privado.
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

export const adkosStatus = "Experimental: 5 de 8 hitos, de momento solo arranca en QEMU.";
