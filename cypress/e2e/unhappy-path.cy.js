import student from "../fixtures/student.json";
import { testStep } from "../helpers/test-step";
import { practiceFormPage } from "../pages/practice-form.page";

describe("Practice Form registration", () => {
  beforeEach(() => practiceFormPage.open());

  it("PF-02 - rejects a registration when only the mobile number is missing", { tags: "@regression" }, () => {
    testStep("Submit without Mobile and check its red warning");
    practiceFormPage.fill({ ...student, mobile: "" });
    practiceFormPage.submitAndVerifyMobileIsRequired();

    testStep("Check that registration was not confirmed");
    practiceFormPage.verifyRegistrationNotConfirmed();
  });
});
