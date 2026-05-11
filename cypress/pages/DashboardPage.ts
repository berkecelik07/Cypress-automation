import { BasePage } from './BasePage';
import { AppRoute, LoginSuccessText } from '../utils/constants';

enum DashboardSelector {
  Heading = 'h1.post-title',
  LogoutButton = 'a.wp-block-button__link',
  SuccessMessage = 'div.post-content',
}

export class DashboardPage extends BasePage {
  protected readonly pagePath: string = AppRoute.LoggedInSuccessfully;

  public assertUserIsOnDashboard(): void {
    this.assertOnPath(AppRoute.LoggedInSuccessfully);
    this.getElement(DashboardSelector.Heading)
      .should('be.visible')
      .and('contain.text', LoginSuccessText.Heading);
  }

  public assertWelcomeMessageContains(text: string): void {
    this.getElement(DashboardSelector.SuccessMessage).should('contain.text', text);
  }

  public logout(): void {
    this.clickElement(DashboardSelector.LogoutButton);
  }
}
