# Topicus Automation Testing Assessment

Cypress, JavaScript and Mocha test the [DemoQA Practice Form](https://demoqa.com/automation-practice-form) in Chrome using a Page Object Model.

## Read the specs

- [Acceptance criteria](openspec/changes/automate-practice-form/specs/practice-form-registration/spec.md): expected results for each case.
- [Happy-path tests](cypress/e2e/happy-path.cy.js): PF-00 checks the initial form (the only extra); PF-01 verifies a complete registration.
- [Unhappy-path test](cypress/e2e/unhappy-path.cy.js): PF-02 verifies that a missing mobile number blocks registration.

## Run locally

Install Node.js 24 with npm and [Google Chrome](https://www.google.com/chrome/). DemoQA must be reachable. From the repository root:

```bash
npm ci
npm run cy:verify
```

| Run | Command |
| --- | --- |
| All cases | `npm test` |
| Smoke (PF-00, PF-01) | `npm run test:smoke` |
| Regression (all three) | `npm run test:regression` |
| One spec | `npm test -- --spec "cypress/e2e/unhappy-path.cy.js"` |
| Interactive runner | `npm run cy:open` |

## Results and CI

Local: open `reports/summary.md` after a headless run to see each case and its result. JUnit XML is in `reports/junit/`.

[GitHub Actions](.github/workflows/cypress.yml): pushes and PRs targeting `develop` run `@regression`. Under **Actions → Cypress E2E → Run workflow**, the defaults are `develop` and `regression`; choose `smoke` for a quick check. Open the run’s **Summary** for per-case results and **Artifacts** for the report, JUnit XML and any failure screenshots.

Assessment window: two hours from the first `start:` commit; the last submitted commit marks the finish (Git committer timestamps, UTC+07:00).
