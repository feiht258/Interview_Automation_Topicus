# Topicus Automation Testing Assessment

End-to-end tests for the [DemoQA Practice Form](https://demoqa.com/automation-practice-form).

**Stack:** JavaScript (Node.js 24), Cypress 16 with Mocha and `@cypress/grep`, Google Chrome, GitHub Actions and JUnit XML. Tests use the Page Object Model.

## Important: assessment scope

The assessment requests two business scenarios. Both are automated; no additional business scenarios are included.

- [PF-01 – Complete registration](cypress/e2e/happy-path.cy.js): submit all fields and verify the confirmation details.
- [PF-02 – Missing mobile number](cypress/e2e/unhappy-path.cy.js): leave only Mobile blank; verify its warning and that registration is blocked.

The only extra, [PF-00](cypress/e2e/happy-path.cy.js), checks that the form controls are visible and in their expected initial state. It does not submit the form. See the [acceptance criteria](openspec/changes/automate-practice-form/specs/practice-form-registration/spec.md).

## Repository layout

- [`cypress/`](cypress/): executable specs in `e2e/`; page objects, reusable components, selectors and fixtures alongside them.
- [`openspec/`](openspec/plan.md): test plan and acceptance criteria.
- [`scripts/`](scripts/): generates the test summary. [`.github/workflows/`](.github/workflows/cypress.yml): runs CI.
- Repository root: [Cypress configuration](cypress.config.js) and [npm commands](package.json). Generated reports stay in `reports/` (not committed).

My personal agent workflow is configured at user level, outside this repository. [AGENT.md](AGENT.md) adds only the automation rules specific to this project. No agent setup is needed to run the tests.

## Run locally

Install Node.js 24 and [Chrome](https://www.google.com/chrome/). From the repository root, with network access to DemoQA:

```bash
npm ci
npm run cy:verify
```

Run `npm run verify` to check JavaScript with ESLint and Prettier (also required in CI). Use `npm run format` to apply formatting locally.

| Run | Command |
| --- | --- |
| All cases | `npm test` |
| Smoke (PF-00, PF-01) | `npm run test:smoke` |
| Regression (all three) | `npm run test:regression` |
| One spec | `npm test -- --spec "cypress/e2e/unhappy-path.cy.js"` |
| Interactive | `npm run cy:open` |

## Assessment timing

Assessment limit: two hours. Times below are shown to the minute (Vietnam, UTC+7).

| Milestone | Time on 02 Dec 2026 |
| --- | --- |
| First assessment commit | 13:50 |
| Assessment README finalized | 15:41 |
| Post-submission ESLint and Prettier checks verified locally | 15:55 |

Including the tooling follow-up: 15:55 minus 13:50 is **2 h 05 min elapsed**. Excluding 20 minutes total for personal breaks gives **1 h 45 min active work**.

## CI and reports

Pushes and PRs targeting `develop` run regression. Manual runs default to `develop` and `regression`; `smoke` is also available. Locally, open `reports/summary.md` or `reports/junit/`.

[View the verified regression run: **Summary** for case results, **Artifacts** for JUnit XML](https://github.com/vuhyloe189/Interview_Automation_Topicus/actions/runs/46842223174).
