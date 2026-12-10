# Security

acpdk.com is a personal website: static pages served by Cloudflare Workers and
a small Worker for the newsletter and the contact form. Security reports are
welcome.

## Reporting a vulnerability

Report it privately through GitHub: open the **Security** tab of this
repository and choose **Report a vulnerability**. Please do not open a public
issue for something that could be exploited.

Useful details are the page or route (for example `/api/...`), the commit you
tested, how to reproduce it and what an attacker gains.

## What to expect

This is a personal project, so there is no fixed response time. Reports are
read and answered in the private advisory. An exploitable issue stays private
until its fix is merged; then the advisory is published, with credit unless
you prefer otherwise.

## Scope

Only the latest `main`, as deployed on acpdk.com, is supported. In scope are
the pages, the security headers in `public/_headers` and the Worker in
`worker/`. Out of scope are denial of service, spam through the forms within
their rate limits, and the services the site relies on (Cloudflare, Resend).
Please do not test against real people's inboxes.
