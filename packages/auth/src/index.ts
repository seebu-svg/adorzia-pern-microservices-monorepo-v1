import type { AuthenticatedUser } from '@adorzia/types';
import {
  createRemoteJWKSet,
  errors as joseErrors,
  jwtVerify,
  type JWTPayload,
  type JWTVerifyGetKey,
} from 'jose';

export type TokenFailureReason =
  | 'TOKEN_MISSING'
  | 'TOKEN_EXPIRED'
  | 'TOKEN_CLAIMS_INVALID'
  | 'TOKEN_SIGNATURE_INVALID'
  | 'TOKEN_INVALID';

export class TokenVerificationError extends Error {
  readonly code = 'UNAUTHENTICATED';
  readonly reason: TokenFailureReason;

  constructor(reason: TokenFailureReason, message = 'Access token is missing or invalid') {
    super(message);
    this.name = 'TokenVerificationError';
    this.reason = reason;
  }
}

export interface KeycloakAccessTokenClaims extends JWTPayload {
  azp?: string;
  preferred_username?: string;
  email?: string;
  name?: string;
  brand_org_id?: string;
  realm_access?: { roles?: string[] };
  resource_access?: Record<string, { roles?: string[] }>;
}

export interface TokenVerifierOptions {
  /** Expected `iss` claim, e.g. `http://auth.adorzia.localhost/realms/adorzia`. */
  issuer: string;
  /** Expected audience mapped onto tokens for this API. */
  audience: string;
  /** Optional explicit JWKS URI; defaults to the Keycloak realm JWKS endpoint. */
  jwksUri?: string;
  /** Injectable key resolver, primarily for tests. */
  jwks?: JWTVerifyGetKey;
  /** Allowed `alg` values. Defaults to `['RS256']`. */
  allowedAlgorithms?: string[];
  /** Clock skew tolerance in seconds. Defaults to 5. */
  clockToleranceSeconds?: number;
}

export interface AccessTokenVerifier {
  verify(token: string): Promise<AuthenticatedUser>;
}

export function resolveJwksUri(issuer: string, explicitJwksUri?: string): string {
  if (explicitJwksUri) return explicitJwksUri;
  return `${issuer.replace(/\/+$/, '')}/protocol/openid-connect/certs`;
}

export function extractRealmRoles(claims: KeycloakAccessTokenClaims): string[] {
  return claims.realm_access?.roles ?? [];
}

export function extractResourceRoles(
  claims: KeycloakAccessTokenClaims,
  resource: string,
): string[] {
  return claims.resource_access?.[resource]?.roles ?? [];
}

export function extractRoles(claims: KeycloakAccessTokenClaims, audience?: string): string[] {
  const roles = new Set<string>(extractRealmRoles(claims));

  const resourceKeys = new Set<string>();
  if (audience) resourceKeys.add(audience);
  if (claims.azp) resourceKeys.add(claims.azp);
  for (const key of resourceKeys) {
    for (const role of extractResourceRoles(claims, key)) roles.add(role);
  }

  return [...roles];
}

export function toAuthenticatedUser(
  payload: KeycloakAccessTokenClaims,
  audience?: string,
): AuthenticatedUser {
  const user: AuthenticatedUser = {
    subject: payload.sub ?? '',
    roles: extractRoles(payload, audience),
  };
  if (payload.preferred_username) user.username = payload.preferred_username;
  if (payload.email) user.email = payload.email;
  if (payload.name) user.name = payload.name;
  if (payload.azp) user.clientId = payload.azp;
  if (payload.brand_org_id) user.brandOrgId = payload.brand_org_id;
  return user;
}

function reasonForError(error: unknown): TokenFailureReason {
  if (error instanceof joseErrors.JWTExpired) return 'TOKEN_EXPIRED';
  if (error instanceof joseErrors.JWTClaimValidationFailed) return 'TOKEN_CLAIMS_INVALID';
  if (error instanceof joseErrors.JWSSignatureVerificationFailed) return 'TOKEN_SIGNATURE_INVALID';
  if (error instanceof joseErrors.JWKSNoMatchingKey) return 'TOKEN_SIGNATURE_INVALID';
  return 'TOKEN_INVALID';
}

/**
 * Create a Keycloak access-token verifier.
 * Validates signature via JWKS, issuer, audience, expiry and extracts realm/client roles.
 */
export function createTokenVerifier(options: TokenVerifierOptions): AccessTokenVerifier {
  const jwks =
    options.jwks ??
    createRemoteJWKSet(new URL(resolveJwksUri(options.issuer, options.jwksUri)), {
      cooldownDuration: 30_000,
      cacheMaxAge: 600_000,
    });

  const allowedAlgorithms = options.allowedAlgorithms ?? ['RS256'];
  const clockTolerance = options.clockToleranceSeconds ?? 5;

  return {
    async verify(token: string): Promise<AuthenticatedUser> {
      if (!token.trim()) throw new TokenVerificationError('TOKEN_MISSING');

      try {
        const { payload } = await jwtVerify(token, jwks, {
          issuer: options.issuer,
          audience: options.audience,
          clockTolerance,
          algorithms: allowedAlgorithms,
        });
        return toAuthenticatedUser(payload as KeycloakAccessTokenClaims, options.audience);
      } catch (error) {
        if (error instanceof TokenVerificationError) throw error;
        throw new TokenVerificationError(
          reasonForError(error),
          'Access token is missing or invalid',
        );
      }
    },
  };
}

export function extractBearerToken(header: string | undefined | null): string | null {
  if (!header) return null;
  const match = /^Bearer\s+(.+)$/i.exec(header.trim());
  return match?.[1]?.trim() || null;
}

export function hasRole(user: Pick<AuthenticatedUser, 'roles'>, role: string): boolean {
  return user.roles.includes(role);
}

export function hasAnyRole(
  user: Pick<AuthenticatedUser, 'roles'>,
  requiredRoles: readonly string[],
): boolean {
  return requiredRoles.some((role) => user.roles.includes(role));
}

export function hasAllRoles(
  user: Pick<AuthenticatedUser, 'roles'>,
  requiredRoles: readonly string[],
): boolean {
  return requiredRoles.every((role) => user.roles.includes(role));
}

export * from './service.js';
