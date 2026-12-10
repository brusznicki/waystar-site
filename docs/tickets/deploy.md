# Hosting and deploy

> **Ticket `deploy`** · built **yes** · accepted **no** · [BOARD.md](./BOARD.md)
>
> Code: `vercel.json`, Vercel project (Vite preset, build `npm run build`, output `dist`)

## What this covers

SPA rewrite so `/about` survives a refresh, plus security headers (nosniff, SAMEORIGIN, referrer policy, HSTS with preload).

## Questions

1. **Is www.waystarservices.com pointed at the Vercel project yet**, and which is primary, www or bare? Hypothesis, untested: the canonical tags assume www.
2. **HSTS includes `preload`.** That is hard to undo once submitted to the preload list. Keep it?
