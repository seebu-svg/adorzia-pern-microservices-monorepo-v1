import {
  createTokenVerifier,
  extractBearerToken,
  hasAnyRole,
  TokenVerificationError,
  type AccessTokenVerifier,
} from '@adorzia/auth';
import type { NextFunction, Request, RequestHandler, Response } from 'express';

import { env } from '../config/env.js';
import { fail } from '../utils/http.js';

let verifier: AccessTokenVerifier | undefined;

function getTokenVerifier(): AccessTokenVerifier {
  if (!verifier) {
    const options: Parameters<typeof createTokenVerifier>[0] = {
      issuer: env.KEYCLOAK_ISSUER,
      audience: env.KEYCLOAK_AUDIENCE,
    };
    if (env.KEYCLOAK_JWKS_URI) options.jwksUri = env.KEYCLOAK_JWKS_URI;
    verifier = createTokenVerifier(options);
  }
  return verifier;
}

/** Reset the cached verifier (used by tests that swap JWKS configuration). */
export function resetTokenVerifier(): void {
  verifier = undefined;
}

/**
 * Verifies the Keycloak bearer token (signature via JWKS, issuer, audience, expiry)
 * and attaches the resolved caller to `req.user`.
 */
export function authenticate(
  req: Request,
  res: Response,
  next: NextFunction,
): void {
  const token = extractBearerToken(req.headers.authorization);
  if (!token) {
    res.setHeader('WWW-Authenticate', 'Bearer realm="adorzia"');
    fail(
      res,
      401,
      'UNAUTHENTICATED',
      'Authorization bearer token is required',
      {
        reason: 'TOKEN_MISSING',
      },
    );
    return;
  }

  getTokenVerifier()
    .verify(token)
    .then((user) => {
      req.user = user;
      next();
    })
    .catch((error: unknown) => {
      if (error instanceof TokenVerificationError) {
        res.setHeader(
          'WWW-Authenticate',
          'Bearer realm="adorzia", error="invalid_token"',
        );
        fail(res, 401, 'UNAUTHENTICATED', error.message, {
          reason: error.reason,
        });
        return;
      }
      next(error);
    });
}

/** Allows the request only when the authenticated caller holds at least one of the roles. */
export function requireRoles(...requiredRoles: string[]): RequestHandler {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      fail(res, 401, 'UNAUTHENTICATED', 'Authentication is required');
      return;
    }
    if (!hasAnyRole(req.user, requiredRoles)) {
      fail(res, 403, 'FORBIDDEN', 'Caller does not hold a required role', {
        requiredRoles,
      });
      return;
    }
    next();
  };
}
