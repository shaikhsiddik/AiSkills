---
name: msw-api-mocking
description: Mock APIs with Mock Service Worker in browser and Node test environments. Use when the user wants API mocking set up for tests or local dev.
---

# MSW API Mocking

1. Define handlers per endpoint once and share them between dev-time mocking
   and tests — don't maintain separate fixture data for each.
2. Override a handler per test (`server.use(...)`) for error/edge-case
   scenarios, and reset after (`server.resetHandlers()` in `afterEach`) so an
   override never leaks into the next test.
3. Mock at the network layer (intercepting the actual request), not by
   mocking the `fetch`/`axios` client directly — keeps the exact same code
   path exercised in test as in production.
4. Set `onUnhandledRequest: 'error'` in tests so a request with no matching
   mock fails loudly instead of silently hitting the real network.
