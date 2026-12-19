// Texts of the home page in each language. Strings that hold <b> or <em> are rendered with set:html;
// they are written here, never taken from visitors.

import type { Lang } from "#src/app/i18n.ts";

export const home = {
  es: {
    description:
      "Iván Martínez (acpdk), programador autodidacta. Investiga cómo trabajar con la IA y lo pone a prueba con adkos, un sistema operativo escrito en Rust.",
    ids: { path: "trayectoria", ai: "ia", adkos: "adkos", games: "juegos", projects: "proyectos", contact: "contacto" },
    hero: {
      title: "Aprendí a programar solo. <em>Hoy construyo un sistema operativo con IA.</em>",
      lead: [
        "Programar nunca ha sido mi trabajo. Mi oficio fue la automoción durante más de veinte años, y el código era lo que hacía al llegar a casa. No tengo carrera ni he trabajado de desarrollador: lo que sé lo aprendí por mi cuenta, haciendo cosas.",
        "Hoy dedico casi todo mi tiempo a una pregunta: cómo trabajar con la IA para sacarle partido. La respuesta la busco en <b>adkos</b>, el sistema operativo que quería hacer desde pequeño.",
      ],
      nav: "Enlaces principales",
      primary: "Conoce adkos",
      secondary: "Escríbeme",
    },
    path: {
      eyebrow: "De dónde vengo",
      title: "Vengo de la automoción, <em>no de la informática.</em>",
      text: [
        "Empecé de mecánico, después monté dos empresas y acabé llevando un taller y una flota. Ya no me dedico a ello. Lo cuento porque de ahí saqué mi forma de trabajar: no doy nada por bueno sin comprobarlo, y quien firma un trabajo responde de él.",
        "Todo ese tiempo programé por mi cuenta: webs, automatizaciones, un simulador de coches y bastantes proyectos que no llegué a terminar.",
      ],
      list: "Trayectoria",
    },
    ai: {
      eyebrow: "Por qué la IA",
      title: "La IA me acompaña <em>desde 2010.</em>",
      text: [
        "Con ocho o nueve años soñaba con robots. Monté los primeros, pequeñitos, de los que venían en fascículos.",
        "En 2010 llevaba tiempo haciendo un simulador de coches, en la línea de rFactor y netKar Pro. Ahí empecé con el machine learning y a entender cómo funcionaba aquello. Me impactó. Tuve claro que llegaría lo que está pasando ahora, aunque no pensé que fuera tan rápido.",
        "Ahora que ha llegado, mucha gente tiene dudas, y es normal. No vengo a convencer a nadie ni a quitarle el sitio a nadie. Solo quiero enseñar, con un proyecto grande y abierto, lo que se puede construir con ella. No sé cómo será el trabajo dentro de unos años, pero creo que merece la pena probarlo en serio.",
        "La forma en que trabajo con ella la he ido puliendo con el tiempo. No la copié de ningún sitio: salió de mucha prueba y error, y de proyectos que se quedaron por el camino.",
        "Con la IA pasa como con un mecánico nuevo. Trabaja rápido, sabe mucho y a veces se equivoca muy seguro de sí mismo. Por eso no firma nada solo: todo lo que escribe se revisa y se prueba antes de entrar, y qué entra lo decido yo.",
      ],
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
      lessons: "Lo que me ha enseñado",
    },
    games: {
      eyebrow: "Juegos",
      title: "Los juegos, <em>por donde entré.</em>",
      text: [
        "Mi primer proyecto grande fue un simulador de coches, y con él llegué al machine learning. Los juegos no me han soltado desde entonces: son de lo más difícil de programar, porque juntan código, arte, sonido, música y diseño, y todo tiene que encajar.",
        "Ahora los hago con IA, y lo que aprendo lo voy juntando en ForjIA, para que cualquiera pueda hacer el suyo sin conocer antes las herramientas. También tengo juegos propios en marcha, en Rust. Los enseñaré cuando estén listos.",
      ],
      lead: "Hacer juegos con IA, desde uno de una sola pantalla hasta un proyecto 3D grande, sin conocer antes las herramientas.",
      note: "Le da a cualquier agente de IA (Claude, Codex, Gemini CLI, OpenCode, Cursor y otros) el oficio de cada disciplina de un juego y las órdenes para manejar los motores y las herramientas de contenido. Le cuentas la idea, te hace unas pocas preguntas y construye el juego entero, revisando cada paso.",
      repo: "ForjIA en GitHub",
      facts: "Qué tiene ForjIA",
      status: "estado",
    },
    projects: {
      eyebrow: "Lo que publico",
      title: "Lo publico <em>por gusto.</em>",
      lead: "Lo que publico, lo publico entero: el código, las pruebas y lo que falla. Hay apps que uso yo, bases para no empezar cada proyecto de cero, herramientas para hacer juegos y lo que rodea a adkos. Casi todo lo ha escrito la IA, y todo lo he dirigido yo.",
      view: "Ver en GitHub",
      profile: "Mi perfil de GitHub",
      sponsors: "Si te gusta mi trabajo, puedes apoyarlo en",
    },
    contact: { eyebrow: "Contacto", profiles: "Dónde encontrarme" },
  },
  en: {
    description:
      "Iván Martínez (acpdk), self-taught programmer. He researches how to work with AI and puts it to the test with adkos, an operating system written in Rust.",
    ids: { path: "background", ai: "ai", adkos: "adkos", games: "games", projects: "projects", contact: "contact" },
    hero: {
      title: "I taught myself to code. <em>Now I'm building an operating system with AI.</em>",
      lead: [
        "Programming has never been my job. For more than twenty years I worked in the auto industry, and code was what I did when I got home. I have no degree and have never worked as a developer: what I know, I learned on my own, by building things.",
        "Today I spend almost all my time on one question: how to work with AI to get the most out of it. I'm looking for the answer in <b>adkos</b>, the operating system I've wanted to build since I was a kid.",
      ],
      nav: "Main links",
      primary: "Meet adkos",
      secondary: "Write to me",
    },
    path: {
      eyebrow: "Where I come from",
      title: "I come from the auto industry, <em>not from tech.</em>",
      text: [
        "I started out as a mechanic, then set up two companies and ended up running a repair shop and a fleet. I no longer work in that field. I mention it because that's where my way of working comes from: I don't call anything good until I've checked it, and whoever signs off on a job answers for it.",
        "All that time I was programming on my own: websites, automations, a car simulator and quite a few projects I never finished.",
      ],
      list: "Background",
    },
    ai: {
      eyebrow: "Why AI",
      title: "AI has been with me <em>since 2010.</em>",
      text: [
        "At eight or nine I dreamed of robots. I built my first ones, tiny ones, the kind that came piece by piece with a magazine series.",
        "In 2010 I had been building a car simulator for a while, along the lines of rFactor and netKar Pro. That's when I got into machine learning and started to understand how it worked. It made a deep impression on me. I was sure that what is happening now would come, though I didn't think it would come so fast.",
        "Now that it's here, a lot of people have doubts, and that's only natural. I'm not here to convince anyone or to take anyone's place. I just want to show, with a big open project, what can be built with it. I don't know what work will look like in a few years, but I think it's worth giving it a serious try.",
        "I've refined the way I work with it over time. I didn't copy it from anywhere: it came out of a lot of trial and error, and of projects that fell by the wayside.",
        "AI is like a new mechanic. It works fast, knows a lot and is sometimes confidently wrong. That's why it never signs off on anything alone: everything it writes is reviewed and tested before it goes in, and I decide what goes in.",
      ],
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
      lessons: "What it has taught me",
    },
    games: {
      eyebrow: "Games",
      title: "Games, <em>the way I got in.</em>",
      text: [
        "My first big project was a car simulator, and it's what led me to machine learning. Games have never let go of me since: they are among the hardest things to program, because they bring code, art, sound, music and design together, and all of it has to fit.",
        "Now I make them with AI, and I keep gathering what I learn in ForjIA, so that anyone can make their own without knowing the tools first. I also have games of my own in progress, in Rust. I'll show them when they're ready.",
      ],
      lead: "Make games with AI, from a one-screen game to a large 3D project, without knowing the tools first.",
      note: "It gives any AI agent (Claude, Codex, Gemini CLI, OpenCode, Cursor and others) the craft of each game discipline and the commands to operate the engines and content tools. You tell it your idea, it asks you a few questions and builds the whole game, checking every step.",
      repo: "ForjIA on GitHub",
      facts: "What ForjIA has",
      status: "status",
    },
    projects: {
      eyebrow: "What I publish",
      title: "I publish it <em>for the fun of it.</em>",
      lead: "What I publish, I publish in full: the code, the tests and what fails. There are apps I use myself, foundations so I don't start every project from scratch, tools for making games, and what surrounds adkos. AI wrote almost all of it, and I directed all of it.",
      view: "View on GitHub",
      profile: "My GitHub profile",
      sponsors: "If you like my work, you can support it on",
    },
    contact: { eyebrow: "Contact", profiles: "Where to find me" },
  },
} as const satisfies Record<Lang, unknown>;
