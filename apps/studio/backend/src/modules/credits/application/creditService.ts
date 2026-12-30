import { randomBytes } from 'node:crypto';

import {
  Prisma,
  type CreativeCredit,
  type CreditEvent,
  type PrismaClient,
} from '#prisma-client';
import type { AuthenticatedUser } from '@adorzia/types';

import { enqueueOutbox, type OutboxTransaction } from '../../../events/outbox.js';
import { HttpError } from '../../../utils/http.js';
import { type PageRequest } from '../../shared/http.js';
import { assertCanManageProfile, ensureOwnedProfile } from '../../shared/profileOwner.js';
import {
  isCreditDisputable,
  isCreditEditable,
  isCreditPublic,
  isCreditSubmittable,
  isCreditWithdrawable,
} from '../domain/creditLifecycle.js';
import type { CreateCreditInput, UpdateCreditInput } from '../presentation/credit.validators.js';

type CreditWithEvents = CreativeCredit & { events: CreditEvent[] };

const creditInclude = { events: { orderBy: { occurredAt: 'asc' as const } } };

function jsonValue(value: unknown): Prisma.InputJsonValue | typeof Prisma.DbNull {
  if (value === null || value === undefined) return Prisma.DbNull;
  return value as Prisma.InputJsonValue;
}

export function serializeOwnerCredit(credit: CreditWithEvents) {
  return {
    id: credit.id,
    creditCode: credit.creditCode,
    profileId: credit.profileId,
    brandId: credit.brandId,
    brandName: credit.brandName,
    title: credit.title,
    category: credit.category,
    roles: credit.roles,
    summary: credit.summary,
    contribution: credit.contribution,
    responsibilities: credit.responsibilities,
    collaborators: credit.collaborators,
    season: credit.season,
    year: credit.year,
    releaseDate: credit.releaseDate,
    issuingOrganization: credit.issuingOrganization,
    designId: credit.designId,
    publicationId: credit.publicationId,
    collectionId: credit.collectionId,
    passportId: credit.passportId,
    status: credit.status,
    submittedAt: credit.submittedAt,
    brandConfirmedAt: credit.brandConfirmedAt,
    verifiedAt: credit.verifiedAt,
    disputeReason: credit.disputeReason,
    createdAt: credit.createdAt,
    updatedAt: credit.updatedAt,
    events: credit.events.map((event) => ({
      id: event.id,
      fromStatus: event.fromStatus,
      toStatus: event.toStatus,
      actorType: event.actorType,
      note: event.note,
      occurredAt: event.occurredAt,
    })),
  };
}

async function allocateCreditCode(prisma: PrismaClient): Promise<string> {
  const year = new Date().getFullYear();
  for (let attempt = 0; attempt < 10; attempt += 1) {
    const suffix = randomBytes(4).toString('hex').toUpperCase();
    const code = `ADC-${year}-${suffix}`;
    const existing = await prisma.creativeCredit.findUnique({
      where: { creditCode: code },
      select: { id: true },
    });
    if (!existing) return code;
  }
  return `ADC-${year}-${randomBytes(6).toString('hex').toUpperCase()}`;
}

async function recordCreditEvent(
  tx: OutboxTransaction,
  creditId: string,
  fromStatus: string | null,
  toStatus: string,
  actorType: string,
  actorSubject: string | null,
  note: string | null,
): Promise<void> {
  await tx.creditEvent.create({
    data: {
      creditId,
      fromStatus: fromStatus as never,
      toStatus: toStatus as never,
      actorType,
      actorSubject,
      note,
    },
  });
}

async function assertOwnedReference(
  prisma: PrismaClient,
  profileId: string,
  entity: 'design' | 'publication' | 'collection' | 'passport',
  id: string | null | undefined,
): Promise<void> {
  if (!id) return;
  const owned =
    entity === 'design'
      ? await prisma.design.findFirst({ where: { id, profileId, deletedAt: null }, select: { id: true } })
      : entity === 'publication'
        ? await prisma.publication.findFirst({ where: { id, profileId, deletedAt: null }, select: { id: true } })
        : entity === 'collection'
          ? await prisma.collection.findFirst({ where: { id, profileId, deletedAt: null }, select: { id: true } })
          : await prisma.designPassport.findFirst({ where: { id, profileId }, select: { id: true } });
  if (!owned) {
    throw new HttpError(422, 'INVALID_CREDIT_REFERENCE', `Referenced ${entity} was not found in your workspace`);
  }
}

async function loadOwnerCredit(
  prisma: PrismaClient,
  profileId: string,
  creditId: string,
): Promise<CreditWithEvents> {
  const credit = await prisma.creativeCredit.findFirst({
    where: { id: creditId, profileId },
    include: creditInclude,
  });
  if (!credit) throw new HttpError(404, 'CREDIT_NOT_FOUND', 'Credit was not found');
  return credit;
}

export async function listCredits(
  prisma: PrismaClient,
  user: AuthenticatedUser,
  page: PageRequest,
  filters: { status?: string },
) {
  const profile = await ensureOwnedProfile(prisma, user);
  const where: Prisma.CreativeCreditWhereInput = {
    profileId: profile.id,
    ...(filters.status ? { status: filters.status as never } : {}),
  };
  const [total, rows] = await Promise.all([
    prisma.creativeCredit.count({ where }),
    prisma.creativeCredit.findMany({
      where,
      include: creditInclude,
      orderBy: { updatedAt: 'desc' },
      skip: page.skip,
      take: page.take,
    }),
  ]);
  return { items: rows.map(serializeOwnerCredit), total };
}

export async function getCredit(prisma: PrismaClient, user: AuthenticatedUser, creditId: string) {
  const profile = await ensureOwnedProfile(prisma, user);
  const credit = await loadOwnerCredit(prisma, profile.id, creditId);
  return serializeOwnerCredit(credit);
}

export async function createCredit(
  prisma: PrismaClient,
  user: AuthenticatedUser,
  input: CreateCreditInput,
) {
  const profile = await ensureOwnedProfile(prisma, user);
  await assertCanManageProfile(prisma, user, profile);
  await assertOwnedReference(prisma, profile.id, 'design', input.designId);
  await assertOwnedReference(prisma, profile.id, 'publication', input.publicationId);
  await assertOwnedReference(prisma, profile.id, 'collection', input.collectionId);
  await assertOwnedReference(prisma, profile.id, 'passport', input.passportId);
  const creditCode = await allocateCreditCode(prisma);

  const created = await prisma.$transaction(async (tx) => {
    const credit = await tx.creativeCredit.create({
      data: {
        creditCode,
        profileId: profile.id,
        brandId: input.brandId ?? null,
        brandName: input.brandName ?? null,
        title: input.title,
        category: input.category ?? null,
        roles: jsonValue(input.roles ?? null),
        summary: input.summary ?? null,
        contribution: input.contribution ?? null,
        responsibilities: jsonValue(input.responsibilities ?? null),
        collaborators: jsonValue(input.collaborators ?? null),
        season: input.season ?? null,
        year: input.year ?? null,
        releaseDate: input.releaseDate ? new Date(input.releaseDate) : null,
        issuingOrganization: input.issuingOrganization ?? null,
        designId: input.designId ?? null,
        publicationId: input.publicationId ?? null,
        collectionId: input.collectionId ?? null,
        passportId: input.passportId ?? null,
        status: 'draft',
      },
      include: creditInclude,
    });
    await recordCreditEvent(tx, credit.id, null, 'draft', 'owner', user.subject ?? null, 'credit created');
    return credit;
  });
  return serializeOwnerCredit(created);
}

export async function updateCredit(
  prisma: PrismaClient,
  user: AuthenticatedUser,
  creditId: string,
  input: UpdateCreditInput,
) {
  const profile = await ensureOwnedProfile(prisma, user);
  await assertCanManageProfile(prisma, user, profile);
  const existing = await loadOwnerCredit(prisma, profile.id, creditId);
  if (!isCreditEditable(existing.status)) {
    throw new HttpError(409, 'CREDIT_NOT_EDITABLE', 'Credit can only be edited in draft or rejected state', {
      status: existing.status,
    });
  }
  if (input.designId !== undefined) await assertOwnedReference(prisma, profile.id, 'design', input.designId);
  if (input.publicationId !== undefined) await assertOwnedReference(prisma, profile.id, 'publication', input.publicationId);
  if (input.collectionId !== undefined) await assertOwnedReference(prisma, profile.id, 'collection', input.collectionId);
  if (input.passportId !== undefined) await assertOwnedReference(prisma, profile.id, 'passport', input.passportId);

  const data: Prisma.CreativeCreditUpdateInput = {};
  for (const field of [
    'brandId',
    'brandName',
    'title',
    'category',
    'summary',
    'contribution',
    'season',
    'year',
    'issuingOrganization',
    'designId',
    'publicationId',
    'collectionId',
    'passportId',
  ] as const) {
    if (input[field] !== undefined) (data as Record<string, unknown>)[field] = input[field];
  }
  if (input.releaseDate !== undefined) {
    data.releaseDate = input.releaseDate ? new Date(input.releaseDate) : null;
  }
  if (input.roles !== undefined) data.roles = jsonValue(input.roles);
  if (input.responsibilities !== undefined) data.responsibilities = jsonValue(input.responsibilities);
  if (input.collaborators !== undefined) data.collaborators = jsonValue(input.collaborators);

  const updated = await prisma.creativeCredit.update({
    where: { id: existing.id },
    data,
    include: creditInclude,
  });
  return serializeOwnerCredit(updated);
}

export async function submitCredit(prisma: PrismaClient, user: AuthenticatedUser, creditId: string) {
  const profile = await ensureOwnedProfile(prisma, user);
  await assertCanManageProfile(prisma, user, profile);
  const existing = await loadOwnerCredit(prisma, profile.id, creditId);
  if (!isCreditSubmittable(existing.status)) {
    throw new HttpError(409, 'CREDIT_NOT_SUBMITTABLE', 'Credit cannot be submitted from its current state', {
      status: existing.status,
    });
  }
  const hasBrand = Boolean(existing.brandId);
  const nextStatus = hasBrand ? 'awaiting_brand_confirmation' : 'submitted';
  const now = new Date();

  const updated = await prisma.$transaction(async (tx) => {
    const next = await tx.creativeCredit.update({
      where: { id: existing.id },
      data: { status: nextStatus, submittedAt: now, disputeReason: null },
      include: creditInclude,
    });
    await recordCreditEvent(tx, next.id, existing.status, nextStatus, 'owner', user.subject ?? null, null);
    await enqueueOutbox(tx, {
      aggregateType: 'credit',
      aggregateId: next.id,
      eventType: 'studio.credit.submitted',
      payload: {
        creditId: next.id,
        creditCode: next.creditCode,
        profileId: profile.id,
        brandOrgId: next.brandId,
        brandName: next.brandName ?? undefined,
        title: next.title,
        status: nextStatus,
      },
    });
    return next;
  });
  return serializeOwnerCredit(updated);
}

export async function disputeCredit(
  prisma: PrismaClient,
  user: AuthenticatedUser,
  creditId: string,
  reason: string,
  note?: string,
) {
  const profile = await ensureOwnedProfile(prisma, user);
  await assertCanManageProfile(prisma, user, profile);
  const existing = await loadOwnerCredit(prisma, profile.id, creditId);
  if (!isCreditDisputable(existing.status)) {
    throw new HttpError(409, 'CREDIT_NOT_DISPUTABLE', 'Credit cannot be disputed from its current state', {
      status: existing.status,
    });
  }
  const wasPublic = isCreditPublic(existing.status);

  const updated = await prisma.$transaction(async (tx) => {
    const next = await tx.creativeCredit.update({
      where: { id: existing.id },
      data: { status: 'disputed', disputeReason: reason },
      include: creditInclude,
    });
    await recordCreditEvent(tx, next.id, existing.status, 'disputed', 'owner', user.subject ?? null, note ?? reason);
    await enqueueOutbox(tx, {
      aggregateType: 'credit',
      aggregateId: next.id,
      eventType: 'studio.credit.disputed',
      payload: {
        creditId: next.id,
        profileId: profile.id,
        passportId: next.passportId,
        state: 'disputed',
        note: reason,
      },
      ...(wasPublic
        ? { catalogEntity: { entityType: 'credit', state: 'disputed' } }
        : {}),
    });
    return next;
  });
  return serializeOwnerCredit(updated);
}

export async function withdrawCredit(prisma: PrismaClient, user: AuthenticatedUser, creditId: string) {
  const profile = await ensureOwnedProfile(prisma, user);
  await assertCanManageProfile(prisma, user, profile);
  const existing = await loadOwnerCredit(prisma, profile.id, creditId);
  if (!isCreditWithdrawable(existing.status)) {
    throw new HttpError(409, 'CREDIT_NOT_WITHDRAWABLE', 'Credit cannot be withdrawn from its current state', {
      status: existing.status,
    });
  }

  const updated = await prisma.$transaction(async (tx) => {
    const next = await tx.creativeCredit.update({
      where: { id: existing.id },
      data: { status: 'withdrawn' },
      include: creditInclude,
    });
    await recordCreditEvent(tx, next.id, existing.status, 'withdrawn', 'owner', user.subject ?? null, null);
    return next;
  });
  return serializeOwnerCredit(updated);
}

// ---------------------------------------------------------------------------
// Cross-service decision handlers (called from the Studio event consumer)
// ---------------------------------------------------------------------------

/** Brands approved the credit's brand association: hand it to Admin verification. */
export async function applyBrandConfirmation(
  prisma: PrismaClient,
  input: { creditId: string; decisionRef: string; note?: string },
): Promise<boolean> {
  return prisma.$transaction(async (tx) => {
    const credit = await tx.creativeCredit.findUnique({ where: { id: input.creditId } });
    if (!credit) return false;
    if (credit.status !== 'awaiting_brand_confirmation') return false;
    const now = new Date();
    const next = await tx.creativeCredit.update({
      where: { id: credit.id },
      data: { status: 'under_review', brandConfirmedAt: now },
    });
    await recordCreditEvent(
      tx,
      next.id,
      credit.status,
      'under_review',
      'brands',
      null,
      `brand confirmation ${input.decisionRef}${input.note ? `: ${input.note}` : ''}`,
    );
    await enqueueOutbox(tx, {
      aggregateType: 'credit',
      aggregateId: next.id,
      eventType: 'studio.credit.under-review',
      payload: {
        creditId: next.id,
        creditCode: next.creditCode,
        profileId: next.profileId,
        brandOrgId: next.brandId,
        brandName: next.brandName ?? undefined,
        title: next.title,
        status: 'under_review',
      },
    });
    return true;
  });
}

export async function applyBrandDecline(
  prisma: PrismaClient,
  input: { creditId: string; decisionRef: string; note?: string },
): Promise<boolean> {
  return prisma.$transaction(async (tx) => {
    const credit = await tx.creativeCredit.findUnique({ where: { id: input.creditId } });
    if (!credit) return false;
    if (credit.status !== 'awaiting_brand_confirmation') return false;
    await tx.creativeCredit.update({
      where: { id: credit.id },
      data: { status: 'rejected', disputeReason: input.note ?? 'Brand declined the credit confirmation' },
    });
    await recordCreditEvent(
      tx,
      credit.id,
      credit.status,
      'rejected',
      'brands',
      null,
      `brand declined ${input.decisionRef}${input.note ? `: ${input.note}` : ''}`,
    );
    return true;
  });
}

/** Admin verification decision for a credit under review. */
export async function applyAdminCreditDecision(
  prisma: PrismaClient,
  input: { creditId: string; approved: boolean; decisionRef: string; note?: string; decidedBySubject?: string },
): Promise<{ applied: boolean; status?: string }> {
  return prisma.$transaction(async (tx) => {
    const credit = await tx.creativeCredit.findUnique({ where: { id: input.creditId } });
    if (!credit) return { applied: false };
    if (credit.status !== 'under_review' && credit.status !== 'submitted') return { applied: false };
    const nextStatus = input.approved ? 'verified' : 'rejected';
    const now = new Date();
    const next = await tx.creativeCredit.update({
      where: { id: credit.id },
      data: {
        status: nextStatus,
        ...(input.approved ? { verifiedAt: now } : {}),
        ...(input.approved ? {} : { disputeReason: input.note ?? 'Verification rejected by Admin' }),
      },
    });
    await recordCreditEvent(
      tx,
      next.id,
      credit.status,
      nextStatus,
      'admin',
      input.decidedBySubject ?? null,
      `verification ${input.decisionRef}${input.note ? `: ${input.note}` : ''}`,
    );
    if (input.approved) {
      await enqueueOutbox(tx, {
        aggregateType: 'credit',
        aggregateId: next.id,
        eventType: 'studio.credit.verified',
        payload: {
          creditId: next.id,
          profileId: next.profileId,
          passportId: next.passportId,
          state: 'verified',
        },
        catalogEntity: { entityType: 'credit', state: 'verified' },
      });
    }
    return { applied: true, status: nextStatus };
  });
}

/** Admin moderation takedown revokes a verified credit and removes it from the public catalog. */
export async function revokeCreditForTakedown(
  prisma: PrismaClient,
  creditId: string,
  reason: string,
  actorSubject: string | null,
): Promise<boolean> {
  return prisma.$transaction(async (tx) => {
    const credit = await tx.creativeCredit.findUnique({ where: { id: creditId } });
    if (!credit) return false;
    if (credit.status === 'withdrawn' || credit.status === 'rejected') return true;
    const wasPublic = isCreditPublic(credit.status);
    await tx.creativeCredit.update({
      where: { id: credit.id },
      data: { status: 'withdrawn', disputeReason: reason },
    });
    await recordCreditEvent(tx, credit.id, credit.status, 'withdrawn', 'admin', actorSubject, reason);
    await enqueueOutbox(tx, {
      aggregateType: 'credit',
      aggregateId: credit.id,
      eventType: 'studio.credit.revoked',
      payload: { creditId: credit.id, profileId: credit.profileId, passportId: credit.passportId, state: 'revoked', note: reason },
      ...(wasPublic ? { catalogEntity: { entityType: 'credit', state: 'revoked' } } : {}),
    });
    return true;
  });
}
