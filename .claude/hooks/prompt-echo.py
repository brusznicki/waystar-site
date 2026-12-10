#!/usr/bin/env python3
"""
Prompt echo: make every agent prove, in its final message, which prompt it is answering.

Two Claude Code hooks share this one file:

  inject  (UserPromptSubmit)  Takes the first 100 characters of the prompt just received, saves them for this
                              session, and adds a note to Claude's context: start the final message with
                              `the first 100 characters of the last prompt received are "<those characters>"`,
                              and reread the prompt against the draft before sending it.

  check   (Stop)              When Claude tries to end its turn, looks at the final message. If it does not start
                              with that sentence and those characters, the turn is blocked once and Claude is told
                              to rewrite the message. If the second try still misses, it is let through with a note
                              on stderr, so a confused agent can never be stuck in a loop.

Why: drift. When an agent answers a prompt from three turns ago, or a summary of the prompt rather than the prompt,
the echo shows it at a glance, and having to copy the words out is the moment it rereads them.

It fails OPEN, like no-cheat.sh: unreadable input, no saved prompt, or no python3 means nothing is blocked.
Turn it off for one shell with `PROMPT_ECHO=off`.

Portable: plain Python 3 standard library, no repo-specific paths. Copy this file and the two settings.json
entries to any repo.
"""

import json
import os
import re
import sys
import tempfile

LEAD = "the first 100 characters of the last prompt received are"
LENGTH = 100


def normalize(text: str) -> str:
    """Collapse every run of whitespace (newlines included) to one space, so a multi-line prompt echoes on one line."""
    return re.sub(r"\s+", " ", text or "").strip()


def snippet_of(prompt: str) -> str:
    return normalize(prompt)[:LENGTH]


def state_path(session_id: str) -> str:
    safe = re.sub(r"[^A-Za-z0-9_.-]", "_", session_id or "no-session")
    folder = os.path.join(tempfile.gettempdir(), "claude-prompt-echo")
    os.makedirs(folder, exist_ok=True)
    return os.path.join(folder, safe + ".txt")


def expected_line(snippet: str) -> str:
    return f'{LEAD} "{snippet}"'


def echo_ok(message: str, snippet: str) -> bool:
    """True when the message opens with LEAD followed by the snippet.

    Forgiving on what does not matter: case of the lead sentence, leading markdown (`**`, `>`, `#`), the kind of
    quote marks, and whitespace. Strict on what does: the lead sentence comes first and the characters are the
    prompt's own.
    """
    text = normalize(message).lstrip("*_>#` ")
    if not text.lower().startswith(LEAD):
        return False
    rest = text[len(LEAD):].lstrip(" :")
    rest = rest.lstrip("\"'`“‘ ")
    return rest.startswith(snippet)


def inject(payload: dict) -> int:
    snippet = snippet_of(payload.get("prompt", ""))
    if not snippet:
        return 0
    with open(state_path(payload.get("session_id", "")), "w", encoding="utf-8") as f:
        f.write(snippet)
    note = (
        "Prompt echo (factory rule). Start your final message for this turn with this exact line:\n"
        f"{expected_line(snippet)}\n"
        "Before you send that final message, reread the full prompt above and compare it with your draft: does the "
        "draft answer what was asked, all of it and nothing beyond it? If it has drifted, fix the draft first."
    )
    print(json.dumps({"hookSpecificOutput": {"hookEventName": "UserPromptSubmit", "additionalContext": note}}))
    return 0


def check(payload: dict) -> int:
    path = state_path(payload.get("session_id", ""))
    if not os.path.exists(path):
        return 0
    with open(path, encoding="utf-8") as f:
        snippet = f.read()
    if not snippet:
        return 0

    message = payload.get("last_assistant_message")
    if message is None:
        # Older Claude Code without last_assistant_message: nothing reliable to check, so allow.
        return 0
    if echo_ok(message, snippet):
        return 0

    if payload.get("stop_hook_active"):
        # Already sent back once this turn. Let it through rather than loop.
        print("prompt-echo: final message still lacks the prompt echo; allowing it.", file=sys.stderr)
        return 0

    reason = (
        "Your final message must start with the prompt echo. Rewrite your final message so its first line is "
        f"exactly:\n{expected_line(snippet)}\n"
        "Then reread the prompt against your answer and fix any drift before sending."
    )
    print(json.dumps({"decision": "block", "reason": reason}))
    return 0


def main() -> int:
    if os.environ.get("PROMPT_ECHO", "").lower() == "off":
        return 0
    mode = sys.argv[1] if len(sys.argv) > 1 else ""
    try:
        payload = json.load(sys.stdin)
    except Exception:
        print("prompt-echo: could not read the hook payload; allowing.", file=sys.stderr)
        return 0
    try:
        if mode == "inject":
            return inject(payload)
        if mode == "check":
            return check(payload)
    except Exception as e:  # fail open, never wedge a session
        print(f"prompt-echo: {e}; allowing.", file=sys.stderr)
        return 0
    print("prompt-echo: usage: prompt-echo.py inject|check", file=sys.stderr)
    return 0


if __name__ == "__main__":
    sys.exit(main())
