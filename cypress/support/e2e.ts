import 'cypress-mochawesome-reporter/register';
import './commands';

beforeEach(() => {
  cy.resetState();
});

Cypress.on('uncaught:exception', (err) => {
  const ignoredMessages: readonly string[] = [
    'ResizeObserver loop limit exceeded',
    'ResizeObserver loop completed with undelivered notifications',
  ];
  return !ignoredMessages.some((message) => err.message.includes(message));
});
