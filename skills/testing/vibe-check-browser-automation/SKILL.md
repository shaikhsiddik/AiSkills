---
name: vibe-check-browser-automation
description: Drive a browser from an AI agent's perspective for ad hoc automation — navigate, read, act, verify. Use when automating browser actions programmatically rather than writing a fixed test script.
---

# AI-Native Browser Automation

General technique for agent-driven browser control (the underlying approach
behind tools like Vibe Check's CLI — check that tool's own docs for its exact
command set; this covers the method, not one product's syntax).

1. **Read structure before pixels.** Pull an accessibility-tree / DOM snapshot
   first; fall back to a screenshot only when nothing in the tree identifies
   the target (canvas, complex SVG, purely visual state).
2. **One action, then re-read.** Don't chain blind actions — click, then
   re-check state, then decide the next action. Pages mutate after actions
   (navigation, async loads) and a stale read produces wrong next-steps.
3. **Prefer refs/selectors over coordinates.** A pixel-coordinate click breaks
   the moment the viewport or layout changes; an element reference doesn't.
4. **Make actions idempotent where possible** (check state before clicking a
   toggle) so a retried step after a transient failure doesn't double-fire.
5. **Isolate tabs/sessions** when running multiple tasks concurrently — one
   task's navigation shouldn't clobber another's.
