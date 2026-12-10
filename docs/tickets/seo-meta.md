# Page titles, descriptions and link previews

> **Ticket `seo-meta`** · built **yes** · accepted **no** · [BOARD.md](./BOARD.md)
>
> Code: `src/lib/use-document-meta.ts`, `index.html`, `public/robots.txt`, `public/opengraph.jpg`

## What this covers

Per-page title and description set at runtime; `index.html` holds the fallback tags crawlers and link previews see.

## Questions

1. **`/about` declares the home page as its canonical URL.** `index.html` sets `canonical` and `og:url` to `https://www.waystarservices.com/` and the hook does not change them (verified by reading the hook), so search engines may fold /about into the home page. Fix: set canonical and og:url per page in the hook. OK?
2. **Link previews of /about show the home page's title.** Slack, LinkedIn and iMessage do not run JS, so they read `index.html` only. Fixing that needs pre-rendering at build time. Worth it for a two-page site, or leave it?
3. No `sitemap.xml`. Add one? (Low value for two pages.)
