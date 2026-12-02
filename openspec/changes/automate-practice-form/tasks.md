# Tasks

## 1. PF-01: Complete registration

- [x] 1.1 Add a synthetic student fixture and a small picture. Cross-check the fixture against the PF-01 field list, including a ten-digit mobile number and a city belonging to the chosen state.
- [x] 1.2 Write PF-01 using named page methods. Keep confirmation-row assertions in the form page object, selectors in the elements module, and reusable controls in the date picker and combobox helpers. Run the happy-path spec and check that the displayed values match the fixture, including the date and uploaded filename.
- [x] 1.3 Replace the README's scaffold-only note with the PF-01 command above and the JUnit output location. Check that the documented command produces a result under `reports/junit/`.

## 2. PF-02: Missing mobile

- [x] 2.1 Add a second spec that opens a fresh form, reuses the same fixture with only Mobile omitted, and clicks Submit. Verify a red border and warning icon on Mobile after submission, that the form is still visible, and that no success confirmation appears.
- [x] 2.2 Document and run `npm test -- --spec "cypress/e2e/unhappy-path.cy.js"` without first running PF-01. Check that its JUnit result contains one executed case named PF-02.

## 3. Integrated verification

- [x] 3.1 Verify both original assignment cases (PF-01 and PF-02) against the public Practice Form and their JUnit results.

## 4. PF-00: Initial form display (only extra)

- [x] 4.1 Run the happy-path spec and confirm the complete suite reports PF-00, PF-01 and PF-02 without skips.
