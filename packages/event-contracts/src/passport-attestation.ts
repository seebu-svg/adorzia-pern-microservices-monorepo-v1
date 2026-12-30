import { createHash, createPrivateKey, createPublicKey, sign, verify, type KeyObject } from 'node:crypto';

/** Current canonical attestation payload version signed by Studio. */
export const ATTESTATION_PAYLOAD_VERSION = 1;

export const ATTESTATION_ALGORITHM = 'EdDSA';

export interface AttestationSignable {
  passportCode: string;
  passportScope: 'design' | 'designer';
  payloadVersion?: number;
  snapshot: Record<string, unknown>;
}

export interface AttestationRecord {
  passportScope: 'design' | 'designer';
  payloadVersion: number;
  payloadHash: string;
  signature: string;
  keyId: string;
  algorithm: string;
  issuedAt: string;
}

export interface PassportPublicKeyJwk {
  kty: 'OKP';
  crv: 'Ed25519';
  x: string;
  kid: string;
  alg: 'EdDSA';
  use: 'sig';
}

/** Deterministic JSON serialization: object keys sorted recursively, undefined omitted. */
export function canonicalJson(value: unknown): string {
  if (value === null || typeof value !== 'object') return JSON.stringify(value) ?? 'null';
  // Dates serialize to ISO strings over HTTP; match that form during signing too.
  if (value instanceof Date) return JSON.stringify(value.toISOString());
  if (Array.isArray(value)) return `[${value.map((item) => canonicalJson(item)).join(',')}]`;
  const entries = Object.entries(value as Record<string, unknown>)
    .filter(([, entry]) => entry !== undefined)
    .sort(([left], [right]) => left.localeCompare(right));
  return `{${entries.map(([key, entry]) => `${JSON.stringify(key)}:${canonicalJson(entry)}`).join(',')}}`;
}

export function sha256Hex(input: string): string {
  return createHash('sha256').update(input).digest('hex');
}

/** Computes the canonical payload hash that is signed for a passport attestation. */
export function computeAttestationPayloadHash(input: AttestationSignable): string {
  const canonical = canonicalJson({
    passportCode: input.passportCode,
    passportScope: input.passportScope,
    payloadVersion: input.payloadVersion ?? ATTESTATION_PAYLOAD_VERSION,
    snapshot: input.snapshot,
  });
  return sha256Hex(canonical);
}

/** Loads an Ed25519 private key from a base64-encoded PKCS#8 DER string. */
export function loadEd25519PrivateKey(base64Der: string): KeyObject {
  return createPrivateKey({ key: Buffer.from(base64Der, 'base64'), format: 'der', type: 'pkcs8' });
}

export function signAttestationHash(payloadHash: string, privateKey: KeyObject): string {
  return sign(null, Buffer.from(payloadHash, 'utf8'), privateKey).toString('base64');
}

export function verifyAttestationHash(
  payloadHash: string,
  signatureBase64: string,
  publicKey: KeyObject,
): boolean {
  try {
    return verify(
      null,
      Buffer.from(payloadHash, 'utf8'),
      publicKey,
      Buffer.from(signatureBase64, 'base64'),
    );
  } catch {
    return false;
  }
}

/** Exports the Ed25519 public JWK (x only) for a private key or public key. */
export function ed25519PublicJwkX(key: KeyObject, keyId: string): PassportPublicKeyJwk {
  const publicKey = key.type === 'private' ? createPublicKey(key) : key;
  const jwk = publicKey.export({ format: 'jwk' }) as { x?: string };
  if (!jwk.x) throw new Error('Key is not an Ed25519 key');
  return { kty: 'OKP', crv: 'Ed25519', x: jwk.x, kid: keyId, alg: 'EdDSA', use: 'sig' };
}

export function publicKeyFromJwk(publicJwk: PassportPublicKeyJwk): KeyObject {
  return createPublicKey({
    key: { kty: 'OKP', crv: 'Ed25519', x: publicJwk.x },
    format: 'jwk',
  });
}
