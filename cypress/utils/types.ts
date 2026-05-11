import { UserRole } from './constants';

export interface UserCredentials {
  readonly username: string;
  readonly password: string;
}

export interface User extends UserCredentials {
  readonly role: UserRole;
  readonly displayName: string;
}

export interface UsersFixture {
  readonly standard: User;
  readonly admin: User;
  readonly invalid: User;
}

export interface LoginAttemptResult {
  readonly success: boolean;
  readonly errorMessage?: string;
}
