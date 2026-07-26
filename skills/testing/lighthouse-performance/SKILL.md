---
name: lighthouse-performance
description: Audit performance, accessibility, and SEO with Google Lighthouse. Use when the user wants a performance/accessibility audit of a page.
---

# Lighthouse Performance Auditing

1. Run against a production build, not the dev server — unminified,
   unbundled dev code skews every timing metric.
2. Run it 3 times and take the median; a single run is noisy enough to send
   you chasing a regression that isn't real.
3. Treat Core Web Vitals (LCP, CLS, INP) as the primary numbers — the overall
   category score is a secondary summary, not the target itself.
4. Diff against a prior baseline on every PR that touches rendering or
   assets, not just once at launch — regressions creep in one small change
   at a time.
5. Fix the root cause the report names (the specific render-blocking
   resource, the specific layout-shift source) rather than only chasing the
   aggregate score up.
