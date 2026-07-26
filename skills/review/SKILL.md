---
name: review
description: Review the current diff or a specified branch/PR for real bugs before it ships. Use when the user asks to review code, check a diff, or says "review this" / "/review".
---

# Review

Find bugs that pass a glance but break in production. This is not a style
pass — skip formatting, naming, and taste opinions unless they cause a bug.

1. **Scope to the diff.** `git diff` (or the specified branch/PR) against its
   base. Don't review unrelated pre-existing code unless the diff calls it.
2. **For each changed function, trace real inputs.** Null/empty/huge/concurrent
   — whichever actually applies to this code's callers. Every finding must
   name a concrete input or sequence that breaks, not a hypothetical.
3. **Check every caller of a changed shared function**, not just the path the
   diff's own tests exercise — a fix that only patches the caller in the diff
   and leaves siblings broken is still a bug.
4. **Auto-fix what's unambiguous** (off-by-one, missing null check, wrong
   operator). **Flag what's a judgment call** (race condition, breaking change,
   security-relevant logic) instead of silently changing behavior.
5. **No noise.** If nothing real is wrong, say so in one line. A review with
   zero findings is a valid, good outcome — don't invent nits to justify the pass.

Output: ranked list (most severe first) of `file:line — what breaks — concrete
failure case`. Nothing else.
