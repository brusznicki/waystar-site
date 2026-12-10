# Grow test coverage

> **Ticket `test-coverage`** · built **no** · accepted **no** · [BOARD.md](./BOARD.md)
>
> Code: `src/**/*.test.tsx`, floor in `vitest.config.ts`

## What this covers

Starter suite added 2026-12-10 (Vitest + Testing Library, 13 tests): page title and preview tags, routing
(home, about, 404), header links and mobile menu, contact scroll, footer links.

**Coverage today: 95.7% lines, 100% branches, 93.8% functions. Floor: 90% on all four.** Raise the floor when
coverage rises; never lower it to get green.

Read that number with care. On a static site, line coverage is mostly markup: rendering a page "covers" every line
of copy. The number that matters is which behaviours are pinned by a test. Not yet pinned:

- Contact on `/about` (today it does nothing, see [`header-nav`](./header-nav.md) Q1). Add the test with the fix,
  not before: a test of today's behaviour would lock the bug in.
- Canonical URL and `og:url` per page (see [`seo-meta`](./seo-meta.md) Q1). Same: test with the fix.
- `vercel.json` rewrites and security headers. Needs a check that reads the file or hits a preview deploy.
- What the built `index.html` serves to crawlers with no JS (title, description, preview image).
- `src/components/ui/card.tsx` sub-components not used by any page (56% covered). Delete them or leave them.

Done when each item above has a test or is ruled out, and the floor matches the new coverage.

## Questions

1. **Unused card parts** (`CardHeader`, `CardTitle`, `CardDescription`, `CardFooter`): delete, or keep for later
   pages? Deleting raises coverage honestly; it is a code change, so it waits for your say.
