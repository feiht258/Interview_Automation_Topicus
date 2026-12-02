# Basic automation rules

- Plan in [OpenSpec](openspec/plan.md). Use `superpowers:brainstorming` if the expected result is unclear.
- Use Cypress, JavaScript and Mocha. Write in English; preserve Vietnamese fixture data.
- Specs select data and call page methods. Pages own actions and assertions; components handle reusable controls. Keep selectors in `cypress/elements/`; prefer stable IDs.
- Open the form in `beforeEach`. Use deterministic fixtures and retryable assertions, not fixed waits. Use standalone `testStep(label)` calls only to log milestones.
- Tag every case `@regression`; tag only PF-00 and PF-01 `@smoke`.
- After coding, run the changed spec, then run `npm test` yourself. Done requires three consecutive full-suite passes with no skips. Retries are not separate runs. Verify JUnit, preserve first failures and report retries. See [README](README.md).
- Work on `develop`. Leave changes unstaged for review. Commit or push only when authorized.
