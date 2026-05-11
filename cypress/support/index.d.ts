import type { UserCredentials } from '../utils/types';

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Cypress {
    interface Chainable {
      /**
       * Performs a UI login using the provided credentials.
       * @example cy.login({ username: 'student', password: 'Password123' })
       */
      login(credentials: UserCredentials): Chainable<void>;

      /**
       * Clears cookies, local storage and session storage.
       */
      resetState(): Chainable<void>;

      /**
       * Selects an element by `data-testid` attribute.
       * @example cy.getByTestId('submit-button')
       */
      getByTestId(testId: string): Chainable<JQuery<HTMLElement>>;
    }
  }
}

export {};
