import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';

import { LoginPage } from '../../pages/LoginPage';
import { DashboardPage } from '../../pages/DashboardPage';
import { UserRole } from '../../utils/constants';
import { loadUsersFixture, readEnv } from '../../utils/helpers';
import type { UserCredentials, UsersFixture } from '../../utils/types';

const loginPage = new LoginPage();
const dashboardPage = new DashboardPage();

function buildDefaultCredentials(): UserCredentials {
  return {
    username: readEnv('DEFAULT_USERNAME'),
    password: readEnv('DEFAULT_PASSWORD'),
  };
}

Given('the user is on the login page', () => {
  loginPage.navigate();
  loginPage.assertOnLoginPage();
});

When('the user enters valid credentials', () => {
  loadUsersFixture().then((users: UsersFixture) => {
    const standardUser = users[UserRole.Standard];
    const credentials: UserCredentials = standardUser ?? buildDefaultCredentials();
    loginPage.loginAs(credentials);
  });
});

When(
  'the user logs in with username {string} and password {string}',
  (username: string, password: string) => {
    loginPage.loginAs({ username, password });
  },
);

When('the user submits the login form without entering credentials', () => {
  loginPage.submitForm();
});

Then('the user should be redirected to the dashboard', () => {
  dashboardPage.assertUserIsOnDashboard();
});

Then('the dashboard should welcome the user with {string}', (expectedText: string) => {
  dashboardPage.assertWelcomeMessageContains(expectedText);
});

Then('an error message should be displayed', () => {
  loginPage.assertErrorIsVisible();
});

Then('the error message should read {string}', (expectedMessage: string) => {
  loginPage.assertErrorMessageEquals(expectedMessage);
});
