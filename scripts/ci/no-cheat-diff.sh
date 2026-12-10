#!/usr/bin/env bash
# Factory check, CI side of .claude/hooks/no-cheat.sh: fail a PR that modifies, deletes or renames an EXISTING
# test, fixture or golden file. Adding new tests is fine. Reuses the hook itself, so the patterns live in one place.
# Override: Chris adds the label `tests-approved` to the PR after reading why the test changed.
# Usage: scripts/ci/no-cheat-diff.sh <base-ref>
set -euo pipefail
base="${1:?base ref}"
hook=.claude/hooks/no-cheat.sh
hits=()
while IFS=$'\t' read -r status path _; do
  case "$status" in A*) continue ;; esac   # new files are allowed
  if ! printf '{"tool_input":{"file_path":"/%s"}}' "$path" | "$hook" 2>/dev/null; then hits+=("$status $path"); fi
done < <(git diff --name-status --find-renames "$base"...HEAD)
if [ ${#hits[@]} -eq 0 ]; then echo "no-cheat: no existing test, fixture or golden file changed"; exit 0; fi
printf 'no-cheat: this PR changes existing tests:\n'; printf '  %s\n' "${hits[@]}"
if [ "${TESTS_APPROVED:-false}" = "true" ]; then echo "Label tests-approved is set: allowed."; exit 0; fi
echo "Blocked. If the test is wrong, explain why in the PR; Chris adds the label tests-approved to allow it." >&2
exit 1
