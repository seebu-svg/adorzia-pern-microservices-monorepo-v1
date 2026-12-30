import {
  createTokenVerifier,
  extractBearerToken,
  TokenVerificationError,
  type AccessTokenVerifier,
} from '@adorzia/auth';
import type { NextFunction, Request, Response } from 'express';

import { env } from '../config/env.js';
import { fail } from '../utils/http.js';

let serviceVerifier: AccessTokenVerifier | undefined;

const allowedClients = new Set(
  env.INTERNAL_ALLOWED_CLIENTS.split(',')
    .map((value) => value.trim())
    .filter(Boolean),
);

function getServiceVerifier(): AccessTokenVerifier {
  if (!serviceVerifier) {
    const options: Parameters<typeof createTokenVerifier>[0] = {
      issuer: env.KEYCLOAK_ISSUER,
      audience: env.KEYCLOAK_INTERNAL_AUDIENCE,
    };
    if (env.KEYCLOAK_JWKS_URI) options.jwksUri = env.KEYCLOAK_JWKS_URI;
    serviceVerifier = createTokenVerifier(options);
  }
  return serviceVerifier;
}

/** Reset the cached verifier (used by tests that swap JWKS configuration). */
export function resetServiceVerifier(): void {
  serviceVerifier = undefined;
}

/**
 * Protects `/internal/v1/*` routes. Requires a Keycloak client-credentials token
 * minted for this service's internal audience and issued to an allowlisted service client.
 */
export function authenticateService(req: Request, res: Response, next: NextFunction): void {
  const token = extractBearerToken(req.headers.authorization);
  if (!token) {
    res.setHeader('WWW-Authenticate', 'Bearer realm="adorzia"');
    fail(res, 401, 'UNAUTHENTICATED', 'A service bearer token is required', {
      reason: 'TOKEN_MISSING',
    });
    return;
  }

  getServiceVerifier()
    .verify(token)
    .then((serviceUser) => {
      const clientId = serviceUser.clientId;
      if (!clientId || !allowedClients.has(clientId)) {
        fail(res, 403, 'FORBIDDEN', 'Caller is not an allowlisted service client', {
          clientId: clientId ?? null,
        });
        return;
      }
      req.user = serviceUser;
      next();
    })
    .catch((error: unknown) => {
      if (error instanceof TokenVerificationError) {
        res.setHeader('WWW-Authenticate', 'Bearer realm="adorzia", error="invalid_token"');
        fail(res, 401, 'UNAUTHENTICATED', error.message, { reason: error.reason });
        return;
      }
      next(error);
    });
}
