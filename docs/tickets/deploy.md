# Hosting and deploy

> **Ticket `deploy`** · built **yes** · accepted **no** · [BOARD.md](./BOARD.md)
>
> Code: `vercel.json`, Vercel project (Vite preset, build `npm run build`, output `dist`)

## What this covers

SPA rewrite so `/about` survives a refresh, plus security headers (nosniff, SAMEORIGIN, referrer policy, HSTS with preload).

## Questions

1. **www.waystarservices.com is live on the Vercel project and is primary**; the bare domain redirects to it (308). Verified in Vercel's domain settings 2026-12-27. Keep www as primary?
2. **HSTS includes `preload`.** That is hard to undo once submitted to the preload list. Keep it?
