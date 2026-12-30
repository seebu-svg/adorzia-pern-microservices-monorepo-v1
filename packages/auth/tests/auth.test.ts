import {
  SignJWT,
  createLocalJWKSet,
  exportJWK,
  generateKeyPair,
  type JWK,
  type JWTVerifyGetKey,
} from 'jose';
import { beforeAll, describe, expect, it } from 'vitest';

import {
  TokenVerificationError,
  createTokenVerifier,
  extractBearerToken,
  hasAllRoles,
  hasAnyRole,
  hasRole,
  resolveJwksUri,
  type AccessTokenVerifier,
} from '../src/index.js';

const issuer = 'http://auth.adorzia.localhost/realms/adorzia';
const audience = 'discovery-api';

let jwks: JWTVerifyGetKey;
let privateKey: CryptoKey;
let verifier: AccessTokenVerifier;
let foreignKey: CryptoKey;

async function signToken(
  overrides: Record<string, unknown> = {},
  key: CryptoKey = privateKey,
): Promise<string> {
  return new SignJWT({
    preferred_username: 'dev-designer',
    email: 'designer@adorzia.localhost',
    name: 'Dev Designer',
    azp: 'discovery-frontend',
    realm_access: { roles: ['designer', 'user'] },
    ...overrides,
  })
    .setProtectedHeader({ alg: 'RS256', kid: 'test-key' })
    .setIssuer(issuer)
    .setAudience(audience)
    .setSubject('f0a7e7e5-2e26-4a9a-8a9e-4c9d0f3f4a11')
    .setIssuedAt()
    .setExpirationTime('5m')
    .sign(key);
}

beforeAll(async () => {
  const pair = await generateKeyPair('RS256');
  privateKey = pair.privateKey as CryptoKey;
  const publicJwk: JWK = { ...(await exportJWK(pair.publicKey)), kid: 'test-key', alg: 'RS256' };
  jwks = createLocalJWKSet({ keys: [publicJwk] });

  const foreign = await generateKeyPair('RS256');
  foreignKey = foreign.privateKey as CryptoKey;

  verifier = createTokenVerifier({ issuer, audience, jwks });
});

describe('token verification', () => {
  it('accepts a valid token and extracts identity and realm roles', async () => {
    const token = await signToken();
    const user = await verifier.verify(token);

    expect(user).toEqual({
      subject: 'f0a7e7e5-2e26-4a9a-8a9e-4c9d0f3f4a11',
      username: 'dev-designer',
      email: 'designer@adorzia.localhost',
      name: 'Dev Designer',
      roles: ['designer', 'user'],
      clientId: 'discovery-frontend',
    });
  });

  it('rejects tokens with the wrong audience or issuer', async () => {
    const wrongAudience = await new SignJWT({})
      .setProtectedHeader({ alg: 'RS256', kid: 'test-key' })
      .setIssuer(issuer)
      .setAudience('studio-api')
      .setSubject('user-1')
      .setIssuedAt()
      .setExpirationTime('5m')
      .sign(privateKey);
    const wrongIssuer = await new SignJWT({})
      .setProtectedHeader({ alg: 'RS256', kid: 'test-key' })
      .setIssuer('http://auth.adorzia.localhost/realms/other')
      .setAudience(audience)
      .setSubject('user-1')
      .setIssuedAt()
      .setExpirationTime('5m')
      .sign(privateKey);

    await expect(verifier.verify(wrongAudience)).rejects.toMatchObject({
      reason: 'TOKEN_CLAIMS_INVALID',
    });
    await expect(verifier.verify(wrongIssuer)).rejects.toMatchObject({
      reason: 'TOKEN_CLAIMS_INVALID',
    });
  });

  it('rejects expired tokens and tokens signed by another key', async () => {
    const expired = await new SignJWT({})
      .setProtectedHeader({ alg: 'RS256', kid: 'test-key' })
      .setIssuer(issuer)
      .setAudience(audience)
      .setSubject('user-1')
      .setIssuedAt(Math.floor(Date.now() / 1000) - 600)
      .setExpirationTime(Math.floor(Date.now() / 1000) - 120)
      .sign(privateKey);

    const forged = await signToken({}, foreignKey);

    await expect(verifier.verify(expired)).rejects.toMatchObject({ reason: 'TOKEN_EXPIRED' });
    await expect(verifier.verify(forged)).rejects.toMatchObject({
      reason: 'TOKEN_SIGNATURE_INVALID',
    });
  });

  it('rejects malformed tokens with a typed error', async () => {
    await expect(verifier.verify('not-a-jwt')).rejects.toBeInstanceOf(TokenVerificationError);
  });
});

describe('auth helpers', () => {
  it('extracts bearer tokens case-insensitively', () => {
    expect(extractBearerToken('Bearer abc.def.ghi')).toBe('abc.def.ghi');
    expect(extractBearerToken('bearer   token')).toBe('token');
    expect(extractBearerToken('Basic dXNlcjpwYXNz')).toBeNull();
    expect(extractBearerToken(undefined)).toBeNull();
  });

  it('evaluates role membership helpers', () => {
    const user = { roles: ['designer', 'user'] };
    expect(hasRole(user, 'designer')).toBe(true);
    expect(hasRole(user, 'admin')).toBe(false);
    expect(hasAnyRole(user, ['admin', 'designer'])).toBe(true);
    expect(hasAllRoles(user, ['designer', 'user'])).toBe(true);
    expect(hasAllRoles(user, ['designer', 'admin'])).toBe(false);
  });

  it('derives the default Keycloak JWKS URI', () => {
    expect(resolveJwksUri('http://auth.adorzia.localhost/realms/adorzia')).toBe(
      'http://auth.adorzia.localhost/realms/adorzia/protocol/openid-connect/certs',
    );
  });
});
