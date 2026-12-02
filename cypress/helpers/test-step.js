export function testStep(label) {
  const [caseId] = Cypress.currentTest.title.split(" - ");
  const message = `[STEP] ${caseId}: ${label}`;

  return cy.log(message).then(() => {
    console.info(message);
    return cy.task("logStep", message, { log: false });
  });
}
