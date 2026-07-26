---
name: qa
description: Manually test a running app or a specific feature like a QA engineer — click through it, find bugs, fix and verify. Use when the user gives a URL/app to test, asks for QA, or says "/qa".
---

# QA

Test the thing the way a user actually would, not just the happy path you
expect to pass.

1. **Identify the flow(s) in scope.** If the user gave a URL or feature, test
   that. If not, ask which flow — don't guess and test the wrong thing.
2. **Drive it for real.** Use the browser/simulator tools available in this
   environment to click, type, and navigate — don't just read the source and
   assume it works.
3. **Cover the golden path first, then the edges that matter**: empty states,
   invalid input, back-button/refresh mid-flow, slow network if observable.
   Skip edge cases that can't occur given the actual code.
4. **When you find a bug: fix it, then re-run the exact steps that broke** to
   confirm the fix, don't assume. If it's a real bug in shared logic, leave a
   one-line regression check (assert-based demo or a small test) so it can't
   silently come back.
5. **Report what you tested, not just what broke** — a flow you didn't touch
   is not "verified."

Output: bugs found (repro steps → symptom → fix → confirmed fixed), plus a
one-line note of what was tested and passed clean.
