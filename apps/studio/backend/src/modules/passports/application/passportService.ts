import { randomBytes } from 'node:crypto';

import {
  computeAttestationPayloadHash,
  ed25519PublicJwkX,
  loadEd25519PrivateKey,
  signAttestationHash,
  ATTESTATION_ALGORITHM,
  ATTESTATION_PAYLOAD_VERSION,
} from '@adorzia/event-contracts';
import type { PrismaClient } from '#prisma-client';
import type { AuthenticatedUser } from '@adorzia/types';
import type { KeyObject } from 'node:crypto';

import { env } from '../../../config/env.js';
import { enqueueOutbox, type OutboxTransaction } from '../../../events/outbox.js';
import { HttpError } from '../../../utils/http.js';
import type { PageRequest } from '../../shared/http.js';
import { assertCanManageProfile, ensureOwnedProfile } from '../../shared/profileOwner.js';
import {
  buildDesignPassportPublicSnapshot,
  designPassportInclude,
  designerPassportInclude,
  serializeOwnerDesignPassport,
  serializeOwnerDesignerPassport,
  type DesignPassportWithRelations,
  type DesignerPassportWithRelations,
} from './passportSerializer.js';

/** Development-only Ed25519 PKCS#8 key; production must supply PASSPORT_SIGNING_KEY. */
const DEV_PASSPORT_SIGNING_KEY = 'MC4CAQAwBQYDK2VwBCIEIENrYwW2RPsMDD+cpv3uV0M/+uT04XLPmSETRekXY6X1';

const DESIGN_CHECKS = [
  { checkKey: 'design_originality', label: 'Design originality' },
  { checkKey: 'process_documentation', label: 'Process documentation' },
  { checkKey: 'attribution_verified', label: 'Contributor attribution' },
];

const DESIGNER_CHECKS = [
  { checkKey: 'identity_verified', label: 'Identity verified' },
  { checkKey: 'portfolio_reviewed', label: 'Portfolio reviewed' },
  { checkKey: 'credit_history_verified', label: 'Creative credit history verified' },
];

function signingKey(): KeyObject {
  const encoded = env.PASSPORT_SIGNING_KEY ?? DEV_PASSPORT_SIGNING_KEY;
  return loadEd25519PrivateKey(encoded);
}

/** Public JWKS-style document exposing the passport attestation verification key. */
export function getPassportSigningKeys() {
  return { keys: [ed25519PublicJwkX(signingKey(), env.PASSPORT_SIGNING_KEY_ID)] };
}

function verifyUrlFor(passportCode: string): string {
  return `https://adorzia.com/verify?code=${encodeURIComponent(passportCode)}`;
}

function randomCode(prefix: string): string {
  const year = new Date().getFullYear();
  const suffix = randomBytes(3).toString('hex').toUpperCase();
  return `${prefix}-${year}-${suffix}`;
}

function slugForCode(code: string): string {
  return code.toLowerCase().replace(/[^a-z0-9]+/g, '-');
}

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function isUuid(value: string): boolean {
  return UUID_PATTERN.test(value);
}

async function getAllocateDesignPassportCode(prisma: PrismaClient): Promise<string> {
  for (let attempt = 0; attempt < 10; attempt += 1) {
    const code = randomCode('DDP');
    const existing = await prisma.designPassport.findUnique({ where: { passportCode: code }, select: { id: true } });
    if (!existing) return code;
  }
  return randomCode('DDP') + randomBytes(2).toString('hex').toUpperCase();
}

async function allocateDesignerPassportCode(prisma: PrismaClient): Promise<string> {
  for (let attempt = 0; attempt < 10; attempt += 1) {
    const code = randomCode('DDPD');
    const existing = await prisma.designerPassport.findUnique({ where: { passportCode: code }, select: { id: true } });
    if (!existing) return code;
  }
  return randomCode('DDPD') + randomBytes(2).toString('hex').toUpperCase();
}

async function loadDesignerPassport(
  prisma: PrismaClient,
  profileId: string,
): Promise<DesignerPassportWithRelations> {
  const passport = await prisma.designerPassport.findUnique({
    where: { profileId },
    include: designerPassportInclude,
  });
  if (!passport) throw new HttpError(404, 'PASSPORT_NOT_FOUND', 'Designer passport was not found');
  return passport;
}

async function getOrCreateDesignerPassport(
  prisma: PrismaClient,
  profileId: string,
): Promise<DesignerPassportWithRelations> {
  const existing = await prisma.designerPassport.findUnique({
    where: { profileId },
    include: designerPassportInclude,
  });
  if (existing) return existing;
  const passportCode = await allocateDesignerPassportCode(prisma);
  await prisma.designerPassport.create({
    data: { profileId, passportCode, status: 'draft' },
  });
  return loadDesignerPassport(prisma, profileId);
}

async function recordPassportEvent(
  tx: OutboxTransaction,
  passportId: string,
  event: {
    eventType: string;
    stage?: string | null;
    title: string;
    description?: string | null;
    public?: boolean;
    recordedBy?: string | null;
  },
): Promise<void> {
  await tx.passportEvent.create({
    data: {
      passportId,
      eventType: event.eventType,
      stage: event.stage ?? null,
      title: event.title,
      description: event.description ?? null,
      effectiveAt: new Date(),
      public: event.public ?? true,
      recordedBy: event.recordedBy ?? null,
    },
  });
}

/** Signs the current public snapshot and appends a new attestation version. */
async function signCurrentDesignPassport(
  tx: OutboxTransaction,
  passport: DesignPassportWithRelations,
): Promise<{ payloadVersion: number; payloadHash: string; signature: string; keyId: string }> {
  const snapshot = buildDesignPassportPublicSnapshot(passport);
  const payloadVersion = (passport.attestations[0]?.payloadVersion ?? 0) + 1;
  const payloadHash = computeAttestationPayloadHash({
    passportCode: passport.passportCode,
    passportScope: 'design',
    payloadVersion,
    snapshot: snapshot as unknown as Record<string, unknown>,
  });
  const signature = signAttestationHash(payloadHash, signingKey());
  await tx.passportAttestation.create({
    data: {
      passportId: passport.id,
      payloadVersion,
      payloadHash,
      signature,
      keyId: env.PASSPORT_SIGNING_KEY_ID,
      algorithm: ATTESTATION_ALGORITHM,
    },
  });
  return { payloadVersion, payloadHash, signature, keyId: env.PASSPORT_SIGNING_KEY_ID };
}

// ---------------------------------------------------------------------------
// Owner operations
// ---------------------------------------------------------------------------

export async function getDesignerPassportMe(prisma: PrismaClient, user: AuthenticatedUser) {
  const profile = await ensureOwnedProfile(prisma, user);
  const passport = await getOrCreateDesignerPassport(prisma, profile.id);
  return serializeOwnerDesignerPassport(passport);
}

export async function requestDesignerPassportVerification(
  prisma: PrismaClient,
  user: AuthenticatedUser,
) {
  const profile = await ensureOwnedProfile(prisma, user);
  await assertCanManageProfile(prisma, user, profile);
  const passport = await getOrCreateDesignerPassport(prisma, profile.id);
  if (['pending_verification', 'active', 'verified'].includes(passport.status)) {
    return serializeOwnerDesignerPassport(passport);
  }

  await prisma.$transaction(async (tx) => {
    await tx.designerPassport.update({
      where: { id: passport.id },
      data: { status: 'pending_verification', contentVersion: { increment: 1 } },
    });
    for (const check of DESIGNER_CHECKS) {
      await tx.designerVerificationCheck.upsert({
        where: { designerPassportId_checkKey: { designerPassportId: passport.id, checkKey: check.checkKey } },
        create: { designerPassportId: passport.id, checkKey: check.checkKey, label: check.label },
        update: {},
      });
    }
    await recordPassportEvent(tx, passport.id, {
      eventType: 'submitted',
      stage: 'verification',
      title: 'Designer passport submitted for verification',
    });
    await enqueueOutbox(tx, {
      aggregateType: 'designer_passport',
      aggregateId: passport.id,
      eventType: 'studio.passport.requested',
      payload: {
        passportId: passport.id,
        passportScope: 'designer',
        profileId: profile.id,
        code: passport.passportCode,
      },
    });
    await enqueueOutbox(tx, {
      aggregateType: 'designer_passport',
      aggregateId: passport.id,
      eventType: 'studio.verification.requested',
      payload: {
        verificationType: 'designer_passport',
        subjectRef: passport.id,
        profileId: profile.id,
        passportCode: passport.passportCode,
      },
    });
  });

  return serializeOwnerDesignerPassport(await loadDesignerPassport(prisma, profile.id));
}

export async function listDesignPassports(
  prisma: PrismaClient,
  user: AuthenticatedUser,
  page: PageRequest,
) {
  const profile = await ensureOwnedProfile(prisma, user);
  const where = { profileId: profile.id };
  const [total, rows] = await Promise.all([
    prisma.designPassport.count({ where }),
    prisma.designPassport.findMany({
      where,
      include: designPassportInclude,
      orderBy: { createdAt: 'desc' },
      skip: page.skip,
      take: page.take,
    }),
  ]);
  return { items: rows.map(serializeOwnerDesignPassport), total };
}

export async function requestDesignPassport(
  prisma: PrismaClient,
  user: AuthenticatedUser,
  designId: string,
) {
  const profile = await ensureOwnedProfile(prisma, user);
  await assertCanManageProfile(prisma, user, profile);
  const design = await prisma.design.findFirst({
    where: { id: designId, profileId: profile.id, deletedAt: null },
  });
  if (!design) throw new HttpError(404, 'DESIGN_NOT_FOUND', 'Design was not found');
  if (design.visibility !== 'public' || design.archivedAt) {
    throw new HttpError(422, 'DESIGN_NOT_PUBLIC', 'Passports can only be requested for public, non-archived designs');
  }

  const existing = await prisma.designPassport.findFirst({
    where: { designId: design.id, profileId: profile.id },
    include: designPassportInclude,
    orderBy: { createdAt: 'desc' },
  });
  if (existing && ['pending_verification', 'verified', 'active'].includes(existing.status)) {
    return serializeOwnerDesignPassport(existing);
  }

  const passportCode = await getAllocateDesignPassportCode(prisma);
  const verifySlug = slugForCode(passportCode);
  const qrPayload = verifyUrlFor(passportCode);

  await prisma.$transaction(async (tx) => {
    const passport = await tx.designPassport.create({
      data: {
        passportCode,
        designId: design.id,
        profileId: profile.id,
        status: 'pending_verification',
        verifySlug,
        qrPayload,
        checks: {
          create: DESIGN_CHECKS.map((check) => ({
            checkKey: check.checkKey,
            label: check.label,
          })),
        },
        events: {
          create: {
            eventType: 'submitted',
            stage: 'verification',
            title: 'Passport submitted for verification',
            effectiveAt: new Date(),
            public: true,
          },
        },
      },
    });
    await enqueueOutbox(tx, {
      aggregateType: 'design_passport',
      aggregateId: passport.id,
      eventType: 'studio.passport.requested',
      payload: {
        passportId: passport.id,
        passportScope: 'design',
        profileId: profile.id,
        designId: design.id,
        code: passportCode,
      },
    });
    await enqueueOutbox(tx, {
      aggregateType: 'design_passport',
      aggregateId: passport.id,
      eventType: 'studio.verification.requested',
      payload: {
        verificationType: 'design_passport',
        subjectRef: passport.id,
        profileId: profile.id,
        passportCode,
      },
    });
  });

  const created = await prisma.designPassport.findUniqueOrThrow({
    where: { passportCode },
    include: designPassportInclude,
  });
  return serializeOwnerDesignPassport(created);
}

export async function getDesignPassport(
  prisma: PrismaClient,
  user: AuthenticatedUser,
  passportId: string,
) {
  const profile = await ensureOwnedProfile(prisma, user);
  const passport = await prisma.designPassport.findFirst({
    where: { id: passportId, profileId: profile.id },
    include: designPassportInclude,
  });
  if (!passport) throw new HttpError(404, 'PASSPORT_NOT_FOUND', 'Passport was not found');
  return serializeOwnerDesignPassport(passport);
}

export async function getDesignPassportShare(
  prisma: PrismaClient,
  user: AuthenticatedUser,
  passportId: string,
) {
  const profile = await ensureOwnedProfile(prisma, user);
  const passport = await prisma.designPassport.findFirst({
    where: { id: passportId, profileId: profile.id },
    include: designPassportInclude,
  });
  if (!passport) throw new HttpError(404, 'PASSPORT_NOT_FOUND', 'Passport was not found');
  return {
    passportCode: passport.passportCode,
    verifySlug: passport.verifySlug,
    verifyUrl: verifyUrlFor(passport.passportCode),
    qrPayload: passport.qrPayload,
    status: passport.status,
    issuedAt: passport.issuedAt,
    verifiedAt: passport.verifiedAt,
  };
}

// ---------------------------------------------------------------------------
// Cross-service verification decisions & moderation
// ---------------------------------------------------------------------------

export interface AdminPassportDecisionInput {
  verificationType: 'design_passport' | 'designer_passport';
  subjectRef: string;
  passportCode?: string;
  approved: boolean;
  decisionRef: string;
  note?: string;
  decidedBySubject?: string;
}

export async function applyAdminPassportDecision(
  prisma: PrismaClient,
  input: AdminPassportDecisionInput,
): Promise<boolean> {
  if (input.verificationType === 'designer_passport') {
    return prisma.$transaction(async (tx) => {
      const passport =
        (isUuid(input.subjectRef)
          ? await tx.designerPassport.findUnique({ where: { id: input.subjectRef } })
          : null) ??
        (await tx.designerPassport.findUnique({
          where: { passportCode: input.passportCode ?? input.subjectRef },
        }));
      if (!passport) return false;
      if (input.approved) {
        if (passport.status === 'active') return true;
        const now = new Date();
        const nextReviewAt = new Date(now.getTime() + 365 * 24 * 60 * 60 * 1000);
        const next = await tx.designerPassport.update({
          where: { id: passport.id },
          data: {
            status: 'active',
            issuedAt: passport.issuedAt ?? now,
            verifiedAt: now,
            nextReviewAt,
            contentVersion: { increment: 1 },
          },
        });
        await tx.designerVerificationCheck.updateMany({
          where: { designerPassportId: passport.id },
          data: { verified: true, verifiedAt: now, expiresAt: nextReviewAt },
        });
        await recordPassportEvent(tx, passport.id, {
          eventType: 'verified',
          stage: 'verification',
          title: 'Designer passport verified',
          description: input.note ?? null,
          recordedBy: input.decidedBySubject ?? null,
        });
        await enqueueOutbox(tx, {
          aggregateType: 'designer_passport',
          aggregateId: passport.id,
          aggregateVersion: next.contentVersion,
          eventType: 'studio.passport.issued',
          payload: {
            passportId: passport.id,
            passportCode: passport.passportCode,
            passportScope: 'designer',
            state: 'active',
          },
          catalogEntity: { entityType: 'passport', state: 'active', version: next.contentVersion },
        });
      } else {
        await tx.designerPassport.update({
          where: { id: passport.id },
          data: { status: 'draft', contentVersion: { increment: 1 } },
        });
        await recordPassportEvent(tx, passport.id, {
          eventType: 'verification_rejected',
          stage: 'verification',
          title: 'Designer passport verification rejected',
          description: input.note ?? null,
          public: false,
          recordedBy: input.decidedBySubject ?? null,
        });
      }
      return true;
    });
  }

  return prisma.$transaction(async (tx) => {
    const passport =
      (isUuid(input.subjectRef)
        ? await tx.designPassport.findUnique({ where: { id: input.subjectRef } })
        : null) ??
      (await tx.designPassport.findUnique({
        where: { passportCode: input.passportCode ?? input.subjectRef },
      }));
    if (!passport) return false;
    if (input.approved) {
      if (passport.status === 'verified') return true;
      const now = new Date();
      const nextReviewAt = new Date(now.getTime() + 365 * 24 * 60 * 60 * 1000);
      const next = await tx.designPassport.update({
        where: { id: passport.id },
        data: {
          status: 'verified',
          issuedAt: passport.issuedAt ?? now,
          verifiedAt: now,
          nextReviewAt,
          contentVersion: { increment: 1 },
        },
      });
      await tx.passportVerificationCheck.updateMany({
        where: { passportId: passport.id },
        data: { verified: true, verifiedAt: now, verifiedBy: input.decidedBySubject ?? null },
      });
      await recordPassportEvent(tx, passport.id, {
        eventType: 'verified',
        stage: 'verification',
        title: 'Digital Design Passport verified',
        description: input.note ?? null,
        recordedBy: input.decidedBySubject ?? null,
      });
      const signed = await tx.designPassport.findUniqueOrThrow({
        where: { id: passport.id },
        include: designPassportInclude,
      });
      const attestation = await signCurrentDesignPassport(tx, signed);
      await enqueueOutbox(tx, {
        aggregateType: 'design_passport',
        aggregateId: passport.id,
        aggregateVersion: next.contentVersion,
        eventType: 'studio.passport.issued',
        payload: {
          passportId: passport.id,
          passportCode: passport.passportCode,
          passportScope: 'design',
          state: 'verified',
          attestationVersion: attestation.payloadVersion,
        },
        catalogEntity: { entityType: 'passport', state: 'verified', version: next.contentVersion },
      });
    } else {
      await tx.designPassport.update({
        where: { id: passport.id },
        data: { status: 'draft', contentVersion: { increment: 1 } },
      });
      await recordPassportEvent(tx, passport.id, {
        eventType: 'verification_rejected',
        stage: 'verification',
        title: 'Passport verification rejected',
        description: input.note ?? null,
        public: false,
        recordedBy: input.decidedBySubject ?? null,
      });
    }
    return true;
  });
}

/** Admin moderation takedown revokes a design or designer passport and removes it from the catalog. */
export async function revokePassportForTakedown(
  prisma: PrismaClient,
  passportIdOrCode: string,
  reason: string,
  actorSubject: string | null,
): Promise<boolean> {
  return prisma.$transaction(async (tx) => {
    const designPassport =
      (isUuid(passportIdOrCode)
        ? await tx.designPassport.findUnique({ where: { id: passportIdOrCode } })
        : null) ??
      (await tx.designPassport.findUnique({ where: { passportCode: passportIdOrCode } }));
    if (designPassport) {
      if (designPassport.status === 'revoked') return true;
      const now = new Date();
      const next = await tx.designPassport.update({
        where: { id: designPassport.id },
        data: {
          status: 'revoked',
          revokedAt: now,
          revokeReason: reason,
          contentVersion: { increment: 1 },
        },
      });
      await recordPassportEvent(tx, designPassport.id, {
        eventType: 'revoked',
        stage: 'moderation',
        title: 'Passport revoked',
        description: reason,
        recordedBy: actorSubject,
      });
      await enqueueOutbox(tx, {
        aggregateType: 'design_passport',
        aggregateId: designPassport.id,
        aggregateVersion: next.contentVersion,
        eventType: 'studio.passport.revoked',
        payload: {
          passportId: designPassport.id,
          passportCode: designPassport.passportCode,
          passportScope: 'design',
          state: 'revoked',
          reason,
        },
        catalogEntity: { entityType: 'passport', state: 'revoked', version: next.contentVersion },
      });
      return true;
    }
    const designerPassport =
      (isUuid(passportIdOrCode)
        ? await tx.designerPassport.findUnique({ where: { id: passportIdOrCode } })
        : null) ??
      (await tx.designerPassport.findUnique({ where: { passportCode: passportIdOrCode } }));
    if (!designerPassport) return false;
    if (designerPassport.status === 'revoked') return true;
    const now = new Date();
    const next = await tx.designerPassport.update({
      where: { id: designerPassport.id },
      data: {
        status: 'revoked',
        revokedAt: now,
        revokeReason: reason,
        contentVersion: { increment: 1 },
      },
    });
    await enqueueOutbox(tx, {
      aggregateType: 'designer_passport',
      aggregateId: designerPassport.id,
      aggregateVersion: next.contentVersion,
      eventType: 'studio.passport.revoked',
      payload: {
        passportId: designerPassport.id,
        passportCode: designerPassport.passportCode,
        passportScope: 'designer',
        state: 'revoked',
        reason,
      },
      catalogEntity: { entityType: 'passport', state: 'revoked', version: next.contentVersion },
    });
    return true;
  });
}

export { ATTESTATION_PAYLOAD_VERSION, buildDesignPassportPublicSnapshot };
