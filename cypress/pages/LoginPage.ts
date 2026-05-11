import { BasePage } from './BasePage';
import { AppRoute } from '../utils/constants';
import type { UserCredentials } from '../utils/types';

enum LoginSelector {
  UsernameInput = '#username',
  PasswordInput = '#password',
  SubmitButton = '#submit',
  ErrorMessage = '#error',
  PageHeading = 'h2.post-title',
}

export class LoginPage extends BasePage {
  protected readonly pagePath: string = AppRoute.Login;

  public fillLoginForm(credentials: UserCredentials): void {
    this.enterUsername(credentials.username);
    this.enterPassword(credentials.password);
  }

  public submitForm(): void {
    this.clickElement(LoginSelector.SubmitButton);
  }

  public loginAs(credentials: UserCredentials): void {
    this.fillLoginForm(credentials);
    this.submitForm();
  }

  public getErrorMessage(): Cypress.Chainable<string> {
    return this.getElementText(LoginSelector.ErrorMessage);
  }

  public assertErrorIsVisible(): void {
    this.getElement(LoginSelector.ErrorMessage).should('be.visible');
  }

  public assertErrorMessageEquals(expected: string): void {
    this.getErrorMessage().should('eq', expected);
  }

  public assertOnLoginPage(): void {
    this.assertOnPath(AppRoute.Login);
    this.getElement(LoginSelector.UsernameInput).should('be.visible');
    this.getElement(LoginSelector.PasswordInput).should('be.visible');
  }

  private enterUsername(username: string): void {
    this.typeInto(LoginSelector.UsernameInput, username);
  }

  private enterPassword(password: string): void {
    this.typeInto(LoginSelector.PasswordInput, password);
  }
}
