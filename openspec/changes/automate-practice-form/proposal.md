# Proposal

## Why

The assessment asks whether a completed DemoQA Practice Form can be submitted and whether omitting only the mobile number produces an error.

## What Changes

- Cover the two required submission flows using the same student fixture. Add one supplemental page-load check without entering or submitting data.
- Verify the confirmation and its submitted values in the happy path. In the negative case, verify mobile-specific validation after submission and the absence of a success confirmation.
- Document how to run each spec and the full suite, and how to locate the JUnit results.

## Capabilities

### New Capabilities

- `practice-form-registration`: acceptance coverage for submitting a complete registration and rejecting one without a mobile number.

### Modified Capabilities

None.

## Impact

The change covers test code, fixtures, run instructions and CI. It uses the Cypress JUnit reporter and `@cypress/grep` for smoke and regression selection. It does not change DemoQA or add coverage of the home page or standalone widget demos.
