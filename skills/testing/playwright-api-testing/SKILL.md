---
name: playwright-api-testing
description: Test REST or GraphQL APIs directly with Playwright's APIRequestContext, no browser required. Use when the user wants API-level tests in a Playwright project.
---

# Playwright API Testing

1. Build the auth/headers context once (`request.newContext({ extraHTTPHeaders })`)
   and reuse it across tests instead of re-authenticating per test.
2. Assert on status code and response body shape — a 200 with the wrong
   payload is still a bug a status-only check misses.
3. Combine with UI tests when a flow needs both: seed state via the API
   (fast, reliable), verify the user-facing result via the UI. Don't seed
   through slow UI flows just because the app has one.
4. Keep API tests in their own Playwright project/config so they don't spin
   up a browser they don't need — faster CI, clearer failure signal.
