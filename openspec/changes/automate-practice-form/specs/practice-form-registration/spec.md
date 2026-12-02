# Practice Form registration

## Purpose

These acceptance checks distinguish a successful student registration from one rejected specifically because the mobile number is missing.

## ADDED Requirements

### Requirement: Confirm a completed registration

Submitting a fully completed, valid registration SHALL display a confirmation showing the submitted details.

#### PF-01 - confirms a complete registration with the submitted details

- **Arrange:** Open a fresh form. Enter the Vietnamese first and last names and address, example email, Male gender, ten-digit test mobile number, birth date, subject, all three hobbies (Sports, Reading and Music), picture, state and a city in that state.
- **Act:** Submit the registration.
- **Assert:** The confirmation is visible. Its ten rows match the fixture by label, including the picture filename, the combined state and city, and every accent in the Vietnamese name and address.

### Requirement: Reject a registration without a mobile number

Submitting an otherwise valid registration without a mobile number SHALL identify the mobile field as invalid and SHALL NOT display a success confirmation.

#### PF-02 - rejects a registration when only the mobile number is missing

- **Arrange:** Open a fresh form. Use the same valid fixture as PF-01 but leave Mobile blank.
- **Act:** Submit the registration.
- **Assert:** A red error border and a red warning icon appear on Mobile after submission. It is the only invalid field; the form remains visible and no success confirmation appears.

### Requirement: Display the initial registration form (supplemental)

On a fresh visit, the form SHALL display its registration controls. City SHALL remain disabled until a state is selected.

#### PF-00 - displays the registration controls on page load (extra)

- **Action:** Open the Practice Form without entering data or submitting.
- **Expected:** The registration heading, name fields, email, gender options, mobile, birth date, subjects, hobbies, picture upload, address, state, city and Submit are visible. State and Submit are enabled, City is disabled, and the confirmation is absent.
