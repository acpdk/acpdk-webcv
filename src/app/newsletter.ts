// The newsletter is closed. Only what the unsubscribe link of emails already sent still needs is left:
// the unsubscribe page and its status pages, served by the Worker.

export const NEWSLETTER = "/es/newsletter";

export const newsletter = {
  unsubscribeTitle: "Darse de baja",
  unsubscribeLead: "La newsletter ya no se envía. Si quieres, borro tu correo de la lista ahora mismo.",
  unsubscribeButton: "Borrar mi correo",
  back: "Volver al inicio",
};

export const results = {
  unsubscribed: {
    title: "Te has dado de baja",
    text: "Tu dirección se ha borrado de la lista. Gracias por haber leído.",
  },
  error: {
    title: "Algo no ha ido bien",
    text: "No se ha podido completar. Prueba otra vez o escríbeme y lo resuelvo yo.",
  },
} as const;

export type Result = keyof typeof results;

export const resultPath = (result: Result) => `${NEWSLETTER}/estado/${result}/`;
