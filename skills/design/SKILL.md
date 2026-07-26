---
name: design
description: Audit a UI (live app, page, or component) for visual and interaction quality, then fix what's wrong. Use when the user asks to review design/UI, polish the look, or says something "looks off" / "/design".
---

# Design

Look at the thing the way a designer would, not a developer checking it
renders. Fix what's actually wrong — don't restyle things that already work.

1. **Look at the real thing.** Open it in a browser/simulator and look —
   don't infer quality from the markup or CSS alone. Check at least one
   narrow viewport if it's responsive.
2. **Check for AI slop patterns**: generic purple gradients, decorative emoji
   as icons, fake/overused box-shadows, centered-everything layouts, filler
   copy ("Lorem ipsum", "Welcome to our amazing app"), inconsistent spacing
   scale (7px here, 12px there instead of a scale).
3. **Check hierarchy and consistency**: does the most important thing on the
   page look the most important? Do the same components look the same
   everywhere they appear? Is spacing/alignment consistent, not just
   individually plausible?
4. **Check the basics that are easy to skip**: color contrast, focus states,
   tap targets on mobile, loading/empty/error states — not just the happy
   path with data.
5. **Fix issues in place, one at a time**, verifying each with a screenshot
   before/after. Don't do a full re-skin when the ask was "fix the spacing."

Output: findings as `what's wrong → why it reads badly → fix applied`,
ranked by how much it hurts the page, not an exhaustive style checklist.
