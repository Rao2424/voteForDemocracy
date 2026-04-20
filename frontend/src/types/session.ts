import type { CurrentUser, DateTimeString } from '@contracts';

export interface AuthSession {
  token: string;
  tokenType: string;
  expiresAt: DateTimeString;
  user: CurrentUser;
}
