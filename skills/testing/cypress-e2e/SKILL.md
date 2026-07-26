---
name: cypress-e2e
description: Write Cypress end-to-end tests with custom commands and network intercepts. Use when the user wants E2E tests in a Cypress project.
---

# Cypress E2E Testing

1. `cy` commands auto-retry until they pass or time out — never wrap them in
   manual waits or `cy.wait(ms)`; wait on a condition (`cy.intercept` alias,
   an assertion) instead.
2. Use `cy.intercept()` to stub or observe network calls so tests don't
   depend on a real, possibly-flaky backend in CI.
3. Put repeated flows (login, seeding) behind `Cypress.Commands.add()` in
   `support/commands.ts` — don't copy-paste the same steps into every spec.
4. Chain assertions on `cy.get().should()` rather than a separate `get` +
   external `expect` — keeps the retry-ability Cypress relies on.
5. Reach for component testing for isolated UI logic; save full E2E runs for
   flows that genuinely cross pages/routes.
