import {
  DOMAIN_EVENT_TYPES,
  publicationSubmittedPayloadSchema,
} from '@adorzia/event-contracts';
import type { AuthenticatedUser } from '@adorzia/types';
import type { Prisma, PrismaClient } from '#prisma-client';

import { enqueueOutbox } from '../../../events/outbox.js';
import { fetchStudioInternal } from '../../../infrastructure/serviceClient.js';
import { HttpError } from '../../../utils/http.js';
import type { PageRequest } from '../../shared/http.js';
import type { PublicationSignoffDecisionInput } from '../presentation/publicationSignoff.validators.js';

type PublicationSubmittedPayload = ReturnType<typeof publicationSubmittedPayloadSchema.parse>;

interface StudioReviewPackage {
  id: string;
  slug: string;
  title: string;
  kind: string;
  description: string | null;
  tags: string[];
  brandOrgId: string | null;
  coverImageUrl: string | null;
  status: string;
  currentRevision: number;
  profile: { id: string; publicSlug: string; displayName: string; verificationStatus: string };
  designs: Record<string, unknown>[];
  attributions: { name: string; role: string; creditLabel: string; publicCredit: boolean }[];
}

/**
 * Creates (or refreshes) a brand sign-off request for a submitted publication revision
 * that requires the brand gate. Review packages are pulled from Studio's internal API.
 */
export async function ingestPublicationSubmission(
  prisma: PrismaClient,
  payload: PublicationSubmittedPayload,
  sourceEventId?: string,
): Promise<{ id: string; created: boolean } | null> {
  const parsed = publicationSubmittedPayloadSchema.parse(payload);
  const brandOrgId = parsed.brandOrgId;
  if (!brandOrgId) return null;
  const brandGate = parsed.gates.find((gate) => gate.gate === 'brand');
  if (brandGate && !brandGate.required) return null;

  const reviewPackage = await fetchStudioInternal<StudioReviewPackage>(
    `/internal/v1/publications/${encodeURIComponent(parsed.publicationId)}/review-package`,
  );

  const existing = await prisma.publicationSignoffRequest.findUnique({
    where: {
      publicationId_revision: {
        publicationId: parsed.publicationId,
        revision: parsed.revision,
      },
    },
  });
  if (existing) {
    await prisma.publicationSignoffRequest.update({
      where: { id: existing.id },
      data: {
        brandOrgId,
        title: reviewPackage.title,
        slug: reviewPackage.slug,
        designerName: reviewPackage.profile.displayName,
        reviewPackage: reviewPackage as unknown as Prisma.InputJsonValue,
      },
    });
    return { id: existing.id, created: false };
  }

  const created = await prisma.publicationSignoffRequest.create({
    data: {
      publicationId: parsed.publicationId,
      revision: parsed.revision,
      brandOrgId,
      title: reviewPackage.title,
      slug: reviewPackage.slug,
      designerName: reviewPackage.profile.displayName,
      reviewPackage: reviewPackage as unknown as Prisma.InputJsonValue,
      status: 'pending',
      sourceEventId: sourceEventId ?? null,
    },
    select: { id: true },
  });
  return { id: created.id, created: true };
}

export async function listPublicationSignoffs(
  prisma: PrismaClient,
  brandOrgId: string,
  page: PageRequest,
  filters: { status?: string },
) {
  const where: Prisma.PublicationSignoffRequestWhereInput = {
    brandOrgId,
    ...(filters.status ? { status: filters.status as never } : {}),
  };
  const [items, total] = await Promise.all([
    prisma.publicationSignoffRequest.findMany({
      where,
      orderBy: [{ createdAt: 'desc' }, { id: 'asc' }],
      skip: page.skip,
      take: page.take,
      include: { signoffs: { orderBy: { createdAt: 'desc' }, take: 1 } },
    }),
    prisma.publicationSignoffRequest.count({ where }),
  ]);
  return { items, total };
}

export async function getPublicationSignoff(prisma: PrismaClient, brandOrgId: string, requestId: string) {
  const request = await prisma.publicationSignoffRequest.findFirst({
    where: { id: requestId, brandOrgId },
    include: { signoffs: { orderBy: { createdAt: 'desc' } } },
  });
  if (!request) {
    throw new HttpError(404, 'PUBLICATION_SIGNOFF_NOT_FOUND', 'Publication sign-off request was not found');
  }
  return request;
}

/** Records the brand decision and emits `brands.publication.signoff-granted|declined` for Studio. */
export async function decidePublicationSignoff(
  prisma: PrismaClient,
  user: AuthenticatedUser,
  brandOrgId: string,
  requestId: string,
  input: PublicationSignoffDecisionInput,
) {
  return prisma.$transaction(async (tx) => {
    const request = await tx.publicationSignoffRequest.findFirst({
      where: { id: requestId, brandOrgId },
    });
    if (!request) {
      throw new HttpError(404, 'PUBLICATION_SIGNOFF_NOT_FOUND', 'Publication sign-off request was not found');
    }
    if (input.decisionRef) {
      const existing = await tx.publicationSignoff.findUnique({
        where: { decisionRef: input.decisionRef },
      });
      if (existing) {
        if (existing.requestId !== request.id) {
          throw new HttpError(409, 'DECISION_REF_CONFLICT', 'decisionRef is already used by another request');
        }
        return { request, signoff: existing, replay: true };
      }
    }
    if (request.status !== 'pending') {
      throw new HttpError(409, 'PUBLICATION_SIGNOFF_ALREADY_DECIDED', 'Publication sign-off has already been decided', {
        status: request.status,
      });
    }

    const decisionRef = input.decisionRef ?? `ads_${crypto.randomUUID()}`;
    const now = new Date();
    const signoff = await tx.publicationSignoff.create({
      data: {
        requestId: request.id,
        publicationId: request.publicationId,
        revision: request.revision,
        brandOrgId: request.brandOrgId,
        decision: input.decision,
        note: input.note ?? null,
        decisionRef,
        decidedBySubject: user.subject,
      },
    });
    const updated = await tx.publicationSignoffRequest.update({
      where: { id: request.id },
      data: {
        status: input.decision,
        decidedAt: now,
        decidedBySubject: user.subject,
      },
    });
    await enqueueOutbox(tx, {
      aggregateType: 'publication_signoff_request',
      aggregateId: updated.id,
      aggregateVersion: updated.revision,
      eventType:
        input.decision === 'granted'
          ? DOMAIN_EVENT_TYPES.publicationSignoffGranted
          : DOMAIN_EVENT_TYPES.publicationSignoffDeclined,
      payload: {
        publicationId: updated.publicationId,
        revision: updated.revision,
        brandOrgId: updated.brandOrgId,
        decision: input.decision,
        decisionRef,
        ...(input.note !== undefined ? { note: input.note } : {}),
      },
    });
    return { request: updated, signoff, replay: false };
  });
}

