// Texts of the home page in each language. Strings that hold <b> or <em> are rendered with set:html;
// they are written here, never taken from visitors.

import type { Lang } from "#src/app/i18n.ts";

export const home = {
  es: {
    description:
      "Iván Martínez (acpdk). Viene de la automoción y explora cómo trabajar con la IA construyendo cosas reales. Su proyecto principal es adkos, un sistema operativo escrito en Rust.",
    ids: { adkos: "adkos", method: "metodo", ai: "ia", path: "trayectoria", support: "apoyo", contact: "contacto" },
    hero: {
      title: "Exploro cómo trabajar con IA. <em>Y lo demuestro construyendo cosas reales.</em>",
      lead: [
        "Creo que vamos hacia un mundo donde cada persona dirige su propio pequeño equipo de IA: la IA hace el trabajo, y la persona pone el criterio y la identidad.",
        "Llevo más de veinte años en la automoción, entre talleres, empresas propias y equipos a mi cargo, y hoy aplico esa experiencia a la IA. Mi prueba más grande es <b>adkos</b>, un sistema operativo en Rust escrito casi entero con IA.",
      ],
      nav: "Enlaces principales",
      primary: "Conoce adkos",
      secondary: "Cómo trabajo",
    },
    adkos: {
      eyebrow: "Mi gran proyecto",
      title: "adkos, <em>el sueño de niño.</em>",
      lead: "Empecé a trastear con un ordenador de juguete y una especie de BASIC. Hacer un sistema operativo propio siempre me quedó grande. Con la IA, por fin lo estoy haciendo.",
      text: [
        "Es una meta personal, y también una demostración: que con la IA se pueden construir cosas grandes si una persona la dirige con cabeza. Elegí un sistema operativo porque ahí los errores se notan: un fallo de memoria o de aislamiento acaba saliendo.",
        "Está montado como un buen taller. Cada servicio trabaja en su box, con su propia llave, y nadie tiene llave maestra. Si uno se lía, se le cierra la puerta, se le releva y los demás siguen a lo suyo.",
        "Le queda camino. Lo que falta está apuntado en el propio repositorio y lo voy cerrando. Es open source, sin anuncios y sin nada que vender.",
      ],
      repo: "Colabora en GitHub",
      x: "@adkosdev en X",
      facts: "Qué tiene adkos",
      status: "estado",
      stats: "adkos en cifras",
    },
    method: {
      eyebrow: "Cómo trabajo",
      title: "Dirijo la IA <em>como a un equipo de taller.</em>",
      lead: "Con la IA pasa como con un mecánico nuevo: trabaja rápido, sabe mucho y a veces se equivoca muy seguro de sí mismo. Mi forma de dirigirla no la copié de ningún sitio. Salió de mucha prueba y error, y de proyectos que se quedaron por el camino.",
      list: "Mi método",
      lessons: "Lo que me ha enseñado adkos",
    },
    ai: {
      eyebrow: "Por qué la IA",
      title: "Una IA abierta <em>es una forma de defenderte.</em>",
      text: [
        "De pequeño soñaba con robots, entre Star Wars y los libros de Asimov, y monté los primeros con fascículos. En 2010, mientras hacía un simulador de coches en la línea de rFactor y netKar Pro, empecé con el machine learning y tuve claro que esto llegaría. Lo que no pensé es que llegaría tan rápido.",
        "Soy optimista con la IA, siempre que sea abierta y libre para todo el mundo. Mucha gente la ve como una amenaza; yo la veo como una forma de defenderte. De ahí nace también adkos: un sistema abierto, sin telemetría y sin depender de ninguna empresa, que cualquiera puede leer, revisar y hacer suyo.",
        "Creo que el futuro cercano estará muy ligado a la IA y a la robótica, y que cada uno será un poco su propio jefe, con un pequeño equipo de IA. Ella hará el trabajo; nosotros pondremos el criterio. Por eso me interesa tanto aprender a dirigirla bien.",
      ],
    },
    path: {
      eyebrow: "De dónde vengo",
      title: "Vengo de la automoción, <em>no de la informática.</em>",
      text: [
        "Empecé de mecánico, monté dos empresas y acabé llevando un taller y una flota. De ahí saqué mi forma de trabajar: diagnosticar antes de tocar, no dar nada por bueno sin comprobarlo, y que quien firma un trabajo responda de él.",
        "Las empresas no salieron como quería, y de ellas aprendí lo que cuesta construir algo. Todo ese tiempo programé por mi cuenta, sin carrera y sin trabajar de desarrollador: webs, automatizaciones, un simulador de coches y bastantes proyectos que no llegué a terminar.",
      ],
      list: "Trayectoria",
    },
    support: {
      eyebrow: "Apoyo",
      title: "Lo hago por gusto, <em>y en abierto.</em>",
      text: [
        "Todo lo que publico es open source: cualquiera puede leerlo, usarlo y mejorarlo sin pagar nada.",
        "Si valoras mi trabajo y quieres apoyarme, puedes invitarme a un café. Es voluntario y no desbloquea nada: lo que hago sigue siendo igual de abierto para todos. Y si prefieres colaborar con código, ideas o avisando de un fallo, también me ayudas mucho.",
      ],
      nav: "Formas de apoyarme",
      coffee: "Invítame a un café",
      contribute: "Colabora en adkos",
    },
    contact: { eyebrow: "Contacto", profiles: "Dónde encontrarme" },
  },
  en: {
    description:
      "Iván Martínez (acpdk). He comes from the auto industry and explores how to work with AI by building real things. His main project is adkos, an operating system written in Rust.",
    ids: { adkos: "adkos", method: "method", ai: "ai", path: "background", support: "support", contact: "contact" },
    hero: {
      title: "I explore how to work with AI. <em>And I prove it by building real things.</em>",
      lead: [
        "I believe we're heading toward a world where each person runs their own small AI team: the AI does the work, and the person brings the judgment and the identity.",
        "I've spent more than twenty years in the auto industry, working in repair shops, running companies of my own and leading teams, and today I bring that experience to AI. My biggest proof is <b>adkos</b>, an operating system in Rust written almost entirely with AI.",
      ],
      nav: "Main links",
      primary: "Meet adkos",
      secondary: "How I work",
    },
    adkos: {
      eyebrow: "My big project",
      title: "adkos, <em>a childhood dream.</em>",
      lead: "I started out tinkering with a toy computer and a sort of BASIC. Building my own operating system always felt out of reach. With AI, I'm finally doing it.",
      text: [
        "It's a personal goal, and also a demonstration: that with AI you can build big things if a person directs it with good judgment. I chose an operating system because that's where mistakes show: a memory or isolation bug always comes out in the end.",
        "It's run like a good repair shop. Each service works in its own bay, with its own key, and nobody has a master key. If one of them messes up, its door is shut, it's replaced, and the rest carry on with their work.",
        "There's still a way to go. What's missing is written down in the repository itself, and I'm working through it. It's open source, with no ads and nothing to sell.",
      ],
      repo: "Contribute on GitHub",
      x: "@adkosdev on X",
      facts: "What adkos has",
      status: "status",
      stats: "adkos in numbers",
    },
    method: {
      eyebrow: "How I work",
      title: "I run AI <em>like a repair shop team.</em>",
      lead: "AI is like a new mechanic: it works fast, knows a lot and is sometimes confidently wrong. I didn't copy my way of directing it from anywhere. It came out of a lot of trial and error, and of projects that fell by the wayside.",
      list: "My method",
      lessons: "What adkos has taught me",
    },
    ai: {
      eyebrow: "Why AI",
      title: "AI that is open <em>is a way to defend yourself.</em>",
      text: [
        "As a kid I dreamed of robots, between Star Wars and Asimov's books, and built my first ones from a magazine series. In 2010, while building a car simulator along the lines of rFactor and netKar Pro, I got into machine learning and was sure this would come. I didn't think it would come so fast.",
        "I'm optimistic about AI, as long as it's open and free for everyone. A lot of people see it as a threat; I see it as a way to defend yourself. That's also where adkos comes from: an open system, with no telemetry and no dependence on any company, that anyone can read, review and make their own.",
        "I think the near future will be closely tied to AI and robotics, and that each of us will be a bit of our own boss, with a small AI team. It will do the work; we'll bring the judgment. That's why I care so much about learning to direct it well.",
      ],
    },
    path: {
      eyebrow: "Where I come from",
      title: "I come from the auto industry, <em>not from tech.</em>",
      text: [
        "I started out as a mechanic, set up two companies and ended up running a repair shop and a fleet. That's where my way of working comes from: diagnose before you touch anything, don't call anything good until you've checked it, and whoever signs off on a job answers for it.",
        "The companies didn't turn out as I wanted, and they taught me what it takes to build something. All that time I was programming on my own, with no degree and without ever working as a developer: websites, automations, a car simulator and quite a few projects I never finished.",
      ],
      list: "Background",
    },
    support: {
      eyebrow: "Support",
      title: "I do it because I enjoy it, <em>and in the open.</em>",
      text: [
        "Everything I publish is open source: anyone can read it, use it and improve it without paying anything.",
        "If you value my work and want to support me, you can buy me a coffee. It's voluntary and unlocks nothing: what I make stays just as open for everyone. And if you'd rather help with code, ideas or a bug report, that means a lot to me too.",
      ],
      nav: "Ways to support me",
      coffee: "Buy me a coffee",
      contribute: "Contribute to adkos",
    },
    contact: { eyebrow: "Contact", profiles: "Where to find me" },
  },
} as const satisfies Record<Lang, unknown>;
