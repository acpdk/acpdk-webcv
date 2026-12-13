// Contact form texts. Used by the home page, the status pages and the Worker that handles the form.

import type { Lang } from "#src/app/i18n.ts";

// Base path of the contact status pages in each language.
export const CONTACT = { es: "/es/contacto", en: "/en/contact" } as const satisfies Record<Lang, string>;

// Turnstile widget action. The Worker checks that the token was issued for it.
export const CONTACT_ACTION = "contact";

export const LIMITS = { name: 80, email: 254, message: 4000, minMessage: 10, links: 3 };

export const contact = {
  es: {
    title: "¿Hablamos?",
    lead: "Esta web es mi carta de presentación. Si tienes un proyecto donde la IA tenga que trabajar de verdad, o quieres saber cómo lo hago, escríbeme. Contesto yo, normalmente en uno o dos días.",
    name: "Tu nombre",
    email: "Tu correo",
    emailHint: "Solo para contestarte.",
    message: "Mensaje",
    placeholder: "Cuéntame…",
    // Around the link to the privacy policy.
    consentBefore: "He leído la ",
    consentLink: "política de privacidad",
    consentAfter: " y acepto que use estos datos para contestarte.",
    button: "Enviar mensaje",
    infoTitle: "Información sobre protección de datos",
    info: "Responsable: Iván Martínez (acpdk). Finalidad: contestar a tu mensaje. Base legal: tu consentimiento. Destinatarios: Cloudflare (alojamiento y verificación anti-bots) y Resend (entrega del mensaje); no se ceden a nadie más. Derechos: acceso, rectificación, supresión y los demás que explica la política de privacidad.",
    section: "Contacto",
    back: "Volver al inicio",
    again: "Volver al formulario",
  },
  en: {
    title: "Shall we talk?",
    lead: "This website is my introduction. If you have a project where AI has to do real work, or you want to know how I do it, write to me. I reply myself, usually within a day or two.",
    name: "Your name",
    email: "Your email",
    emailHint: "Only so I can reply.",
    message: "Message",
    placeholder: "Tell me…",
    consentBefore: "I have read the ",
    consentLink: "privacy policy",
    consentAfter: " and agree to you using this data to reply to me.",
    button: "Send message",
    infoTitle: "Data protection information",
    info: "Controller: Iván Martínez (acpdk). Purpose: replying to your message. Legal basis: your consent. Recipients: Cloudflare (hosting and bot check) and Resend (message delivery); your data is not shared with anyone else. Rights: access, rectification, erasure and the others explained in the privacy policy.",
    section: "Contact",
    back: "Back to the home page",
    again: "Back to the form",
  },
} as const satisfies Record<Lang, Record<string, string>>;

export const contactResults = {
  es: {
    sent: {
      title: "Mensaje enviado",
      text: "Gracias por escribirme. Te contesto en tu correo, normalmente en uno o dos días.",
    },
    invalid: { title: "Ese correo no parece válido", text: "Revisa la @ y el dominio: lo necesito para contestarte." },
    short: {
      title: "Falta el mensaje",
      text: `Escribe tu nombre y un mensaje de al menos ${LIMITS.minMessage} caracteres.`,
    },
    links: {
      title: "Demasiados enlaces",
      text: `Deja como mucho ${LIMITS.links} enlaces en el mensaje y vuelve a enviarlo.`,
    },
    consent: { title: "Falta tu permiso", text: "Marca la casilla para aceptar la política de privacidad." },
    limited: { title: "Demasiados intentos seguidos", text: "Prueba otra vez dentro de un minuto." },
    bot: {
      title: "No se ha podido comprobar que eres una persona",
      text: "Vuelve a la portada, espera unos segundos y prueba otra vez. Si usas un bloqueador, deja pasar challenges.cloudflare.com.",
    },
    busy: {
      title: "Hoy no puedo recibir más mensajes",
      text: "Se ha llegado al máximo de mensajes de hoy. Prueba mañana o escríbeme por LinkedIn.",
    },
    error: { title: "Algo no ha ido bien", text: "No se ha podido enviar. Prueba otra vez o escríbeme por LinkedIn." },
  },
  en: {
    sent: {
      title: "Message sent",
      text: "Thanks for writing to me. I'll reply to your email, usually within a day or two.",
    },
    invalid: { title: "That email doesn't look right", text: "Check the @ and the domain: I need it to reply to you." },
    short: {
      title: "The message is missing",
      text: `Write your name and a message of at least ${LIMITS.minMessage} characters.`,
    },
    links: {
      title: "Too many links",
      text: `Keep it to ${LIMITS.links} links or fewer and send the message again.`,
    },
    consent: { title: "Your consent is missing", text: "Check the box to accept the privacy policy." },
    limited: { title: "Too many attempts in a row", text: "Try again in a minute." },
    bot: {
      title: "We couldn't confirm you're a person",
      text: "Go back to the home page, wait a few seconds and try again. If you use a blocker, allow challenges.cloudflare.com.",
    },
    busy: {
      title: "I can't take any more messages today",
      text: "Today's message limit has been reached. Try again tomorrow or message me on LinkedIn.",
    },
    error: {
      title: "Something went wrong",
      text: "The message couldn't be sent. Try again or message me on LinkedIn.",
    },
  },
} as const;

export type ContactResult = keyof (typeof contactResults)["es"];

export const contactResultPath = (lang: Lang, result: ContactResult) =>
  `${CONTACT[lang]}/${lang === "es" ? "estado" : "status"}/${result}/`;
