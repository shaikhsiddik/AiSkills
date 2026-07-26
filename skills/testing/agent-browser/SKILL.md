---
name: agent-browser
description: General principles for giving an AI agent programmatic browser control — navigate, capture elements, fill forms, screenshot, generate PDFs, run parallel sessions. Use when building or using an agent-facing browser automation tool.
---

# Agent Browser Automation

These are the underlying principles behind agent-facing browser tools (check
the specific tool's own docs for its exact API — this covers the technique,
not one product's function signatures).

1. Expose a structured read of interactive elements (roles, labels, bounding
   boxes) as the primary interface — an agent reasons over that far more
   reliably than over raw HTML or a screenshot alone.
2. Every action (navigate, click, fill, screenshot, PDF) should return the
   resulting state, not just success/failure — the agent's next decision
   depends on what changed.
3. Isolate parallel sessions completely (separate contexts/profiles) so
   concurrent tasks can't leak cookies, tabs, or navigation into each other.
4. Screenshot and PDF generation are for verification and output, not for
   feeding the next action back in when a structured read is available —
   reserve them for genuinely visual checks or final artifacts.
5. Rate-limit and scope what an agent-driven session can touch (domains,
   actions) — an autonomous browsing loop is the wrong place for unbounded
   trust.
