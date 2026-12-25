Minimal portfolio of Iván Martínez (acpdk), built around one idea: he explores how to work with AI and proves it by building real things. The home page shows his main project, [adkos](https://adkos.dev/es/), how he directs AI (his method, backed by adkos pull requests), why AI matters to him, his background, a link to support him on Buy Me a Coffee and a contact form. It is published on acpdk.com with the design and stack of the previous site: Astro generates static HTML and Cloudflare Workers serves it. A small Worker (`worker/`) handles the contact form with Resend, and the unsubscribe link of the closed newsletter.

The site is in Spanish and English, like adkos.dev: Spanish at the root (`/`, `/es/legal/…`) and English under `/en/`, with a language link in the header and `hreflang` alternates. The closed newsletter's unsubscribe pages stay in Spanish only. Everything else in the repository is in English.

## Structure

| Path | Purpose |
|---|---|
| `src/app/i18n.ts` | Languages, home paths and the texts of the header and footer |
| `src/app/site.ts` | Owner details, links and profiles |
| `src/app/home.ts` | Home page texts, in Spanish and English |
| `src/app/cv.ts` | Method, lessons, background and adkos details, in Spanish and English |
| `src/app/Layout.astro` | Shared `<head>`, header and footer |
| `src/app/components/` | acpdk mark (`Mark.astro`), icons and forms |
| `src/app/styles/` | DK tokens and base, copied from `web-acpdk`, and home page styles |
| `src/pages/` | Home page and `404` in each language, legal texts in `es/legal/` and `en/legal/` (the Spanish text prevails) |
| `public/` | Fonts, icons, `robots.txt` and `_headers` (CSP and security headers) |
| `scripts/verify-dist.ts` | Checks the build: no inline scripts or styles, internal links and size |
| `src/app/newsletter.ts` | Texts of the unsubscribe page of the closed newsletter, shared with the Worker |
| `src/pages/es/newsletter/` | Unsubscribe and status pages, on the same routes as the previous site |
| `worker/` | Worker: contact form and newsletter unsubscribe, with Resend |
| `public/_redirects` | Old acpdk.com routes that redirect to the new ones |
| `wrangler.jsonc` | Cloudflare Workers configuration |

## Development

Requirements: Node.js 26 (`.nvmrc`) and pnpm 12.

```sh
pnpm install
pnpm dev
```

| Script | Does |
|---|---|
| `pnpm dev` | Development server on `http://localhost:4321` |
| `pnpm check` | Biome, `astro check` and the Worker types |
| `pnpm build` | Builds `dist/` and verifies it |
| `pnpm preview` | Serves `dist/` locally |

## Deploying to Cloudflare

The site is deployed as a Worker with static assets. `public/_headers` adds the CSP and the security headers, like the Caddyfile of `web-acpdk`.

**With Workers Builds (recommended).** In the Cloudflare dashboard: Workers & Pages → Create → Import a repository → `acpdk/acpdk-webcv`, with:

| Field | Value |
|---|---|
| Build command | `pnpm build` |
| Deploy command | `npx wrangler deploy` |
| Build variable | `SITE_ORIGIN`, optional: the final domain if it is not `https://acpdk.com` |

Every push to `main` deploys the site. Then add the domain to the Worker, under Settings → Domains & Routes.

**By hand**, with a Wrangler session:

```sh
pnpm build
npx wrangler deploy
```

## Legal pages

The legal pages are for people only. `noindex` keeps them out of search results, their `X-Robots-Tag` in `public/_headers` also rules out cached copies, snippets and following their links, and a Cloudflare custom rule (acpdk.com → Security → Security rules, "Legal pages: humans only") shows a managed challenge to every visitor of `/es/legal/*` and `/en/legal/*`, verified crawlers included. The rule lives in Cloudflare, not in this repository; switching it off there makes the pages open again. It does not cover `workers.dev`, so `workers_dev` is off in `wrangler.jsonc`.

`robots.txt` does not block these paths on purpose: a crawler kept out by it could still list the bare address in search results.

## Newsletter (closed)

The newsletter is closed: there is no sign-up form and `/api/subscribe` and `/api/confirm` are gone. Only the unsubscribe link of emails already sent still works (`/es/newsletter/baja/` and `/api/unsubscribe`, with a one-click `List-Unsubscribe`), and it deletes the contact from Resend. Tokens are computed as in `web-acpdk`, so they keep working as long as `UNSUBSCRIBE_SECRET` does not change. Once the list in Resend is deleted, this part can go too.

Worker secrets (Cloudflare → Worker → Settings → Variables and Secrets):

| Name | Type | What it is |
|---|---|---|
| `RESEND_API_KEY` | Secret | Resend API key |
| `UNSUBSCRIBE_SECRET` | Secret | Key that signs the unsubscribe links. Use the same one as before |
| `TURNSTILE_SECRET` | Secret | Secret key of the acpdk.com Turnstile widget (contact form) |

`RESEND_SEGMENT_ID` is no longer used and can be deleted. The widget's public site key is in `astro.config.ts`. `PUBLIC_TURNSTILE_SITEKEY` overrides it locally, for example with the testing key. The daily cap of the contact form is stored in the `LIMITS` KV namespace, already bound in `wrangler.jsonc`.

To try it locally, create `.dev.vars` with those variables (it is not committed) and run `pnpm build && npx wrangler dev`. With the [Turnstile testing keys](https://developers.cloudflare.com/turnstile/troubleshooting/testing/) no real widget is needed. `RESEND_BASE_URL` and `TURNSTILE_VERIFY_URL` point the Worker at mock servers.

## Contact form

The home page shows no email address: visitors write through the form in the Contact section, which posts to `/api/contact`. The Worker sends the message to `owner.email` (`src/app/site.ts`) from `CONTACT_FROM`, with `reply_to` set to the sender's address, so a plain reply works. It never sends anything to the address typed in the form. No custom JavaScript: the form sends its language in a hidden `lang` field, and the Worker redirects to `/es/contacto/estado/<result>/` or `/en/contact/status/<result>/`.

Filters, in order: origin, honeypot, minimum name and message, at most 3 links, 2 submissions per minute and IP (`CONTACT_LIMIT`), Turnstile with the `contact` action (in "only when needed" mode), validated on the server with Siteverify for the `SITE_URL` hostname, and `DAILY_CONTACT_LIMIT` (30) messages a day in the `LIMITS` KV namespace. The texts are in `src/app/contact.ts`.

## Keeping the design up to date

The tokens, base styles and icons come from `web-acpdk` (`src/app/styles/tokens.css`, `src/app/styles/base.css` and `src/app/components/Icon.astro`). If they change there, copy them here.

The mark is this site's own. The same drawing is in `src/app/components/Mark.astro`, `public/favicon.svg`, `favicon.ico` (16, 32 and 48 px), `apple-touch-icon.png` and `og.png`: change them together.

## License

[MIT](LICENSE). To report a security issue, see [SECURITY.md](SECURITY.md); to contribute, see [CONTRIBUTING.md](CONTRIBUTING.md).

The fonts in `public/fonts/` belong to their authors and keep their SIL Open Font License 1.1 (see `public/fonts/LICENSE.txt`).
