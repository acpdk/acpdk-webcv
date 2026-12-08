# acpdk-webcv

Landing minimalista de Iván Martínez (acpdk), a modo de resumen o CV: una presentación breve, su trayectoria en automoción, en qué está centrado ahora ([adkos](https://adkos.dev/es/)) y enlaces a sus redes. Es una alternativa de una sola página a [acpdk.com](https://acpdk.com) y mantiene su diseño.

## Qué hay

| Ruta | Para qué |
|---|---|
| `index.html` | La página entera, en español |
| `aviso-legal.html` | Aviso legal y privacidad; remite a los datos del titular en acpdk.com |
| `styles.css` | Tokens del sistema de diseño DK (copiados de `web-acpdk`) y estilos de la página |
| `fonts/` | Hanken Grotesk e IBM Plex Mono, servidas desde el propio sitio (OFL 1.1) |
| `favicon.*`, `apple-touch-icon.png` | Iconos de acpdk |

HTML y CSS estáticos: sin build, sin JavaScript, sin cookies y sin peticiones a terceros. La CSP va en una etiqueta `meta`; si el servidor permite cabeceras, conviene enviarla también como cabecera.

## Probarla en local

```sh
python3 -m http.server 8000
```

Y abrir `http://localhost:8000`. Las rutas son absolutas (`/styles.css`), así que hay que servirla desde la raíz de un dominio o subdominio.

## Mantener el diseño al día

Los colores, tipografías, espaciados y el símbolo vienen de `web-acpdk` (`src/app/styles/tokens.css`, `src/app/styles/base.css` y `src/app/components/Mark.astro`). Si cambian allí, hay que copiarlos aquí a mano.

## Licencia

Repositorio privado. © 2026 Iván Martínez (acpdk). Todos los derechos reservados: el código, los textos y la marca no se pueden copiar ni reutilizar sin permiso.

Las fuentes de `fonts/` son de sus autores y mantienen su licencia SIL Open Font License 1.1 (ver `fonts/LICENSE.txt`).
