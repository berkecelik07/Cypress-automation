Feature: User Login
  As a registered user
  I want to log in to the application
  So that I can access protected functionality

  Background:
    Given the user is on the login page

  @smoke @critical
  Scenario: Successful login with valid credentials
    When the user enters valid credentials
    Then the user should be redirected to the dashboard
    And the dashboard should welcome the user with "Congratulations"

  @regression
  Scenario Outline: Unsuccessful login shows the correct error message
    When the user logs in with username "<username>" and password "<password>"
    Then an error message should be displayed
    And the error message should read "<expectedError>"

    Examples:
      | username       | password           | expectedError              |
      | incorrectUser  | Password123        | Your username is invalid!  |
      | student        | incorrectPassword  | Your password is invalid!  |

  @regression
  Scenario: Login form requires both username and password
    When the user submits the login form without entering credentials
    Then an error message should be displayed
