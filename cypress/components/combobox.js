import { comboboxElements as combobox } from "../elements/widget.elements";

export function selectOption(root, label) {
  cy.get(root).find(combobox.input).should("be.enabled").click();
  const exactLabel = new RegExp(`^${Cypress._.escapeRegExp(label)}$`);
  return cy.get(root).contains(combobox.option, exactLabel).click();
}
