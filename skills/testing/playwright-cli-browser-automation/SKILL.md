---
name: playwright-cli-browser-automation
description: Drive Playwright from the command line for ad hoc automation or exploration — not a full test suite. Use for one-off QA checks, recording a flow, or debugging a run.
---

# Playwright CLI Browser Automation

1. `npx playwright codegen <url>` records real clicks/typing into working code
   — use it to bootstrap a flow instead of hand-writing locators from scratch.
2. `npx playwright show-trace <trace.zip>` replays a CI failure step-by-step
   (DOM snapshots, network, console) — reach for it before trying to
   reproduce a flaky failure locally.
3. Prefer `page.accessibility.snapshot()` (or the accessibility tree via the
   Inspector) over screenshots for a structured, assertable read of the page.
4. Handle uploads/downloads explicitly: `page.on('download', ...)` and
   `setInputFiles()` — the default flow silently drops files otherwise.
5. Treat this as exploration. Once a flow is proven, promote it into a real
   test (see the `playwright-e2e` skill) rather than leaving ad hoc scripts
   as the only coverage.
