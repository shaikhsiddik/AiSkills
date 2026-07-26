---
name: vitest-unit-testing
description: Write Vitest unit tests (Jest-compatible API, Vite-native, ESM). Use when the user wants unit tests in a Vitest project.
---

# Vitest Unit Testing

1. Same hygiene as Jest: one behavior per test, mock only across real
   boundaries, restore mocks between tests (`restoreMocks: true`).
2. Use `vi.fn()`/`vi.spyOn()` for collaborators; `vi.useFakeTimers()` for
   time-dependent code instead of real `sleep`/`setTimeout` waits in tests.
3. Only use in-source testing (`import.meta.vitest`) if the project already
   does — don't introduce a new testing style for a single test.
4. Iterate locally with `vitest --watch` / `vitest --ui`; run once
   (`vitest run`) in CI so a hung watch process can't stall a pipeline.
