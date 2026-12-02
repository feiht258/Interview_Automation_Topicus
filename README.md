# Topicus Automation Testing Assessment

## Test plan

Automate two independent scenarios on the [DemoQA Practice Form](https://demoqa.com/automation-practice-form) using Cypress and JavaScript.

| Scenario | Action | Expected result |
| --- | --- | --- |
| Complete registration | Fill in every field with valid test data and submit. | The form shows a confirmation with the submitted details. |
| Missing mobile number | Use the same valid data but leave only the mobile number blank, then submit. | The form marks the mobile field as invalid and does not show a success confirmation. |

Keep the form actions in a page object and the selectors in a separate module. Prefer stable IDs and extract helpers for reusable controls where useful. Include reproducible test data, a sample upload file, a JUnit XML report, and verified run instructions with the finished solution.

## Local setup

Use Node.js 24 LTS and npm. From the repository root:

```bash
npm ci
npm run cy:verify
npm run cy:open
```

Put JavaScript specs in `cypress/e2e/` with the suffix `.cy.js`. Once specs exist, run `npm test` for a headless run. JUnit XML results are written to `reports/junit/`. The initial scaffold does not include the assessment scenarios yet.

## Two-hour implementation window

| Milestone | How to determine it |
| --- | --- |
| Start | The Git committer timestamp of the first commit, named `start: YYYY-MM-DD HH:mm:ss +07:00`. This commit contains only this README and its plan. |
| Deadline | Exactly two hours after the start. |
| Actual finish | The Git committer timestamp of the last commit included in the submitted solution, including any final fixes or documentation changes. |
| Elapsed time | Actual finish minus start. Pushing the same commits later does not change this duration. |

Times are reported in Vietnam time (UTC+07:00). To verify them, check out the submitted revision and run:

```bash
git log --first-parent --reverse --format="%cI  %h  %s"
```

The first entry gives the start. Once the solution is complete, the last entry gives the actual finish.
