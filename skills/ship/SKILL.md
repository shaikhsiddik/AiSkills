---
name: ship
description: Get the current branch's changes committed, tested, and into a PR. Use when the user says the work is done and wants it shipped, committed, or opened as a PR, or says "/ship".
---

# Ship

Get working code out the door without skipping the checks that catch
regressions before a reviewer does.

1. **Sync with the base branch first** (fetch + rebase/merge) so the PR diff
   is clean and doesn't fight with concurrent changes.
2. **Run the existing test suite.** If none exists for the touched code and
   the change is non-trivial, add the smallest test that fails if the logic
   breaks — don't ship untested non-trivial logic, and don't build a full
   test framework for a one-line change.
3. **Run lint/typecheck if the project has them.** Fix what they catch; don't
   suppress warnings to get a clean run.
4. **Diff review**: read your own diff end to end once before committing —
   catches leftover debug code, commented-out blocks, and drive-by edits
   outside the stated scope.
5. **Commit** with a message describing why, not what (the diff already shows
   what). **Open the PR** with a summary and a short test plan.

Never force-push, skip hooks, or push directly to a protected branch without
the user explicitly asking. Confirm before pushing if this is the first push
of the session.

Output: what changed, test results, and the PR link.
