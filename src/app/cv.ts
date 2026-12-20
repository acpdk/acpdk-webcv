// What Iván does now, how he works with AI, his background and his projects. No locations on purpose.
// Every text comes in Spanish and English, keyed by language.

import type { Lang } from "#src/app/i18n.ts";

// Career, short. Where he comes from, not what he is looking for.
export const experience: Record<Lang, { when: string; role: string; text: string }[]> = {
  es: [
    {
      when: "Hoy",
      role: "Explorar cómo trabajar con IA",
      text: "Con adkos como proyecto principal y un laboratorio de apps, herramientas y juegos.",
    },
    {
      when: "2023–2025",
      role: "Jefe de taller y responsable de flota",
      text: "Un taller, con su equipo a mi cargo. Después, el área de flota de una empresa de alquiler, montada desde el principio.",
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
  ],
  en: [
    {
      when: "Today",
      role: "Exploring how to work with AI",
      text: "With adkos as my main project and a lab of apps, tools and games.",
    },
    {
      when: "2023–2025",
      role: "Shop manager and fleet manager",
      text: "A repair shop, with its team reporting to me. Then the fleet department of a rental company, which I set up from scratch.",
    },
    {
      when: "2015–2023",
      role: "Founder of a digital company",
      text: "Websites, integrations and automations for automotive businesses.",
    },
    {
      when: "2016–2018",
      role: "Co-founder of a trailer hitch company",
      text: "With its own workshop and a network of more than a hundred repair shops. I ran the technical side.",
    },
    {
      when: "2003–2016",
      role: "Mechanic, then senior mechanic",
      text: "Where I learned the trade: diagnostics, repair and installation.",
    },
  ],
};

// Repositories of the lab, grouped by what they are for: only the main public ones, chosen by Iván.
// adkos is not listed: it has its own section. A private repository is never listed here.
const gh = (repo: string) => `https://github.com/${repo}`;
type Repo = { name: string; kind: string; text: string; status?: string; href: string };
export const repoGroups: Record<Lang, { title: string; repos: Repo[] }[]> = {
  es: [
    {
      title: "IA aplicada al motor",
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
          text: "Repostajes, mantenimientos y cualquier otro gasto, con el consumo, el coste por kilómetro y avisos de revisión. Para Android e iOS, sin cuentas y sin nada que salga del móvil.",
          status: "En desarrollo",
          href: gh("acpdk/mycheckcar"),
        },
      ],
    },
    {
      title: "Herramientas para crear con IA",
      repos: [
        {
          name: "ForjIA",
          kind: "Juegos con IA · skills y herramientas para agentes",
          text: "Todo lo necesario para que un agente de IA haga un juego completo: el oficio de cada disciplina, seis motores y las herramientas de contenido.",
          status: "Recién publicado",
          href: gh("acpdk/forjia"),
        },
      ],
    },
  ],
  en: [
    {
      title: "AI for cars",
      repos: [
        {
          name: "ObdNex",
          kind: "OBD-II diagnostics for Android",
          text: "Read and clear fault codes with your phone and an ELM327 adapter, scan every module and watch live data. No ads, no payments.",
          status: "In development · coming soon to Google Play",
          href: gh("acpdk/obdnex"),
        },
        {
          name: "MyCheckCar",
          kind: "Car expenses and maintenance",
          text: "Fill-ups, maintenance and any other expense, with fuel consumption, cost per kilometer and service reminders. For Android and iOS, with no accounts, and nothing leaves your phone.",
          status: "In development",
          href: gh("acpdk/mycheckcar"),
        },
      ],
    },
    {
      title: "Tools to build with AI",
      repos: [
        {
          name: "ForjIA",
          kind: "Games with AI · skills and tools for agents",
          text: "Everything an AI agent needs to make a whole game: the craft of each discipline, six engines and the content tools.",
          status: "Just released",
          href: gh("acpdk/forjia"),
        },
      ],
    },
  ],
};

// How Iván directs AI, in four rules. The lessons below back them with pull requests of adkos.
export const method: Record<Lang, { title: string; text: string }[]> = {
  es: [
    {
      title: "Nadie revisa lo suyo",
      text: "Lo que escribe un agente lo revisa otro, y un tercero intenta romperlo. Qué entra lo decido yo.",
    },
    {
      title: "Se prueba antes de entrar",
      text: "Ningún cambio entra sin pasar las pruebas. Si algo parece mejor, se mide, y si no lo es, se deshace.",
    },
    {
      title: "Lo pendiente, a la vista",
      text: "Lo que falta o queda a medias se apunta en público, con la etapa en la que se cerrará. Nada se tapa deprisa.",
    },
    {
      title: "Cada cosa en su sitio",
      text: "Cuando un proyecto crece, la IA tiende a desperdigarse. Lo divido en zonas con sus reglas y dejo el método por escrito, para que cada agente sepa dónde está y qué puede tocar.",
    },
  ],
  en: [
    {
      title: "Nobody reviews their own work",
      text: "What one agent writes, another reviews, and a third tries to break. I decide what goes in.",
    },
    {
      title: "Tested before it goes in",
      text: "No change goes in without passing the tests. If something seems better, it gets measured, and if it isn't, it gets reverted.",
    },
    {
      title: "What is pending, in plain sight",
      text: "What is missing or half done is written down in public, along with the stage in which it will be closed. Nothing gets patched in a hurry.",
    },
    {
      title: "Everything in its place",
      text: "As a project grows, AI tends to scatter. I split it into zones with their own rules and keep the method in writing, so every agent knows where it is and what it may touch.",
    },
  ],
};

export const adkosFacts: Record<Lang, { label: string; text: string }[]> = {
  es: [
    { label: "kernel", text: "Microkernel pequeño. Drivers, archivos, red e interfaz van fuera, aislados." },
    { label: "arranque", text: "Cargador UEFI propio con firmas híbridas Ed25519 + ML-DSA-65." },
    { label: "permisos", text: "Handles en lugar de root y cifrado de datos por usuario." },
    { label: "propio", text: "Sistema de archivos adkfs con journal y pila de red TCP/IP." },
  ],
  en: [
    {
      label: "kernel",
      text: "A small microkernel. Drivers, files, networking and the interface run outside it, isolated.",
    },
    { label: "boot", text: "Its own UEFI loader, with hybrid Ed25519 + ML-DSA-65 signatures." },
    { label: "permissions", text: "Handles instead of root, and per-user data encryption." },
    { label: "homegrown", text: "The adkfs file system with a journal, and its own TCP/IP network stack." },
  ],
};

// adkos in figures, taken from its repository (merged pull requests and lines of Rust) and its README.
export const adkosStats: Record<Lang, { n: string; suffix: string; text: string }[]> = {
  es: [
    { n: "500", suffix: "+", text: "cambios revisados y aceptados" },
    { n: "100", suffix: " mil", text: "líneas de Rust, casi todas de la IA" },
    { n: "3", suffix: "", text: "equipos reales donde ya arranca" },
  ],
  en: [
    { n: "500", suffix: "+", text: "changes reviewed and accepted" },
    { n: "100", suffix: "k", text: "lines of Rust, almost all written by AI" },
    { n: "3", suffix: "", text: "real machines it already boots on" },
  ],
};

// Lessons from adkos. Each one is backed by a pull request of the adkos repository.
const pr = (n: number) => ({ href: `https://github.com/adkosdev/adkos/pull/${n}`, ref: `PR #${n}` });
export const lessons: Record<Lang, { title: string; text: string; href: string; ref: string }[]> = {
  es: [
    {
      title: "El autor no revisa su propio código",
      text: "Las primeras auditorías encontraron fallos que no había visto el agente que escribió el código. Desde entonces cada cambio lo revisa otro agente, y uno más intenta atacarlo.",
      ...pr(144),
    },
    {
      title: "Medir antes de optimizar",
      text: "Redibujar la consola solo donde cambiaba parecía más eficiente. Resultó que gastaba más CPU y hacía fallar las pruebas de arranque, así que se deshizo.",
      ...pr(425),
    },
    {
      title: "Los fallos arreglados se guardan",
      text: "Cada entrada que rompió algo en el fuzzing se queda en el repositorio y se vuelve a probar en cada ejecución, para que el fallo no vuelva sin que se note.",
      ...pr(487),
    },
    {
      title: "Lo pendiente se apunta",
      text: "La revisión de cierre de una etapa encontró tres huecos. No se taparon deprisa: quedaron en la deuda pública, con la etapa en la que se cierran. Y las pruebas en equipos reales sacaron problemas que en QEMU no aparecían.",
      ...pr(561),
    },
  ],
  en: [
    {
      title: "Authors don't review their own code",
      text: "The first audits found bugs that the agent that wrote the code had missed. Since then, every change is reviewed by another agent, and one more tries to attack it.",
      ...pr(144),
    },
    {
      title: "Measure before optimizing",
      text: "Redrawing the console only where it had changed looked more efficient. It turned out to use more CPU and to break the boot tests, so it was reverted.",
      ...pr(425),
    },
    {
      title: "Fixed bugs are kept",
      text: "Every input that broke something during fuzzing stays in the repository and is tested again on every run, so the bug cannot come back unnoticed.",
      ...pr(487),
    },
    {
      title: "What is pending gets written down",
      text: "The review that closed one stage found three gaps. They were not patched in a hurry: they went into the public debt list, with the stage in which each one will be closed. And testing on real machines turned up problems that never showed up in QEMU.",
      ...pr(561),
    },
  ],
};

export const adkosStatus: Record<Lang, string> = {
  es: "Experimental. Aún no es para el día a día ni tiene auditoría externa.",
  en: "Experimental. Not ready for everyday use yet, and not externally audited.",
};
