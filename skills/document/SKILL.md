---
name: document
description: Update project docs (README, etc.) to match what was just shipped, or write missing docs for existing code. Use when the user asks to update docs, write a README/guide, or after a feature ships and docs may be stale.
---

# Document

Docs are only useful if they match the code. Write for the reader who hasn't
seen this conversation.

1. **Diff-driven, not memory-driven.** Read the actual diff (or the actual
   code, if writing docs from scratch) — don't describe what you intended to
   build, describe what's actually there.
2. **Find what's now stale.** Grep existing docs for symbols, flags, or
   behavior that changed. A doc that's silently wrong is worse than no doc.
3. **Match the doc to its purpose**: README = what it is + how to run it.
   Reference doc = accurate parameters/behavior. Don't pad a quick fix's
   changelog entry into a tutorial nobody asked for.
4. **No unrequested new doc files.** Update what exists; only create a new
   doc file if none covers this topic and the user's request implies one
   should exist.
5. **Cut anything you can't verify against the code** rather than leaving a
   plausible-sounding guess in.

Output: the docs updated in place, plus a one-line note of what was stale and
what you changed.
