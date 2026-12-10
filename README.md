# Waystar Services — marketing site

Two-page static site for waystarservices.com. Extracted from the original Replit
monorepo; all of the Replit scaffolding (API server, Drizzle/Postgres layer,
codegen packages) has been dropped because the site never called any of it.

## Stack

Vite 7 + React 19 + Tailwind 4 + wouter. No backend, no API calls, no forms.

## Run

    npm install
    npm run dev        # local dev server
    npm run build      # production build to dist/
    npm run preview    # serve the built output
    npm run typecheck
    npm run lint
    npm test           # Vitest; npm run test:coverage enforces the floor
    npm run check:tickets

CI (`.github/workflows/ci.yml`) runs all of these on every PR into main.

## Pages

- `/`       `src/pages/HomePage.tsx`
- `/about`  `src/pages/AboutPage.tsx`
- 404       `src/pages/not-found.tsx`

## Notes

- Page titles and descriptions are set by `src/lib/use-document-meta.ts`.
  React 19 hoists `<title>`/`<meta>` rendered in components into `<head>` but
  appends rather than replaces, which duplicated the tags from `index.html`.
  The hook updates the existing tags in place instead. `index.html` holds the
  no-JS fallback metadata that crawlers see.
- `react-helmet-async` was removed. It declares peer support for React 16-18
  only, so npm refuses to install it against React 19 and the Vercel build
  fails. React 19's native document metadata replaces it.
- Images in `public/` and `src/assets/` were downsampled from the originals
  (hero 2048px/795KB to 1400px/104KB, team photos to 480px) to keep the
  deployment small.

## Deploy

Vercel, framework preset Vite, build `npm run build`, output `dist`.
`vercel.json` adds the SPA rewrite so `/about` survives a hard refresh, plus
basic security headers.

## Docs

Agent rules: `CLAUDE.md`. What the site does: `docs/spec.md` (draft). Tickets and open questions:
`docs/tickets/BOARD.md`.
