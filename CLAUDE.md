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
- Never deploy. Vercel deploys from `main`.
- Keep images small (see README: hero ~100 KB, team photos 480px).

## Hard rules

- **Never push to `main`. Every change goes on a branch and through a PR**, even a one-line copy fix. Chris
  reviews and merges; an agent never merges its own PR.
- **A PR is ready only when CI is green**: `checks` (typecheck, lint, tests with coverage, build) and `factory`
  (ticket format, no edits to existing tests, no ticket marked accepted). Run them locally first:
  `npm run typecheck && npm run lint && npm run test:coverage && npm run build && npm run check:tickets`.

## Tests

Vitest + Testing Library, colocated as `src/**/*.test.tsx`. `npm test` runs them; `npm run test:coverage` fails
under the floor in `vitest.config.ts`.

- **Coverage only goes up.** Raise the floor when coverage rises; never lower it to get green. New behaviour comes
  with a test. Growing the suite is ticket `test-coverage`.
- Test behaviour a visitor or crawler sees (links, routes, titles, menus), not markup. Rendering copy is not a test.
- `.claude/hooks/no-cheat.sh` blocks agent edits to existing tests; CI blocks them too unless Chris adds the label
  `tests-approved`. A new test file is fine. If a test looks wrong, say why in the PR.
