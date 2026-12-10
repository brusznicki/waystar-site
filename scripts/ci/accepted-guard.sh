#!/usr/bin/env bash
# Factory check: agents never mark a ticket accepted. Fail a PR that turns any ticket's accepted stage to yes,
# unless Chris has added the label `accepted-by-chris`. Matches only the ticket header line, so prose that quotes
# "accepted **yes**" is allowed. Usage: scripts/ci/accepted-guard.sh <base-ref>
set -euo pipefail
base="${1:?base ref}"
hits=$(git diff "$base"...HEAD -- docs/tickets | grep -E '^\+> \*\*Ticket .*accepted \*\*yes\*\*' || true)
if [ -z "$hits" ]; then echo "accepted-guard: no ticket newly accepted"; exit 0; fi
echo "accepted-guard: this PR marks tickets accepted:"; echo "$hits"
if [ "${ACCEPTED_BY_CHRIS:-false}" = "true" ]; then echo "Label accepted-by-chris is set: allowed."; exit 0; fi
echo "Blocked. Only Chris accepts a ticket: he adds the label accepted-by-chris." >&2
exit 1
