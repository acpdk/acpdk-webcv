# acpdk-webcv

Landing minimalista de Iván Martínez (acpdk), a modo de resumen o CV: una presentación breve, su trayectoria en automoción, en qué está centrado ahora ([adkos](https://adkos.dev/es/)) y enlaces a sus redes. Se publica en acpdk.com con el diseño y el stack de la web anterior: Astro genera HTML estático y Cloudflare Workers lo sirve. Un Worker pequeño (`worker/`) atiende la suscripción a la newsletter con Resend.

## Estructura

| Ruta | Para qué |
|---|---|
| `src/app/site.ts` | Datos del titular, enlaces y redes |
| `src/app/cv.ts` | Trayectoria, cifras, aptitudes y datos de adkos |
| `src/app/Layout.astro` | `<head>`, cabecera y pie comunes |
| `src/app/components/` | Símbolo de acpdk (`Mark.astro`) e iconos |
| `src/app/styles/` | Tokens DK y base, copiados de `web-acpdk`, y estilos de la portada |
| `src/pages/` | Portada, `aviso-legal/` y `404` |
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
| Variable de build | `SITE_ORIGIN` = el dominio final, por ejemplo `https://cv.example.com` |

Cada push a `main` publica la web. Después se añade el dominio en el Worker, en Configuración → Dominios y rutas.

**A mano**, con una sesión de Wrangler iniciada:

```sh
SITE_ORIGIN=https://cv.example.com pnpm build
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
| `TURNSTILE_SECRET_KEY` | Secreto | Clave secreta del widget de Turnstile |

La clave pública del widget (`PUBLIC_TURNSTILE_SITEKEY`) tiene por defecto la del widget «acpdk.com newsletter» en `astro.config.ts`; una variable de build con el mismo nombre la sustituye.

`SITE_URL`, `NEWSLETTER_FROM` y `DAILY_CONFIRM_LIMIT` están en `wrangler.jsonc`. El remitente tiene que ser de un dominio verificado en Resend.

### Protección contra bots

Antes de llamar a Resend, cada alta pasa por estos filtros, en orden:

1. Origen: solo se aceptan envíos desde la propia web.
2. Honeypot: un campo oculto que solo rellenan los bots.
3. Límite por IP: 2 intentos por minuto.
4. Cloudflare Turnstile, validado en el servidor con Siteverify. El token tiene que ser válido, de la acción `newsletter` y del dominio de `SITE_URL`. Si Siteverify no responde, se rechaza.
5. Límite por correo: una confirmación por minuto a la misma dirección.
6. Topes en el KV `LIMITS`: una confirmación al día por dirección (guardada como HMAC, no en claro) y `DAILY_CONFIRM_LIMIT` (20) al día en total. Así la newsletter nunca gasta más de 20 de los 100 correos diarios del plan gratuito de Resend, que comparte con los accesos de aunomos.com.
7. Doble opt-in: nadie entra en la lista sin confirmar desde su buzón.

Sin `TURNSTILE_SECRET_KEY`, el Worker rechaza todas las altas.

Para probarlo en local, crea `.dev.vars` con esas variables (no se sube al repo) y ejecuta `pnpm build && npx wrangler dev`. Con las [claves de prueba de Turnstile](https://developers.cloudflare.com/turnstile/troubleshooting/testing/) no hace falta un widget real. `RESEND_BASE_URL` y `TURNSTILE_VERIFY_URL` permiten apuntar a servidores simulados.

## Mantener el diseño al día

Los tokens, la base, el símbolo y los iconos vienen de `web-acpdk` (`src/app/styles/tokens.css`, `src/app/styles/base.css`, `src/app/components/Mark.astro` e `Icon.astro`). Si cambian allí, hay que copiarlos aquí.

## Licencia

Repositorio privado. © 2026 Iván Martínez (acpdk). Todos los derechos reservados: el código, los textos y la marca no se pueden copiar ni reutilizar sin permiso.

Las fuentes de `public/fonts/` son de sus autores y mantienen su licencia SIL Open Font License 1.1 (ver `public/fonts/LICENSE.txt`).
