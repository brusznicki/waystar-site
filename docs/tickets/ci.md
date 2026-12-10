# CI checks on every PR

> **Ticket `ci`** · built **yes** · accepted **no** · [BOARD.md](./BOARD.md)
>
> Code: `.github/workflows/ci.yml`, `scripts/ci/`, `.claude/hooks/no-cheat.sh`, `vitest.config.ts`, `eslint.config.js`

## What this covers

GitHub Actions runs on every PR into `main` and every push to `main`. Two jobs, both required by the `main` ruleset
once Chris adds it:

- **checks**: `npm run typecheck`, `npm run lint`, `npm run test:coverage` (fails under the floor), `npm run build`.
- **factory**: every ticket has both stages, `## Questions` and a matching BOARD row (`npm run check:tickets`); a PR
  that changes an existing test fails unless Chris adds the label `tests-approved`; a PR that marks a ticket
  accepted fails unless Chris adds the label `accepted-by-chris`.

Copied from serve-app's CI (PR 2, 2026-12-10) without its `database` job: this site has no backend. The no-cheat
hook also blocks agents from editing test files locally, now that there are tests to guard.

## Questions

1. **Ruleset on `main`**: after this merges and CI is green on `main`, add the ruleset (PR required with 0 approvals,
   `checks` and `factory` required and up to date, no force push or delete, empty bypass list). Clicks to follow.
