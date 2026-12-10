# Grow test coverage

> **Ticket `test-coverage`** · built **no** · accepted **no** · [BOARD.md](./BOARD.md)
>
> Code: `src/**/*.test.tsx`, floor in `vitest.config.ts`

## What this covers

Starter suite added 2026-12-10 (Vitest + Testing Library, 13 tests): page title and preview tags, routing
(home, about, 404), header links and mobile menu, contact scroll, footer links.

**Coverage today (Vitest 5, v8): 91.7% lines, 91.8% statements, 90% branches, 82.1% functions. Floor: 90% lines,
statements and branches; 80% functions.** Raise the floor when coverage rises; never lower it to get green.

Vitest 5 counts statements, not markup lines, so copy no longer inflates the number (Vitest 3 reported 95.7% on the
same tests). Still, the number that matters is which behaviours are pinned by a test. Not yet pinned:

- Contact on `/about` (today it does nothing, see [`header-nav`](./header-nav.md) Q1). Add the test with the fix,
  not before: a test of today's behaviour would lock the bug in.
- Canonical URL and `og:url` per page (see [`seo-meta`](./seo-meta.md) Q1). Same: test with the fix.
- `vercel.json` rewrites and security headers. Needs a check that reads the file or hits a preview deploy.
- What the built `index.html` serves to crawlers with no JS (title, description, preview image).
- Mobile menu About link closes the menu (`Header.tsx` line 60).
- `src/components/ui/card.tsx` sub-components not used by any page (4 of 6 functions uncovered). Delete them or
  leave them.

Done when each item above has a test or is ruled out, and the floor matches the new coverage.

## Questions

1. **Unused card parts** (`CardHeader`, `CardTitle`, `CardDescription`, `CardFooter`): delete, or keep for later
   pages? Deleting raises coverage honestly; it is a code change, so it waits for your say.
