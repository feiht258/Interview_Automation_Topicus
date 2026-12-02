# Project guidelines

## Automation planning

- Start with the assessment and the scope in [README.md](./README.md). Use OpenSpec to map each scenario to its expected result and implementation tasks before writing tests.
- If a requirement is unclear enough to change what passes or fails, use `superpowers:brainstorming` to clarify it with the owner before implementing it.

## Writing Cypress tests

- Use Cypress with plain JavaScript. Write repository content in English. Prefer descriptive names over comments; comment only on a non-obvious constraint.
- Keep selectors in a separate elements module. Prefer stable IDs; if none exists, use a stable test attribute or an accessible label.
- Keep user actions in page objects and expected outcomes in specs. Extract a component or helper only for reusable behavior, such as selecting a date.
- Start each test with a fresh form and deterministic fixture data. For the missing-mobile case, change only the mobile field and assert both that it is invalid and that no confirmation appears.
- Wait for observable UI state with Cypress assertions, not fixed delays.

## Running and reviewing tests

- On a fresh checkout, run `npm ci`. Run the changed spec with `npm test -- --spec "cypress/e2e/<name>.cy.js"`, then run the full suite with `npm test`.
- Check the JUnit XML in `reports/junit/`. Keep the first failure and its logs; report retry results separately. A skipped or unrun test is not a pass.
- Work on `develop`. When review is requested, leave changes unstaged. Commit or push only when authorized.
