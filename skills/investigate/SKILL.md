---
name: investigate
description: Root-cause a bug before touching code — no fix without a reproduced cause. Use when the user reports something broken/wrong and the cause isn't already obvious, or asks to debug/investigate.
---

# Investigate

Iron law: **no fix without a confirmed root cause.** A report names a
symptom, not a cause — find the cause before editing anything.

1. **Reproduce it first.** If you can't reproduce it, say so and ask for
   exact repro steps, logs, or input — don't guess-fix a bug you haven't seen.
2. **Trace the actual data flow**, from the point the user observed the
   symptom backward to where it originates. Read the real code path, don't
   pattern-match from the bug's description to a plausible-sounding cause.
3. **Form one hypothesis at a time, test it, then move on.** Don't shotgun
   multiple speculative fixes at once — you won't know which one (if any)
   actually mattered.
4. **Stop after 3 failed hypotheses and report back** with what you ruled out
   and what you'd check next, rather than continuing to guess indefinitely.
5. **Once the cause is confirmed**, fix it at the source (the shared function
   all callers route through), not by patching the symptom at the call site
   that happened to be reported.

Output: root cause (with the evidence that confirms it), the fix, and how you
verified the original repro no longer happens.
