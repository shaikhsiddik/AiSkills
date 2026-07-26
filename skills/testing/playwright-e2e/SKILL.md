---
name: playwright-e2e
description: Write or maintain Playwright end-to-end tests. Use when the user wants browser E2E tests in a Playwright project, or asks to test a user flow with Playwright.
---

# Playwright E2E Testing

1. Model pages as Page Object classes: locators + actions only, no assertions
   inside the page object — assertions belong in the test.
2. Prefer role/text-based locators (`getByRole`, `getByLabel`, `getByText`)
   over CSS/XPath selectors — they survive markup changes.
3. One behavior per test. Share setup (authenticated page, seeded data) via
   fixtures, not copy-pasted `beforeEach` blocks.
4. Never `sleep()`/arbitrary timeouts. Playwright's locators and
   `expect(locator).toBeVisible()` auto-retry — wait on the condition, not the clock.
5. Use `test.step()` to name phases so traces and reports are readable.
6. Run with `--trace on-first-retry` so CI failures are debuggable without
   local reproduction. Keep tests independent — no shared mutable state or
   run-order dependence, since Playwright parallelizes across files by default.
