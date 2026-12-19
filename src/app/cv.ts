// What Iván does now, his method, his background and his projects. No locations on purpose.
// Every text comes in Spanish and English, keyed by language.

import type { Lang } from "#src/app/i18n.ts";

// Career, short. Where he comes from, not what he is looking for.
export const experience: Record<Lang, { when: string; role: string; text: string }[]> = {
  es: [
    {
      when: "Hoy",
      role: "adkos, los juegos y el trabajo con IA",
      text: "A lo que dedico casi todo mi tiempo.",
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
      role: "adkos, games and working with AI",
      text: "What I spend almost all my time on.",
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

// Public repositories, grouped. Only public ones: a private repository is never listed here.
const gh = (repo: string) => `https://github.com/${repo}`;
type Repo = { name: string; kind: string; text: string; status?: string; href: string };
export const repoGroups: Record<Lang, { title: string; repos: Repo[] }[]> = {
  es: [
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
          text: "Repostajes, mantenimientos y cualquier otro gasto, con el consumo, el coste por kilómetro y avisos de revisión. Para Android e iOS, sin cuentas y sin nada que salga del móvil.",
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
      title: "Juegos",
      repos: [
        {
          name: "ForjIA",
          kind: "Skills y herramientas para agentes de IA",
          text: "Todo lo necesario para que un agente de IA haga un juego completo: el oficio de cada disciplina, seis motores y las herramientas de contenido.",
          status: "Recién publicado",
          href: gh("acpdk/forjia"),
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
  ],
  en: [
    {
      title: "Apps and websites",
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
        {
          name: "acpdk-webcv",
          kind: "Astro · Cloudflare Workers",
          text: "The code of this very website, with its legal texts and its form.",
          href: gh("acpdk/acpdk-webcv"),
        },
      ],
    },
    {
      title: "Games",
      repos: [
        {
          name: "ForjIA",
          kind: "Skills and tools for AI agents",
          text: "Everything an AI agent needs to make a whole game: the craft of each discipline, six engines and the content tools.",
          status: "Just released",
          href: gh("acpdk/forjia"),
        },
      ],
    },
    {
      title: "Foundations to build on",
      repos: [
        {
          name: "backend-boilerplate",
          kind: "Rust · Axum · PostgreSQL",
          text: "The foundation of a SaaS backend: accounts, passkeys, organizations, billing and privacy, deployed with Docker.",
          href: gh("acpdk/backend-boilerplate"),
        },
        {
          name: "frontend-boilerplate",
          kind: "React",
          text: "The web app on top of that foundation, with all its user flows and the DK design system.",
          href: gh("acpdk/frontend-boilerplate"),
        },
        {
          name: "web-boilerplate",
          kind: "Astro",
          text: "The public website: static HTML, a bilingual blog, EU legal texts and SEO.",
          href: gh("acpdk/web-boilerplate"),
        },
      ],
    },
    {
      title: "Around adkos",
      repos: [
        {
          name: "adkos",
          kind: "Operating system · Rust",
          text: "The microkernel, its drivers and services, with the debt and the roadmap in plain sight.",
          href: gh("adkosdev/adkos"),
        },
        {
          name: "design",
          kind: "Design system",
          text: "One look and one voice for the website, the terminal and every adkos app.",
          href: gh("adkosdev/design"),
        },
      ],
    },
  ],
};

// ForjIA, the game-making toolkit, taken from its README.
export const forjiaFacts: Record<Lang, { label: string; text: string }[]> = {
  es: [
    {
      label: "oficio",
      text: "189 skills: diseño, niveles, historia, arte, animación, shaders, sonido, música, interfaz, rendimiento y publicación.",
    },
    { label: "motores", text: "Godot, Unity, Unreal Engine, O3DE, CRYENGINE y three.js, con un mismo contrato." },
    {
      label: "herramientas",
      text: "Blender, Inkscape, Tiled, ffmpeg y otras, sin ventana, para que los agentes hagan solos el 2D, el 3D y el sonido.",
    },
    {
      label: "revisión",
      text: "Cada skill acaba en una comprobación que deja algo que ver: un render, un informe o un registro.",
    },
  ],
  en: [
    {
      label: "craft",
      text: "189 skills: design, levels, story, art, animation, shaders, sound, music, UI, performance and release.",
    },
    { label: "engines", text: "Godot, Unity, Unreal Engine, O3DE, CRYENGINE and three.js, behind one contract." },
    {
      label: "tools",
      text: "Blender, Inkscape, Tiled, ffmpeg and more, with no window, so agents make 2D, 3D and sound on their own.",
    },
    {
      label: "review",
      text: "Every skill ends with a check that leaves something to look at: a render, a report or a log.",
    },
  ],
};

export const forjiaStatus: Record<Lang, string> = {
  es: "Recién publicado. Godot está probado con el motor real; Unity y Unreal, aún no.",
  en: "Just released. Godot is tested with the real engine; Unity and Unreal not yet.",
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
