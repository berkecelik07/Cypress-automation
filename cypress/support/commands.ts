/// <reference path="./index.d.ts" />

import { LoginPage } from '../pages/LoginPage';
import type { UserCredentials } from '../utils/types';

Cypress.Commands.add('getByTestId', (testId: string) => {
  return cy.get(`[data-testid="${testId}"]`);
});

Cypress.Commands.add('resetState', () => {
  cy.clearCookies();
  cy.clearLocalStorage();
  cy.window().then((win) => {
    win.sessionStorage.clear();
  });
});

Cypress.Commands.add('login', (credentials: UserCredentials) => {
  const loginPage = new LoginPage();
  loginPage.navigate();
  loginPage.fillLoginForm(credentials);
  loginPage.submitForm();
});
