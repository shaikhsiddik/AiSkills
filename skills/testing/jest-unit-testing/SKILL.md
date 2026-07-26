---
name: jest-unit-testing
description: Write Jest unit tests with mocking, spies, and snapshots. Use when the user wants unit tests in a Jest project.
---

# Jest Unit Testing

1. One behavior per `it`/`test`: arrange, act, assert. A test with three
   unrelated assertions hides which one actually broke.
2. Mock only across a real boundary (network, filesystem, time, a paid API)
   — not internal collaborators in the same module. Over-mocked tests pass
   while the real integration is broken.
3. `jest.spyOn()`/`jest.fn()` for the boundary; restore mocks after each test
   (`restoreMocks: true` in config beats manual `afterEach` cleanup scattered
   across files).
4. Snapshot tests only for genuinely stable, serializable output. Review every
   snapshot diff before accepting — `-u` without reading the diff turns the
   test into a rubber stamp.
5. Always `return`/`await` assertions on promises — a dangling unhandled
   promise lets a failing async assertion pass silently.
