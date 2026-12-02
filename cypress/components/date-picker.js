import { calendarElements as calendar } from "../elements/widget.elements";

export function selectDate(input, { day, month, year }) {
  cy.get(input).click();
  cy.get(calendar.root).find(calendar.year).select(String(year));
  cy.get(calendar.root).find(calendar.month).select(month);
  return cy
    .get(calendar.root)
    .contains(calendar.dayInMonth, new RegExp(`^${day}$`))
    .click();
}
