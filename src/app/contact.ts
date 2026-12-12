// Contact form texts. Used by the home page, the status pages and the Worker that handles the form.

export const CONTACT = "/es/contacto";

// Turnstile widget action. The Worker checks that the token was issued for it.
export const CONTACT_ACTION = "contact";

export const LIMITS = { name: 80, email: 254, message: 4000, minMessage: 10, links: 3 };

export const contact = {
  title: "¿Hablamos?",
  lead: "Esta web es mi carta de presentación. Si tienes un proyecto donde la IA tenga que trabajar de verdad, o quieres saber cómo lo hago, escríbeme. Contesto yo, normalmente en uno o dos días.",
  name: "Tu nombre",
  email: "Tu correo",
  emailHint: "Solo para contestarte.",
  message: "Mensaje",
  placeholder: "Cuéntame…",
  consent: "He leído la política de privacidad y acepto que use estos datos para contestarte.",
  button: "Enviar mensaje",
  infoTitle: "Información sobre protección de datos",
  info: "Responsable: Iván Martínez (acpdk). Finalidad: contestar a tu mensaje. Base legal: tu consentimiento. Destinatarios: Cloudflare (alojamiento y verificación anti-bots) y Resend (entrega del mensaje); no se ceden a nadie más. Derechos: acceso, rectificación, supresión y los demás que explica la política de privacidad.",
  back: "Volver al inicio",
  again: "Volver al formulario",
};

export const contactResults = {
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
  limited: { title: "Demasiados intentos seguidos", text: "Prueba otra vez en un minuto." },
  bot: {
    title: "No hemos podido comprobar que eres una persona",
    text: "Vuelve a la portada, espera unos segundos y prueba otra vez. Si usas un bloqueador, deja pasar challenges.cloudflare.com.",
  },
  busy: {
    title: "Hoy no puedo recibir más mensajes",
    text: "Se ha llegado al máximo de mensajes de hoy. Prueba mañana o escríbeme por LinkedIn.",
  },
  error: { title: "Algo no ha ido bien", text: "No se ha podido enviar. Prueba otra vez o escríbeme por LinkedIn." },
} as const;

export type ContactResult = keyof typeof contactResults;

export const contactResultPath = (result: ContactResult) => `${CONTACT}/estado/${result}/`;
