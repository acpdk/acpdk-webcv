# acpdk-webcv

Minimal landing page of Iván Martínez (acpdk), as a short résumé: a brief introduction, his career in the automotive trade, what he is focused on now ([adkos](https://adkos.dev/es/)) and links to his profiles. It is published on acpdk.com with the design and stack of the previous site: Astro generates static HTML and Cloudflare Workers serves it. A small Worker (`worker/`) handles the newsletter subscription and the contact form with Resend.

The site's visible text is in Spanish; everything else in the repository is in English.

## Structure

| Path | Purpose |
|---|---|
| `src/app/site.ts` | Owner details, links and profiles |
| `src/app/cv.ts` | Career, figures, skills, projects and adkos details |
| `src/app/Layout.astro` | Shared `<head>`, header and footer |
| `src/app/components/` | acpdk mark (`Mark.astro`), icons and forms |
| `src/app/styles/` | DK tokens and base, copied from `web-acpdk`, and home page styles |
| `src/pages/` | Home page, legal texts in `es/legal/` and `404` |
| `public/` | Fonts, icons, `robots.txt` and `_headers` (CSP and security headers) |
| `scripts/verify-dist.ts` | Checks the build: no inline scripts or styles, internal links and size |
| `src/app/newsletter.ts` | Newsletter texts, shared by the pages and the Worker |
| `src/pages/es/newsletter/` | Confirm, unsubscribe and status pages, on the same routes as the previous site |
| `worker/` | Worker: subscription, confirmation and unsubscribe with Resend, contact form, and email templates |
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

## Newsletter

The form on the home page posts to `/api/subscribe`. The Worker sends a confirmation email (double opt-in) and, once confirmed, adds the contact to the Resend segment and sends the welcome email with its unsubscribe link and a one-click `List-Unsubscribe` header. There is no database: contacts live in Resend and links are signed with HMAC.

Tokens are computed as in `web-acpdk`. If `UNSUBSCRIBE_SECRET` is the same as before, the unsubscribe and confirmation links of emails already sent keep working.

Worker secrets (Cloudflare → Worker → Settings → Variables and Secrets), the same ones the `web-acpdk` API used:

| Name | Type | What it is |
|---|---|---|
| `RESEND_API_KEY` | Secret | Resend API key |
| `UNSUBSCRIBE_SECRET` | Secret | Key that signs the links. Use the same one as before |
| `RESEND_SEGMENT_ID` | Secret | Resend segment of the newsletter |
| `TURNSTILE_SECRET` | Secret | Secret key of the "acpdk.com newsletter" Turnstile widget |

The widget's public site key is in `astro.config.ts`. `PUBLIC_TURNSTILE_SITEKEY` overrides it locally, for example with the testing key. Daily caps are stored in the `LIMITS` KV namespace, already bound in `wrangler.jsonc`.

`SITE_URL` and `NEWSLETTER_FROM` are in `wrangler.jsonc`. The sender must belong to a domain verified in Resend.

### Bot protection

Before calling Resend, each sign-up goes through these filters, in order:

1. Origin: only submissions from the site itself are accepted.
2. Honeypot: a hidden field that only bots fill in.
3. Per-IP limit: 2 attempts per minute.
4. Cloudflare Turnstile, validated on the server with Siteverify. The token must be valid, for the `newsletter` action and for the `SITE_URL` hostname. If Siteverify does not answer, the sign-up is rejected.
5. Daily caps in KV: at most one confirmation a day per address (stored as an HMAC, never in clear) and `DAILY_CONFIRM_LIMIT` (20) a day in total, so the Resend quota shared with other sites is not exhausted.
6. Double opt-in: nobody joins the list without confirming from their inbox.

Without `TURNSTILE_SECRET` or the KV namespace, the Worker rejects every sign-up.

To try it locally, create `.dev.vars` with those variables (it is not committed) and run `pnpm build && npx wrangler dev`. With the [Turnstile testing keys](https://developers.cloudflare.com/turnstile/troubleshooting/testing/) no real widget is needed. `RESEND_BASE_URL` and `TURNSTILE_VERIFY_URL` point the Worker at mock servers.

## Contact form

The home page shows no email address: visitors write through the form in the Contact section, which posts to `/api/contact`. The Worker sends the message to `owner.email` (`src/app/site.ts`) from `CONTACT_FROM`, with `reply_to` set to the sender's address, so a plain reply works. It never sends anything to the address typed in the form. No custom JavaScript: the Worker redirects to `/es/contacto/estado/<result>/`.

Filters, in order: origin, honeypot, minimum name and message, at most 3 links, 2 submissions per minute and IP (`CONTACT_LIMIT`), Turnstile with the `contact` action (the same widget as the newsletter, in "only when needed" mode) and `DAILY_CONTACT_LIMIT` (30) messages a day in the `LIMITS` KV namespace. The texts are in `src/app/contact.ts`.

## Keeping the design up to date

The tokens, base styles, mark and icons come from `web-acpdk` (`src/app/styles/tokens.css`, `src/app/styles/base.css`, `src/app/components/Mark.astro` and `Icon.astro`). If they change there, copy them here.

## License

[MIT](LICENSE). To report a security issue, see [SECURITY.md](SECURITY.md); to contribute, see [CONTRIBUTING.md](CONTRIBUTING.md).

The fonts in `public/fonts/` belong to their authors and keep their SIL Open Font License 1.1 (see `public/fonts/LICENSE.txt`).
