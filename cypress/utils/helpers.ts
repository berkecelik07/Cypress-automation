import { FixtureFile } from './constants';
import type { UsersFixture, User } from './types';

export function loadUsersFixture(): Cypress.Chainable<UsersFixture> {
  return cy.fixture<UsersFixture>(FixtureFile.Users);
}

export function getUserByRole(
  fixture: UsersFixture,
  role: keyof UsersFixture,
): User {
  return fixture[role];
}

export function readEnv(key: string, fallback?: string): string {
  const value = Cypress.env(key) as string | undefined;
  if (value !== undefined && value !== '') {
    return value;
  }
  if (fallback !== undefined) {
    return fallback;
  }
  throw new Error(`Missing required Cypress env variable: ${key}`);
}
