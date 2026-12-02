import student from "../fixtures/student.json";
import { testStep } from "../helpers/test-step";
import { practiceFormPage } from "../pages/practice-form.page";

describe("Practice Form registration", () => {
  // precondition
  beforeEach(() => practiceFormPage.open());

  it(
    "PF-00 - displays the registration controls on page load (extra)",
    { tags: ["@smoke", "@regression"] },
    () => {
      testStep("Check the form controls before entering any data");
      practiceFormPage.verifyInitialForm();
    },
  );

  it(
    "PF-01 - confirms a complete registration with the submitted details",
    { tags: ["@smoke", "@regression"] },
    () => {
      testStep("Fill and submit a complete registration");
      practiceFormPage.fill(student);
      practiceFormPage.submit();

      testStep("Check the confirmed student details");
      practiceFormPage.verifyConfirmationDetails(student);
    },
  );
});
