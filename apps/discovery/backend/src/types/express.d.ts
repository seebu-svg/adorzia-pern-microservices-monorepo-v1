import type { AuthenticatedUser } from '@adorzia/types';

declare global {
  namespace Express {
    interface Request {
      /** Correlation identifier assigned by the request-context middleware. */
      requestId: string;
      /** Populated by the `authenticate` middleware after token verification. */
      user?: AuthenticatedUser;
    }
  }
}

export {};
