import { Timeout } from '../utils/constants';

export abstract class BasePage {
  protected abstract readonly pagePath: string;

  public navigate(): void {
    cy.visit(this.pagePath);
    this.waitForPageLoad();
  }

  public getCurrentUrl(): Cypress.Chainable<string> {
    return cy.url();
  }

  public assertOnPath(path: string): void {
    cy.url().should('include', path);
  }

  protected getElement(selector: string): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.get(selector, { timeout: Timeout.Default });
  }

  protected getByTestId(testId: string): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.getByTestId(testId);
  }

  protected waitForElement(
    selector: string,
    timeout: Timeout = Timeout.Default,
  ): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.get(selector, { timeout }).should('be.visible');
  }

  protected typeInto(selector: string, value: string): void {
    this.getElement(selector).should('be.visible').clear().type(value);
  }

  protected clickElement(selector: string): void {
    this.getElement(selector).should('be.visible').click();
  }

  protected getElementText(selector: string): Cypress.Chainable<string> {
    return this.getElement(selector)
      .should('be.visible')
      .invoke('text')
      .then((text) => text.trim());
  }

  private waitForPageLoad(): void {
    cy.document({ timeout: Timeout.PageLoad }).its('readyState').should('eq', 'complete');
  }
}
