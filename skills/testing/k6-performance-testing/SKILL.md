---
name: k6-performance-testing
description: Load-test an API or service with k6 — thresholds, scenarios, custom metrics. Use when the user wants a performance/load test written or reviewed.
---

# k6 Performance Testing

1. Define `thresholds` (p95 latency, error rate) in the script's `options` —
   a run that violates them should fail CI, not just print a warning nobody reads.
2. Model realistic traffic with `scenarios` (`ramping-vus`,
   `constant-arrival-rate`) instead of one flat VU count — a flat count tests
   an arrival pattern that doesn't match production.
3. Add custom metrics (`Trend`, `Counter`) for the specific thing you care
   about (e.g. time-to-first-byte on one critical endpoint), not just k6's
   built-in aggregate.
4. Separate test types by purpose: smoke (1 VU, sanity check), load (realistic
   shape), stress (find the breaking point) — running all three the same way
   answers none of the questions properly.
