# acpdk-webcv

Landing minimalista de Iván Martínez (acpdk), a modo de resumen o CV: una presentación breve, su trayectoria en automoción, en qué está centrado ahora ([adkos](https://adkos.dev/es/)) y enlaces a sus redes. Es una alternativa de una sola página a [acpdk.com](https://acpdk.com), con su mismo diseño y su mismo stack: Astro genera HTML estático y Cloudflare Workers lo sirve como archivos estáticos, sin código de servidor.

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
| `wrangler.jsonc` | Configuración de Cloudflare Workers (solo archivos estáticos) |

## Desarrollo

Requisitos: Node.js 26 (`.nvmrc`) y pnpm 12.

```sh
pnpm install
pnpm dev
```

| Script | Hace |
|---|---|
| `pnpm dev` | Servidor de desarrollo en `http://localhost:4321` |
| `pnpm check` | Biome y `astro check` |
| `pnpm build` | Genera `dist/` y lo verifica |
| `pnpm preview` | Sirve `dist/` en local |

## Publicar en Cloudflare

La web se publica como un Worker con solo archivos estáticos. `public/_headers` añade la CSP y las cabeceras de seguridad, igual que el Caddyfile de `web-acpdk`.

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

## Mantener el diseño al día

Los tokens, la base, el símbolo y los iconos vienen de `web-acpdk` (`src/app/styles/tokens.css`, `src/app/styles/base.css`, `src/app/components/Mark.astro` e `Icon.astro`). Si cambian allí, hay que copiarlos aquí.

## Licencia

Repositorio privado. © 2026 Iván Martínez (acpdk). Todos los derechos reservados: el código, los textos y la marca no se pueden copiar ni reutilizar sin permiso.

Las fuentes de `public/fonts/` son de sus autores y mantienen su licencia SIL Open Font License 1.1 (ver `public/fonts/LICENSE.txt`).
