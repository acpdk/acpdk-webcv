// Textos de la newsletter, los mismos que en web-acpdk (src/app/messages/es.ts).
// Los usan tanto las páginas como el Worker que envía los correos.

export const NEWSLETTER = "/es/newsletter";

// Acción del widget de Turnstile. El Worker comprueba que el token se emitió para ella.
export const TURNSTILE_ACTION = "newsletter";

export const newsletter = {
  name: "La newsletter de acpdk",
  pitch: "Las noticias de motor y tecnología que leo cada día, en un correo. La escribo por gusto.",
  label: "Tu correo",
  placeholder: "tu@correo.com",
  button: "Suscribirme",
  consent: "He leído la política de privacidad y quiero recibir la newsletter.",
  hint: "Es gratis y te das de baja cuando quieras.",
  infoTitle: "Información sobre protección de datos",
  info: "Responsable: Iván Martínez (acpdk). Finalidad: enviarte la newsletter. Base legal: tu consentimiento. Destinatarios: Cloudflare (alojamiento y verificación anti-bots) y Resend (envío de correo); no se ceden a nadie más. Derechos: acceso, rectificación, supresión y los demás que explica la política de privacidad.",
  confirmTitle: "Confirmar suscripción",
  confirmLead: "Un clic más y empezarás a recibir la newsletter: un correo al día sobre tecnología y motor.",
  confirmButton: "Sí, quiero recibirla",
  unsubscribeTitle: "Darse de baja",
  unsubscribeLead:
    "Dejarás de recibir la newsletter y borraré tu correo de la lista. Si cambias de idea, puedes volver a apuntarte cuando quieras.",
  unsubscribeButton: "Darme de baja",
  back: "Volver al inicio",
};

export const results = {
  pending: {
    title: "Mira tu correo",
    text: "Te he enviado un enlace para confirmar la suscripción. Si no lo ves en unos minutos, mira en spam.",
  },
  already: {
    title: "Ya estabas dentro",
    text: "Ese correo ya recibe la newsletter. Nos leemos en la próxima edición.",
  },
  confirmed: {
    title: "Suscripción confirmada",
    text: "Te he enviado un correo de bienvenida. El próximo correo de la newsletter te llegará pronto.",
  },
  unsubscribed: {
    title: "Te has dado de baja",
    text: "No recibirás más correos y tu dirección se ha borrado de la lista. Gracias por haber leído.",
  },
  invalid: { title: "Ese correo no parece válido", text: "Revisa la @ y el dominio y vuelve a probar." },
  consent: { title: "Falta tu permiso", text: "Marca la casilla para aceptar la política de privacidad." },
  limited: { title: "Demasiados intentos seguidos", text: "Prueba otra vez en un rato." },
  bot: {
    title: "No hemos podido comprobar que eres una persona",
    text: "Vuelve a la portada, espera a que aparezca la verificación y prueba otra vez. Si usas un bloqueador, deja pasar challenges.cloudflare.com.",
  },
  busy: {
    title: "Hoy no puedo enviar más",
    text: "Se ha llegado al máximo de correos de confirmación de hoy. Prueba mañana, o escríbeme y te apunto yo.",
  },
  error: {
    title: "Algo no ha ido bien",
    text: "No se ha podido completar. Prueba otra vez o escríbeme y lo resuelvo yo.",
  },
} as const;

export type Result = keyof typeof results;

export const resultPath = (result: Result) => `${NEWSLETTER}/estado/${result}/`;

export const mail = {
  brand: "acpdk",
  claim: "Tecnología útil, sin humo",
  footer: "Iván Martínez",
  confirmSubject: "Confirma tu suscripción a la newsletter de acpdk",
  confirmPreheader: "Un clic y empiezas a recibirla. Si no has sido tú, ignora este correo.",
  confirmTitle: "Un último paso",
  confirmText:
    "Alguien, seguramente tú, ha pedido recibir la newsletter de acpdk con este correo. Para empezar a recibirla, confírmalo:",
  confirmButton: "Sí, quiero recibirla",
  confirmIgnore: "Si no has sido tú, ignora este mensaje: no te apuntaré a nada.",
  welcomeSubject: "Ya estás dentro. Bienvenido a la newsletter de acpdk",
  welcomePreheader: "A partir de ahora, un correo al día sobre tecnología y motor.",
  welcomeTitle: "Ya estás dentro",
  welcomeText:
    "Gracias por confirmar. A partir de ahora te llegará un correo al día sobre coches y la tecnología que los mueve. Tecnología y motor, contados sin humo.",
  welcomeReply: "Si algo no te encaja o quieres proponerme un tema, responde a este correo. Lo leo yo.",
  welcomeUnsubscribe: "¿No quieres recibirla más?",
  welcomeUnsubscribeLink: "Darte de baja",
};
