---
name: pytest-patterns
description: Write Python tests with pytest fixtures, parametrize, and markers. Use when the user wants tests in a Python project using pytest.
---

# Pytest Patterns

1. Use `yield`-fixtures for setup/teardown instead of `unittest`-style
   `setUp`/`tearDown` classes — cleanup runs even if the test fails.
2. `@pytest.mark.parametrize` to cover input variations in one test body,
   instead of near-duplicate test functions that only differ by input.
3. Put fixtures shared across files in `conftest.py`, scoped correctly
   (`function`/`module`/`session`) — session-scoped only for state that's
   genuinely expensive and safe to share (e.g. a DB connection), never for
   anything a test might mutate.
4. Use marks (`skip`, `xfail`, custom marks) to express intent about a test's
   status, not a comment next to a commented-out test.
5. Plain `assert expr` — pytest rewrites it with a readable diff on failure,
   so there's no need for a separate assertion library.
