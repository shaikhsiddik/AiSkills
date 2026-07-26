---
name: react-testing-library
description: Test React components the way a user would, using React Testing Library. Use when the user wants component tests in a React project.
---

# React Testing Library

1. Query by role/label/text (`getByRole`, `getByLabelText`) — mirrors what a
   user actually perceives. Reach for test IDs only when no accessible query
   distinguishes the element.
2. Use `userEvent` over `fireEvent` — it fires the realistic sequence of
   events a browser would (focus, keydown, input, blur), not a single
   synthetic one.
3. Assert on rendered output and behavior, never on internal component state
   or implementation details — that couples the test to refactors that don't
   change user-visible behavior.
4. Await async UI updates with `findBy*`/`waitFor`; don't wrap renders in a
   manual `act()` unless RTL's own async utilities don't already cover it.
5. One render per test — re-rendering the same component instance mid-test
   to check multiple states hides which state produced a given assertion.
