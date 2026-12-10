# Contributing

This is the personal website of acpdk, built with LLMs. Bug reports, above all
security issues (report those privately, see [SECURITY.md](SECURITY.md)),
broken links, accessibility problems and typos are welcome.

## Before opening a pull request

```sh
pnpm install --frozen-lockfile
pnpm check   # Biome, astro check and the Worker types
pnpm build   # builds the site and verifies dist/
```

- One goal per pull request, kept small, with its own documentation updated.
- Code a person can follow: clear names, short functions and a simple structure.
- No inline scripts or styles: the Content Security Policy forbids them and
  `pnpm build` checks it.
- No new dependency unless it clearly earns its place.
- No private details of any machine or person: local paths, host or device
  names, IP addresses, user names, email addresses, tokens or keys.

The texts of the site are personal, so changes to them are best proposed in an
issue first. Pull requests are squash-merged, so the title becomes the commit
message, following Conventional Commits (`feat:`, `fix:`, `docs:`, `ci:`,
`chore:`). Say in the description if you used an LLM; it is expected here, not
a problem.

By contributing you agree that your work is released under the
[MIT license](LICENSE).
