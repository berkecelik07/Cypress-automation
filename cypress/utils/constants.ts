export enum AppRoute {
  Login = '/practice-test-login/',
  LoggedInSuccessfully = '/logged-in-successfully/',
  Home = '/',
}

export enum Timeout {
  Short = 5000,
  Default = 10000,
  Long = 20000,
  PageLoad = 30000,
}

export enum LoginErrorMessage {
  InvalidUsername = 'Your username is invalid!',
  InvalidPassword = 'Your password is invalid!',
}

export enum LoginSuccessText {
  Heading = 'Logged In Successfully',
  CongratsPrefix = 'Congratulations',
}

export enum FixtureFile {
  Users = 'users',
}

export enum UserRole {
  Standard = 'standard',
  Admin = 'admin',
  Invalid = 'invalid',
}
