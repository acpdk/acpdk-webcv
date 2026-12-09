# acpdk-webcv

Landing minimalista de Iván Martínez (acpdk), a modo de resumen o CV: una presentación breve, su trayectoria en automoción, en qué está centrado ahora ([adkos](https://adkos.dev/es/)) y enlaces a sus redes. Se publica en acpdk.com con el diseño y el stack de la web anterior: Astro genera HTML estático y Cloudflare Workers lo sirve. Un Worker pequeño (`worker/`) atiende la suscripción a la newsletter y el formulario de contacto con Resend.

## Estructura

| Ruta | Para qué |
|---|---|
| `src/app/site.ts` | Datos del titular, enlaces y redes |
| `src/app/cv.ts` | Trayectoria, cifras, aptitudes y datos de adkos |
| `src/app/Layout.astro` | `<head>`, cabecera y pie comunes |
| `src/app/components/` | Símbolo de acpdk (`Mark.astro`) e iconos |
| `src/app/styles/` | Tokens DK y base, copiados de `web-acpdk`, y estilos de la portada |
| `src/pages/` | Portada, textos legales en `es/legal/` y `404` |
| `public/` | Fuentes, iconos, `robots.txt` y `_headers` (CSP y cabeceras de seguridad) |
| `scripts/verify-dist.ts` | Comprueba el build: sin scripts ni estilos en línea, enlaces internos y peso |
| `src/app/newsletter.ts` | Textos de la newsletter, compartidos por las páginas y el Worker |
| `src/pages/es/newsletter/` | Páginas de confirmar, baja y estado, en las mismas rutas que la web anterior |
| `worker/` | Worker: suscripción, confirmación y baja con Resend, y plantillas de correo |
| `public/_redirects` | Rutas antiguas de acpdk.com que redirigen a la nueva |
| `wrangler.jsonc` | Configuración de Cloudflare Workers |

## Desarrollo

Requisitos: Node.js 26 (`.nvmrc`) y pnpm 12.

```sh
pnpm install
pnpm dev
```

| Script | Hace |
|---|---|
| `pnpm dev` | Servidor de desarrollo en `http://localhost:4321` |
| `pnpm check` | Biome, `astro check` y tipos del Worker |
| `pnpm build` | Genera `dist/` y lo verifica |
| `pnpm preview` | Sirve `dist/` en local |

## Publicar en Cloudflare

La web se publica como un Worker con archivos estáticos. `public/_headers` añade la CSP y las cabeceras de seguridad, igual que el Caddyfile de `web-acpdk`.

**Con Workers Builds (recomendado).** En el panel de Cloudflare: Workers y Pages → Crear → Importar un repositorio → `acpdk/acpdk-webcv`, con estos datos:

| Campo | Valor |
|---|---|
| Comando de build | `pnpm build` |
| Comando de despliegue | `npx wrangler deploy` |
| Variable de build | `SITE_ORIGIN`, opcional: el dominio final si no es `https://acpdk.com` |

Cada push a `main` publica la web. Después se añade el dominio en el Worker, en Configuración → Dominios y rutas.

**A mano**, con una sesión de Wrangler iniciada:

```sh
pnpm build
npx wrangler deploy
```

## Newsletter

El formulario de la portada envía a `/api/subscribe`. El Worker manda un correo de confirmación (doble opt-in) y, al confirmar, añade el contacto al segmento de Resend y envía la bienvenida con su enlace de baja y la cabecera `List-Unsubscribe` de un clic. No hay base de datos: los contactos viven en Resend y los enlaces van firmados con HMAC.

Los tokens se calculan igual que en `web-acpdk`. Si `UNSUBSCRIBE_SECRET` es el mismo de antes, los enlaces de baja y de confirmación de los correos ya enviados siguen funcionando.

Secretos del Worker (Cloudflare → Worker → Configuración → Variables y secretos), los mismos que usaba la API de `web-acpdk`:

| Nombre | Tipo | Qué es |
|---|---|---|
| `RESEND_API_KEY` | Secreto | Clave de la API de Resend |
| `UNSUBSCRIBE_SECRET` | Secreto | Clave para firmar los enlaces. Usa la misma que antes |
| `RESEND_SEGMENT_ID` | Secreto | Segmento de Resend de la newsletter |
| `TURNSTILE_SECRET` | Secreto | Clave secreta del widget de Turnstile «acpdk.com newsletter» |

La clave pública del widget está en `astro.config.ts`. `PUBLIC_TURNSTILE_SITEKEY` la sustituye en local, por ejemplo con la de pruebas. Los topes diarios se guardan en el KV `LIMITS`, ya enlazado en `wrangler.jsonc`.

`SITE_URL` y `NEWSLETTER_FROM` están en `wrangler.jsonc`. El remitente tiene que ser de un dominio verificado en Resend.

### Protección contra bots

Antes de llamar a Resend, cada alta pasa por estos filtros, en orden:

1. Origen: solo se aceptan envíos desde la propia web.
2. Honeypot: un campo oculto que solo rellenan los bots.
3. Límite por IP: 2 intentos por minuto.
4. Cloudflare Turnstile, validado en el servidor con Siteverify. El token tiene que ser válido, de la acción `newsletter` y del dominio de `SITE_URL`. Si Siteverify no responde, se rechaza.
5. Topes diarios en KV: como mucho una confirmación al día por correo (guardado como HMAC, nunca en claro) y `DAILY_CONFIRM_LIMIT` (20) al día en total, para no agotar el cupo de Resend que comparten otras webs.
6. Doble opt-in: nadie entra en la lista sin confirmar desde su buzón.

Sin `TURNSTILE_SECRET` o sin el KV, el Worker rechaza todas las altas.

Para probarlo en local, crea `.dev.vars` con esas variables (no se sube al repo) y ejecuta `pnpm build && npx wrangler dev`. Con las [claves de prueba de Turnstile](https://developers.cloudflare.com/turnstile/troubleshooting/testing/) no hace falta un widget real. `RESEND_BASE_URL` y `TURNSTILE_VERIFY_URL` permiten apuntar a servidores simulados.

## Formulario de contacto

La portada no muestra ningún correo: se escribe desde el formulario de la sección Contacto, que envía a `/api/contact`. El Worker manda el mensaje a `owner.email` (`src/app/site.ts`) desde `CONTACT_FROM`, con `reply_to` al correo de quien escribe, así que basta con responder. Nunca envía nada a la dirección que pone el formulario. Sin JavaScript propio: el Worker redirige a `/es/contacto/estado/<resultado>/`.

Filtros, en orden: origen, honeypot, nombre y mensaje mínimos, como mucho 3 enlaces, 2 envíos por minuto e IP (`CONTACT_LIMIT`), Turnstile con la acción `contact` (el mismo widget que la newsletter, en modo «solo si hace falta») y `DAILY_CONTACT_LIMIT` (30) mensajes al día en el KV `LIMITS`. Los textos están en `src/app/contact.ts`.

## Mantener el diseño al día

Los tokens, la base, el símbolo y los iconos vienen de `web-acpdk` (`src/app/styles/tokens.css`, `src/app/styles/base.css`, `src/app/components/Mark.astro` e `Icon.astro`). Si cambian allí, hay que copiarlos aquí.

## Licencia

Repositorio privado. © 2026 Iván Martínez (acpdk). Todos los derechos reservados: el código, los textos y la marca no se pueden copiar ni reutilizar sin permiso.

Las fuentes de `public/fonts/` son de sus autores y mantienen su licencia SIL Open Font License 1.1 (ver `public/fonts/LICENSE.txt`).
