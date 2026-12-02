# Design

## Context

The Cypress/Mocha suite visits DemoQA and writes JUnit XML to `reports/junit/`. The two required registration cases differ by one input. The single supplemental smoke check verifies the initial form without using a fixture or submitting it.

## Goals / Non-Goals

Each case must run on its own. Specs name the expected outcomes by calling page methods; the page object implements the DOM queries and assertions. The test suite must run with npm and Cypress alone; planning tools and agents stay at user level. Home-page navigation and standalone widget coverage are out of scope.

## Decisions

- **Mocha preconditions and milestones.** Both suites open a fresh form in `beforeEach`. Call `testStep(label)` only before a meaningful group of page actions or checks. It writes a description to the runner, browser console and terminal; it does not execute the actions or imply a pass.

- **One spec per outcome.** `cypress/e2e/happy-path.cy.js` covers the initial form and successful registration; `cypress/e2e/unhappy-path.cy.js` covers rejected registration. Individual `it` titles identify the specific case. Each file runs independently with `--spec`.
- **One fixture, one difference.** Use a fixed synthetic student and a small local picture in `cypress/fixtures/`. PF-02 derives a fresh copy with a blank mobile number; no test depends on PF-01 running first.
- **Page actions, scoped controls.** Keep selectors in an elements module and form actions in `PracticeFormPage`. Extract `selectDate(input, date)` for the calendar and `selectOption(root, label)` for the State and City comboboxes. The page selects State first and waits for City to become enabled. Use stable IDs such as `#dateOfBirthInput`, `#state` and `#city`; avoid generated React IDs. Plain text fields need no component.
- **Assert what the student sees.** PF-01 compares the confirmation values by row label, not row position. PF-02 clicks Submit and verifies a red error border and warning icon on the empty mobile field after submission as well as no confirmation. An empty input can already match `:invalid` on page load; that alone is not evidence of an error after submission. Do not require exact, browser-specific validation text.

## Risks / Trade-offs

- Adjacent months can show the same day number in the calendar. Select the intended month and year and identify the full date rather than clicking the first matching number.
- A public demo can be unavailable. Use retryable UI assertions for state changes, keep the original failure output, and distinguish an unreachable site from a failed business assertion. Neither counts as a pass.
