import { selectOption } from "../components/combobox";
import { selectDate } from "../components/date-picker";
import { formElements as form } from "../elements/practice-form.elements";
import { comboboxElements } from "../elements/widget.elements";

export const practiceFormPage = {
  open() {
    return cy.visit("/automation-practice-form");
  },

  verifyInitialForm() {
    cy.contains(form.heading, "Student Registration Form").should("be.visible");
    cy.get(form.root)
      .should("be.visible")
      .within(() => {
        for (const field of [
          form.firstName,
          form.lastName,
          form.email,
          form.mobile,
          form.birthDate,
          form.subjectInput,
          form.picture,
          form.address,
        ]) {
          cy.get(field).should("be.visible");
        }
        for (const gender of ["Male", "Female", "Other"]) {
          cy.contains(form.genderLabel, new RegExp(`^${gender}$`)).should("be.visible");
        }
        for (const hobby of ["Sports", "Reading", "Music"]) {
          cy.contains(form.hobbyLabel, hobby).should("be.visible");
        }
        cy.get(form.state).should("be.visible").find(comboboxElements.input).should("be.enabled");
        cy.get(form.city).should("be.visible").find(comboboxElements.input).should("be.disabled");
        cy.get(form.submit).should("be.visible").and("be.enabled").and("have.text", "Submit");
      });
    return cy.get(form.confirmation).should("not.exist");
  },

  fill(student) {
    cy.get(form.firstName).type(student.firstName);
    cy.get(form.lastName).type(student.lastName);
    cy.get(form.email).type(student.email);
    cy.contains(form.genderLabel, student.gender).click();
    if (student.mobile) {
      cy.get(form.mobile).type(student.mobile);
    }
    selectDate(form.birthDate, student.birthDate);

    for (const subject of student.subjects) {
      cy.get(form.subjectInput).type(subject);
      cy.get(form.subjects).contains(comboboxElements.option, subject).click();
    }
    for (const hobby of student.hobbies) {
      cy.contains(form.hobbyLabel, hobby).click();
    }

    cy.get(form.picture).selectFile(`cypress/fixtures/${student.picture}`);
    cy.get(form.address).type(student.address);
    selectOption(form.state, student.state);
    return selectOption(form.city, student.city);
  },

  submit() {
    return cy.get(form.submit).click();
  },

  verifyConfirmationDetails(student) {
    const { day, month, year } = student.birthDate;
    const expectedRows = {
      "Student Name": `${student.firstName} ${student.lastName}`,
      "Student Email": student.email,
      Gender: student.gender,
      Mobile: student.mobile,
      "Date of Birth": `${day} ${month},${year}`,
      Subjects: student.subjects.join(", "),
      Hobbies: student.hobbies.join(", "),
      Picture: student.picture,
      Address: student.address,
      "State and City": `${student.state} ${student.city}`,
    };

    return cy
      .get(form.confirmation)
      .should("be.visible")
      .within(() => {
        for (const [label, expected] of Object.entries(expectedRows)) {
          cy.contains(form.summaryLabel, new RegExp(`^${label}$`))
            .next(form.summaryValue)
            .should("have.text", expected);
        }
      });
  },

  submitAndVerifyMobileIsRequired() {
    const redErrorIcon = /<svg\b[^>]*\bstroke=['"]#dc3545['"]/i;
    const errorBorderColors = ["rgb(220, 53, 69)", "rgb(234, 134, 143)"];
    cy.get(form.mobile)
      .should("be.visible")
      .and("have.value", "")
      .then(($mobile) => {
        const neutralBorder = $mobile.css("border-top-color");
        expect(
          decodeURIComponent($mobile.css("background-image")),
          "no red warning before Submit",
        ).not.to.match(redErrorIcon);
        this.submit();
        cy.get(form.mobile)
          .should("be.visible")
          .should(($field) => {
            const border = $field.css("border-top-color");
            expect(border, "Mobile border changed after Submit").not.to.equal(neutralBorder);
            expect(border, "Mobile has a red error border").to.be.oneOf(errorBorderColors);
            expect(decodeURIComponent($field.css("background-image")), "red warning icon on Mobile").to.match(
              redErrorIcon,
            );
          });
      });

    return cy
      .get(form.root)
      .find(form.invalidControls)
      .should(($invalid) => {
        expect($invalid, "invalid form controls").to.have.length(1);
        expect($invalid[0].matches(form.mobile), "Mobile is the invalid field").to.equal(true);
        expect($invalid[0].validity.valueMissing, "required mobile is empty").to.equal(true);
      });
  },

  verifyRegistrationNotConfirmed() {
    cy.get(form.root).should("be.visible");
    return cy.get(form.confirmation).should("not.exist");
  },
};
