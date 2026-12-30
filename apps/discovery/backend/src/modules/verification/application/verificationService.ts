import {
  computeAttestationPayloadHash,
  publicKeyFromJwk,
  verifyAttestationHash,
  type PassportPublicKeyJwk,
} from '@adorzia/event-contracts';
import type { PrismaClient } from '#prisma-client';

import { bumpPublicCacheVersion } from '../../../infrastructure/cache/publicCache.js';
import { HttpError } from '../../../utils/http.js';
import {
  StudioUnavailableError,
  fetchPassportAttestation,
  fetchPassportKeys,
  type PassportVerificationRecord,
} from '../../catalog/application/studioClient.js';

export interface AttestationVerification {
  checked: boolean;
  valid: boolean | null;
  reason: string | null;
  keyId?: string;
  algorithm?: string;
  hashMatches?: boolean;
  signatureValid?: boolean;
}

function verifyAttestation(
  record: PassportVerificationRecord,
  keys: PassportPublicKeyJwk[],
  keysAvailable: boolean,
): AttestationVerification {
  const attestation = record.attestation;
  if (!attestation) {
    return { checked: false, valid: null, reason: 'NO_ATTESTATION' };
  }
  if (!keysAvailable) {
    return { checked: false, valid: null, reason: 'KEYS_UNAVAILABLE' };
  }
  const expectedHash = computeAttestationPayloadHash({
    passportCode: record.passportCode,
    passportScope: record.scope,
    payloadVersion: attestation.payloadVersion,
    snapshot: record.snapshot,
  });
  const hashMatches = expectedHash === attestation.payloadHash;
  const key = keys.find((candidate) => candidate.kid === attestation.keyId);
  if (!key) {
    return {
      checked: true,
      valid: false,
      reason: 'UNKNOWN_KEY',
      keyId: attestation.keyId,
      algorithm: attestation.algorithm,
      hashMatches,
      signatureValid: false,
    };
  }
  const signatureValid = verifyAttestationHash(
    expectedHash,
    attestation.signature,
    publicKeyFromJwk(key),
  );
  const valid = hashMatches && signatureValid;
  return {
    checked: true,
    valid,
    reason: valid ? null : 'INVALID_ATTESTATION',
    keyId: attestation.keyId,
    algorithm: attestation.algorithm,
    hashMatches,
    signatureValid,
  };
}

/**
 * Live passport verification. Studio's internal attestation API is authoritative;
 * an unreachable Studio yields 503 (never a false "not found"), while unknown codes 404.
 */
export async function verifyPassportCode(prisma: PrismaClient, code: string) {
  let record: PassportVerificationRecord | null;
  try {
    record = await fetchPassportAttestation(code);
  } catch (error) {
    if (error instanceof StudioUnavailableError) {
      throw new HttpError(
        503,
        'VERIFICATION_UNAVAILABLE',
        'Passport verification is temporarily unavailable',
      );
    }
    throw error;
  }

  if (!record) {
    // Studio is authoritative: drop any stale projection row before reporting not found.
    const stale = await prisma.catalogPassport.findFirst({
      where: { OR: [{ passportCode: code }, { verifySlug: code }] },
    });
    if (stale) {
      await prisma.catalogPassport.deleteMany({ where: { passportCode: stale.passportCode } });
      await prisma.catalogSearchDocument.deleteMany({
        where: { entityType: 'passport', entityId: stale.passportCode },
      });
      await bumpPublicCacheVersion();
    }
    throw new HttpError(404, 'PASSPORT_NOT_FOUND', 'Passport was not found');
  }

  let keys: PassportPublicKeyJwk[] = [];
  let keysAvailable = true;
  try {
    keys = await fetchPassportKeys();
  } catch (error) {
    if (error instanceof StudioUnavailableError) {
      keysAvailable = false;
    } else {
      throw error;
    }
  }

  const status = record.status;
  return {
    code,
    found: true,
    scope: record.scope,
    passportCode: record.passportCode,
    status,
    verified: status === 'verified' || status === 'active',
    revoked: status === 'revoked',
    suspended: status === 'suspended',
    expired: status === 'expired',
    attestation: record.attestation,
    attestationVerification: verifyAttestation(record, keys, keysAvailable),
    snapshot: record.snapshot,
  };
}
