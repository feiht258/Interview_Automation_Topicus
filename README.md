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

Local: open the latest XML files in `reports/junit/` and find the case by its PF ID.

[GitHub Actions](.github/workflows/cypress.yml): PRs targeting `develop` or `master` run smoke; pushes to either run regression. For a manual run, choose the suite under **Actions → Cypress E2E → Run workflow**. Download JUnit XML and any failure screenshots from the run’s **Artifacts**.

Assessment window: two hours from the first `start:` commit; the last submitted commit marks the finish (Git committer timestamps, UTC+07:00).
