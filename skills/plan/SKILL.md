---
name: plan
description: Turn a feature request or bug report into a short implementation plan before any code is written. Use when the user describes new work ("build X", "add Y") and no plan exists yet, or asks to plan/scope something.
---

# Plan

Before writing code, produce a short plan. The point is to surface wrong
assumptions and hidden scope while they're cheap to fix — not to produce a document.

1. **Restate the ask in one sentence.** If it's ambiguous or the request implies
   more than it states, ask up to 3 sharp questions (use AskUserQuestion if
   available) instead of guessing. Don't ask about things you can find out by
   reading the code.
2. **Read before proposing.** Find the files, functions, and patterns this
   touches. A plan based on guessed structure is worse than no plan.
3. **State the smallest change that solves the actual problem.** Ladder from
   "does this need new code at all" down to "one line" before reaching for a
   new abstraction, file, or dependency.
4. **List what you will NOT do.** Explicit non-goals prevent scope creep during
   implementation.
5. **Flag risk, not process.** Only call out edge cases, migrations, or
   breaking changes that are actually plausible for this change — skip
   generic checklists.

Output: a short plan (bullets, not prose) — approach, files touched, non-goals,
open risks. Stop and wait for approval before implementing if the change is
non-trivial (new files, schema/API changes, or anything hard to reverse).
For a small, obviously-scoped fix, it's fine to state the one-line plan and
proceed.
