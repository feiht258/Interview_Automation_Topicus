# Practice Form automation plan

The assessment requires two registration cases (PF-01 and PF-02). PF-00 is the only extra: it checks the initial form without submitting data. Smoke runs PF-00 and PF-01; regression runs all three. All cases start with a fresh form and report to JUnit.

| Mocha case | Action | Expected result |
| --- | --- | --- |
| [PF-01](../cypress/e2e/happy-path.cy.js) | Enter every field and submit. | The confirmation shows all ten rows, including the Vietnamese name and address with their accents intact. |
| [PF-02](../cypress/e2e/unhappy-path.cy.js) | Leave only Mobile blank and submit. | A red border and warning icon appear on Mobile, the form remains visible and no confirmation appears. |
| [PF-00 (extra)](../cypress/e2e/happy-path.cy.js) | Open the form without entering data. | The heading, fields, choices and Submit button are visible. State is enabled, City is disabled and there is no confirmation. |

[Acceptance criteria](changes/automate-practice-form/specs/practice-form-registration/spec.md) · [Design decisions](changes/automate-practice-form/design.md) · [Implementation checklist](changes/automate-practice-form/tasks.md) · [Original scope](changes/automate-practice-form/proposal.md)
