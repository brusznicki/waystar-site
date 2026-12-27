# Page titles, descriptions and link previews

> **Ticket `seo-meta`** · built **yes** · accepted **no** · [BOARD.md](./BOARD.md)
>
> Code: `src/lib/use-document-meta.ts`, `index.html`, `public/robots.txt`, `public/opengraph.jpg`

## What this covers

Per-page title, description, canonical URL and `og:url` set at runtime; `index.html` holds the fallback tags crawlers and link previews see.

## Questions

1. **Canonical URLs assume www is primary.** Each page now sets its own canonical and `og:url` (fixed 2026-12-27), and Vercel redirects the bare domain to www. Keep www?
2. **Link previews of /about show the home page's title.** Slack, LinkedIn and iMessage do not run JS, so they read `index.html` only. Fixing that needs pre-rendering at build time. Worth it for a two-page site, or leave it?
3. No `sitemap.xml`. Add one? (Low value for two pages.)
