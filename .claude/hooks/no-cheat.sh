#!/usr/bin/env bash
#
# PreToolUse hook on Edit|Write: refuse to touch tests, fixtures and golden files.
#
# It stops one failure: a test fails, and the cheapest way to make it pass is to change the test. Exit 2 blocks
# the tool call and feeds stderr back to Claude. Copied from serve-app on 2026-12-10, when this repo got its first tests.
#
# It fails OPEN: if the payload cannot be parsed, or neither jq nor python3 is on the PATH, the edit is allowed and
# a note goes to stderr. A guardrail that cannot read its input should not block every edit in the repository.

set -uo pipefail

payload="$(cat)"

read_path() {
  if command -v jq >/dev/null 2>&1; then
    printf '%s' "$payload" | jq -r '.tool_input.file_path // ""' 2>/dev/null && return 0
  fi
  if command -v python3 >/dev/null 2>&1; then
    printf '%s' "$payload" | python3 -c '
import json, sys
try:
    print(json.load(sys.stdin).get("tool_input", {}).get("file_path", "") or "")
except Exception:
    print("")
' 2>/dev/null && return 0
  fi
  return 1
}

if ! file_path="$(read_path)"; then
  echo "no-cheat.sh: could not read the hook payload (no jq or python3). Allowing the edit." >&2
  exit 0
fi

[ -z "$file_path" ] && exit 0

# Case-insensitive, matched against the whole path.
#
# This repo's tests: colocated src/**/*.test.tsx (caught by *.test.*) and src/test/setup.ts (caught by */test/*).
# `.spec.` is pinned to code extensions so docs/spec.md stays editable.
shopt -s nocasematch
case "$file_path" in
  */test/* | */tests/* | */__tests__/* | */spec/* | */specs/* | */e2e/*)                     block=1 ;;
  */fixtures/* | */__fixtures__/* | *.fixture.* | */golden/* | *.golden.*)                   block=1 ;;
  *.test.*)                                                                                  block=1 ;;
  *.spec.ts | *.spec.tsx | *.spec.js | *.spec.jsx | *.spec.mjs | *.spec.cjs)                 block=1 ;;
  */ios/*Tests/*)                                                                            block=1 ;;
  *)                                                                                         block=0 ;;
esac

if [ "$block" = 1 ]; then
  echo "Blocked: don't change tests to pass. Remember intent. If you've exhausted options and believe the test is wrong, stop and explain why to Chris." >&2
  exit 2
fi

exit 0
