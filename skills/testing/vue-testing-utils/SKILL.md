---
name: vue-testing-utils
description: Test Vue components with the official Vue Testing Utils. Use when the user wants component tests in a Vue project.
---

# Vue Testing Utils

1. `mount` for real lifecycle/integration behavior; use `shallowMount` only
   when child components are irrelevant noise for what this test checks.
2. Query by role/text/label consistently, over relying on internal class
   names — the same philosophy as Testing Library, mirroring what a user
   perceives rather than implementation structure.
3. Trigger real events (`wrapper.trigger('click')`) and `await nextTick()`
   (or await the triggering promise) before asserting on reactive updates —
   asserting synchronously often reads stale state.
4. Stub only genuinely external dependencies (router, store, API calls), not
   sibling components that are part of what the test is actually verifying.
