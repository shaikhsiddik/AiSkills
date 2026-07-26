---
name: code-coverage-analysis
description: Track and enforce test coverage with Istanbul/nyc. Use when the user wants coverage reporting set up, reviewed, or enforced in CI.
---

# Code Coverage Analysis

1. Coverage tells you what's untested, not what's correct — 100% coverage
   with weak assertions is still a weak suite. Don't treat the number as a
   quality proxy on its own.
2. Set thresholds per metric (statements/branches/functions/lines) from your
   actual current baseline, then fail CI below them — an arbitrary "100%"
   target invites tests written to hit the number, not to verify behavior.
3. Watch branch coverage specifically for anything with conditionals — line
   coverage can look complete while an entire `else` path is never exercised.
4. Exclude generated/vendored code from the report explicitly, rather than
   writing throwaway tests just to game the threshold past it.
