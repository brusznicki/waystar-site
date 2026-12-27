# Grow test coverage

> **Ticket `test-coverage`** · built **no** · accepted **no** · [BOARD.md](./BOARD.md)
>
> Code: `src/**/*.test.tsx`, floor in `vitest.config.ts`

## What this covers

Starter suite added 2026-12-10 (Vitest + Testing Library, 13 tests): page title and preview tags, routing
(home, about, 404), header links and mobile menu, contact scroll, footer links.

**Coverage today (Vitest 5, v8): 100% lines, statements, branches and functions, 21 tests. That is also the floor.**
New code comes with tests; never lower the floor to get green.

The number that matters is which behaviours are pinned by a test. Added 2026-12-27: Contact from `/about` and the 404
page, canonical URL and `og:url` per page, the mobile About link, the 404 page, the footer year. Not yet pinned:

- `vercel.json` rewrites and security headers. Needs a check that reads the file or hits a preview deploy.
- What the built `index.html` serves to crawlers with no JS (title, description, preview image).

Done when each item above has a test or is ruled out, and the floor matches the new coverage.

## Questions

1. **The unused card component was deleted** (2026-12-27) with `lucide-react`, `clsx` and `tailwind-merge`: only the old 404 page used them. Object if you want them kept for later pages.
