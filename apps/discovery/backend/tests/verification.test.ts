import { generateKeyPairSync } from 'node:crypto';

import type { PrismaClient } from '#prisma-client';
import {
  computeAttestationPayloadHash,
  ed25519PublicJwkX,
  signAttestationHash,
  type PassportPublicKeyJwk,
} from '@adorzia/event-contracts';
import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('../src/infrastructure/cache/publicCache.js', () => ({
  bumpPublicCacheVersion: vi.fn(async () => 2),
  getPublicCacheVersion: vi.fn(async () => '1'),
  cachedPublic: vi.fn(),
}));

vi.mock('../src/modules/catalog/application/studioClient.js', async (importOriginal) => {
  const actual = (await importOriginal()) as Record<string, unknown>;
  return {
    ...actual,
    fetchPassportAttestation: vi.fn(),
    fetchPassportKeys: vi.fn(),
  };
});

import {
  StudioUnavailableError,
  fetchPassportAttestation,
  fetchPassportKeys,
  type PassportVerificationRecord,
} from '../src/modules/catalog/application/studioClient.js';
import { verifyPassportCode } from '../src/modules/verification/application/verificationService.js';
import { HttpError } from '../src/utils/http.js';

const KEY_ID = 'test-passport-key-1';
const { publicKey, privateKey } = generateKeyPairSync('ed25519');
const publicJwk: PassportPublicKeyJwk = ed25519PublicJwkX(publicKey, KEY_ID);

const PASSPORT_CODE = 'DDP-TEST-0001';
const SNAPSHOT = {
  scope: 'design',
  passportCode: PASSPORT_CODE,
  status: 'verified',
  design: { id: 'design-1', title: 'Test Gown' },
};

function buildSignedRecord(overrides: Partial<PassportVerificationRecord> = {}): PassportVerificationRecord {
  const payloadVersion = 1;
  const payloadHash = computeAttestationPayloadHash({
    passportCode: PASSPORT_CODE,
    passportScope: 'design',
    payloadVersion,
    snapshot: SNAPSHOT,
  });
  return {
    found: true,
    scope: 'design',
    passportCode: PASSPORT_CODE,
    status: 'verified',
    snapshot: SNAPSHOT,
    attestation: {
      payloadVersion,
      payloadHash,
      signature: signAttestationHash(payloadHash, privateKey),
      keyId: KEY_ID,
      algorithm: 'EdDSA',
      issuedAt: new Date().toISOString(),
    },
    ...overrides,
  };
}

function fakePrisma(overrides: {
  stalePassport?: { passportCode: string } | null;
} = {}): {
  prisma: PrismaClient;
  deletePassport: ReturnType<typeof vi.fn>;
  deleteSearch: ReturnType<typeof vi.fn>;
  findFirst: ReturnType<typeof vi.fn>;
} {
  const deletePassport = vi.fn(async () => ({ count: 1 }));
  const deleteSearch = vi.fn(async () => ({ count: 1 }));
  const findFirst = vi.fn(async () => overrides.stalePassport ?? null);
  const prisma = {
    catalogPassport: { findFirst, deleteMany: deletePassport },
    catalogSearchDocument: { deleteMany: deleteSearch },
  } as unknown as PrismaClient;
  return { prisma, deletePassport, deleteSearch, findFirst };
}

beforeEach(() => {
  vi.mocked(fetchPassportAttestation).mockReset();
  vi.mocked(fetchPassportKeys).mockReset();
});

describe('discovery passport verification', () => {
  it('verifies a valid Ed25519 attestation against Studio keys', async () => {
    vi.mocked(fetchPassportAttestation).mockResolvedValue(buildSignedRecord());
    vi.mocked(fetchPassportKeys).mockResolvedValue([publicJwk]);

    const result = await verifyPassportCode(fakePrisma().prisma, PASSPORT_CODE);

    expect(result.found).toBe(true);
    expect(result.verified).toBe(true);
    expect(result.revoked).toBe(false);
    expect(result.attestationVerification).toMatchObject({
      checked: true,
      valid: true,
      reason: null,
      hashMatches: true,
      signatureValid: true,
      keyId: KEY_ID,
    });
  });

  it('flags an attestation whose snapshot no longer matches the signed hash', async () => {
    const record = buildSignedRecord();
    record.snapshot = { ...SNAPSHOT, design: { id: 'design-1', title: 'Tampered Gown' } };
    vi.mocked(fetchPassportAttestation).mockResolvedValue(record);
    vi.mocked(fetchPassportKeys).mockResolvedValue([publicJwk]);

    const result = await verifyPassportCode(fakePrisma().prisma, PASSPORT_CODE);

    expect(result.attestationVerification).toMatchObject({
      checked: true,
      valid: false,
      reason: 'INVALID_ATTESTATION',
      hashMatches: false,
    });
  });

  it('rejects an attestation signed by an unknown key id', async () => {
    vi.mocked(fetchPassportAttestation).mockResolvedValue(buildSignedRecord());
    vi.mocked(fetchPassportKeys).mockResolvedValue([{ ...publicJwk, kid: 'rotated-other-key' }]);

    const result = await verifyPassportCode(fakePrisma().prisma, PASSPORT_CODE);

    expect(result.attestationVerification).toMatchObject({
      checked: true,
      valid: false,
      reason: 'UNKNOWN_KEY',
    });
  });

  it('reports keys unavailable instead of claiming the attestation is invalid', async () => {
    vi.mocked(fetchPassportAttestation).mockResolvedValue(buildSignedRecord());
    vi.mocked(fetchPassportKeys).mockRejectedValue(new StudioUnavailableError('down'));

    const result = await verifyPassportCode(fakePrisma().prisma, PASSPORT_CODE);

    expect(result.found).toBe(true);
    expect(result.attestationVerification).toMatchObject({
      checked: false,
      valid: null,
      reason: 'KEYS_UNAVAILABLE',
    });
  });

  it('returns revoked passports explicitly rather than hiding them', async () => {
    vi.mocked(fetchPassportAttestation).mockResolvedValue(
      buildSignedRecord({ status: 'revoked' }),
    );
    vi.mocked(fetchPassportKeys).mockResolvedValue([publicJwk]);

    const result = await verifyPassportCode(fakePrisma().prisma, PASSPORT_CODE);

    expect(result.status).toBe('revoked');
    expect(result.revoked).toBe(true);
    expect(result.verified).toBe(false);
  });

  it('returns 503 VERIFICATION_UNAVAILABLE when Studio is unreachable', async () => {
    vi.mocked(fetchPassportAttestation).mockRejectedValue(new StudioUnavailableError('timeout'));

    await expect(verifyPassportCode(fakePrisma().prisma, PASSPORT_CODE)).rejects.toMatchObject({
      status: 503,
      code: 'VERIFICATION_UNAVAILABLE',
    });
  });

  it('returns 404 and cleans stale projections when Studio reports the passport unknown', async () => {
    vi.mocked(fetchPassportAttestation).mockResolvedValue(null);
    const { prisma, deletePassport, deleteSearch, findFirst } = fakePrisma({
      stalePassport: { passportCode: PASSPORT_CODE },
    });

    const error = await verifyPassportCode(prisma, PASSPORT_CODE).catch((caught: unknown) => caught);

    expect(error).toBeInstanceOf(HttpError);
    expect(error).toMatchObject({ status: 404, code: 'PASSPORT_NOT_FOUND' });
    expect(findFirst).toHaveBeenCalledOnce();
    expect(deletePassport).toHaveBeenCalledWith({ where: { passportCode: PASSPORT_CODE } });
    expect(deleteSearch).toHaveBeenCalledWith({
      where: { entityType: 'passport', entityId: PASSPORT_CODE },
    });
  });

  it('does not write when unknown code has no stale projection', async () => {
    vi.mocked(fetchPassportAttestation).mockResolvedValue(null);
    const { prisma, deletePassport, deleteSearch } = fakePrisma();

    await expect(verifyPassportCode(prisma, 'DDP-UNKNOWN')).rejects.toMatchObject({
      status: 404,
      code: 'PASSPORT_NOT_FOUND',
    });
    expect(deletePassport).not.toHaveBeenCalled();
    expect(deleteSearch).not.toHaveBeenCalled();
  });
});
