# waystar-site

Marketing site for waystarservices.com (Waystar Services, LLC, Annapolis MD). Two pages, static, no backend,
no forms, no API calls. Vite 7 + React 19 + Tailwind 4 + wouter, deployed on Vercel. `README.md` has the commands.

## Universal rules

- **Lead with the result or recommendation. Be brief.**
- **Bias for action.** We can roll back.
- **Don't cheat.** Never game tests or inputs to pass. If you've exhausted options and think a test is wrong,
  raise it.
- **Breadcrumbs:** when we go off-path, note it. After 2 detours, stop and check our course against the goal.
- **For migrated features, agree on golden test data before building.**
- **When you make a judgment call, state it and the one-line alternative.**
- **Before saying you're done, stop any background shells you started.**
- **Echo the prompt.** Start every final message with `the first 100 characters of the last prompt received are "…"`,
  then reread the prompt against your answer before sending. `.claude/hooks/prompt-echo.py` injects the exact line
  and sends a message back once if it is missing.
- **Agents never mark a ticket accepted.** See below.

## Source of truth

- `docs/spec.md`: what the site says and does. **Draft**: written from the code on 2026-12-09, not yet
  reviewed by Chris. Where it and the code disagree, ask.
- `docs/tickets/BOARD.md`: one ticket per page or feature, each ending in `## Questions`. A question lives
  in the ticket it blocks, not in a chat log.

## Ticket stages

Every ticket carries two stages in its header line (`> **Ticket `x`** · built **yes** · accepted **no**`):

- **built**: the code exists and does what the ticket says. An agent sets this.
- **accepted**: Chris has looked at it and said yes. **Only Chris sets this. An agent never does**, not after
  a clean build, not after a deploy, not because it looks finished.

The ticket header is the source. `BOARD.md` repeats it for scanning; change the header first, then the board.

## Site rules

- Copy on this site is a public, legal-adjacent statement about the firm and named people. Do not invent or
  reword claims (figures, credentials, bios, client types). Change copy only when a ticket gives the words.
- No secrets, no `.env*` files, no analytics or tracking scripts without a ticket.
- Every change passes `npm run typecheck` and `npm run build` before a PR.
- Never deploy. Vercel deploys from `main`; Chris merges. Never merge your own PR.
- Keep images small (see README: hero ~100 KB, team photos 480px).

## Tests

There are none. Verification is typecheck, build, and looking at the page (`npm run preview`). The no-cheat
hook used in the lien app is not installed here because there are no tests for it to guard. Add it with the
first test.
