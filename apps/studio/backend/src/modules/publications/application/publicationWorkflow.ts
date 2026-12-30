import type {
  DesignerProfile,
  Prisma,
  PrismaClient,
  Publication,
  PublicationAttribution,
  PublicationDesign,
  PublicationFeedback,
  PublicationGate,
  PublicationTransition,
  Design,
  DesignMedia,
  Collection,
} from '#prisma-client';

import { enqueueOutbox, type OutboxTransaction } from '../../../events/outbox.js';
import type {
  GateStateValue,
  GateTypeValue,
  PublicationStatusValue,
} from '../domain/publicationLifecycle.js';
import { evaluatePublicationGates, nextStatusOnApproval } from '../domain/publicationLifecycle.js';

export const publicationInclude = {
  designs: { orderBy: { position: 'asc' as const }, include: { design: { include: { media: { orderBy: { position: 'asc' as const } } } } } },
  attributions: { orderBy: { position: 'asc' as const } },
  gates: true,
  feedback: { orderBy: { createdAt: 'asc' as const } },
  transitions: { orderBy: { occurredAt: 'asc' as const } },
  revisions: { orderBy: { revisionNo: 'desc' as const }, select: { revisionNo: true, createdAt: true, createdBySubject: true } },
  profile: true,
  collection: true,
} satisfies Prisma.PublicationInclude;

export type PublicationWithRelations = Publication & {
  designs: (PublicationDesign & { design: Design & { media: DesignMedia[] } })[];
  attributions: PublicationAttribution[];
  gates: PublicationGate[];
  feedback: PublicationFeedback[];
  transitions: PublicationTransition[];
  revisions?: { revisionNo: number; createdAt: Date; createdBySubject: string }[];
  profile: DesignerProfile;
  collection: Collection | null;
};

/** Owner/admin shape: includes reviewer feedback and gate details. Never returned publicly. */
export function serializeOwnerPublication(pub: PublicationWithRelations) {
  return {
    id: pub.id,
    profileId: pub.profileId,
    slug: pub.slug,
    title: pub.title,
    kind: pub.kind,
    collectionId: pub.collectionId,
    brandOrgId: pub.brandOrgId,
    description: pub.description,
    tags: pub.tags,
    coverMediaId: pub.coverMediaId,
    status: pub.status,
    currentRevision: pub.currentRevision,
    submittedAt: pub.submittedAt,
    approvedAt: pub.approvedAt,
    scheduledFor: pub.scheduledFor,
    publishedAt: pub.publishedAt,
    unpublishedAt: pub.unpublishedAt,
    contentVersion: pub.contentVersion,
    createdAt: pub.createdAt,
    updatedAt: pub.updatedAt,
    designIds: pub.designs.map((link) => link.designId),
    designs: pub.designs.map((link) => ({
      id: link.design.id,
      slug: link.design.slug,
      title: link.design.title,
      visibility: link.design.visibility,
      position: link.position,
    })),
    attributions: pub.attributions.map((row) => ({
      id: row.id,
      name: row.name,
      role: row.role,
      creditLabel: row.creditLabel,
      publicCredit: row.publicCredit,
      contributorProfileId: row.contributorProfileId,
      position: row.position,
    })),
    gates: pub.gates
      .slice()
      .sort((a, b) => a.gate.localeCompare(b.gate))
      .map((gate) => ({
        gate: gate.gate,
        required: gate.required,
        state: gate.state,
        decidedAt: gate.decidedAt,
        note: gate.note,
      })),
    feedback: pub.feedback.map((row) => ({
      id: row.id,
      gate: row.gate,
      reviewerDisplay: row.reviewerDisplay,
      reviewerRole: row.reviewerRole,
      decision: row.decision,
      note: row.note,
      createdAt: row.createdAt,
    })),
    transitions: pub.transitions.map((row) => ({
      id: row.id,
      fromStatus: row.fromStatus,
      toStatus: row.toStatus,
      actorType: row.actorType,
      reason: row.reason,
      occurredAt: row.occurredAt,
    })),
    revisions: pub.revisions ?? [],
  };
}

async function recordTransition(
  tx: OutboxTransaction,
  publicationId: string,
  fromStatus: PublicationStatusValue | null,
  toStatus: PublicationStatusValue,
  actorType: string,
  actorSubject: string | null,
  reason: string | null,
): Promise<void> {
  await tx.publicationTransition.create({
    data: {
      publicationId,
      fromStatus: fromStatus as never,
      toStatus: toStatus as never,
      actorType,
      actorSubject,
      reason,
    },
  });
}

export async function emitPublicationPublished(
  tx: OutboxTransaction,
  pub: Pick<Publication, 'id' | 'slug' | 'profileId' | 'currentRevision' | 'contentVersion'>,
): Promise<void> {
  await enqueueOutbox(tx, {
    aggregateType: 'publication',
    aggregateId: pub.id,
    aggregateVersion: pub.contentVersion,
    eventType: 'studio.publication.published',
    payload: {
      publicationId: pub.id,
      slug: pub.slug,
      profileId: pub.profileId,
      revision: pub.currentRevision,
      version: pub.contentVersion,
      state: 'published',
    },
    catalogEntity: {
      entityType: 'publication',
      state: 'published',
      version: pub.contentVersion,
    },
  });
}

export interface GateDecisionInput {
  publicationId: string;
  revision: number;
  gate: GateTypeValue;
  decision: 'approve' | 'request_changes' | 'reject';
  decisionRef: string;
  note?: string;
  decidedBySubject?: string;
  reviewerDisplay?: string;
  reviewerRole?: string;
}

/**
 * Applies a gate decision received from Admin or Brands. Only Studio mutates the
 * publication state machine; the external service only owns its decision record.
 */
export async function applyPublicationGateDecision(
  prisma: PrismaClient,
  input: GateDecisionInput,
): Promise<{ applied: boolean; status?: string }> {
  return prisma.$transaction(async (tx) => {
    // The consumer prefetches events, so gate decisions can arrive concurrently.
    // Lock the publication row first to serialize decisions and finalize correctly.
    await tx.$queryRaw`SELECT id FROM publications WHERE id = CAST(${input.publicationId} AS uuid) FOR UPDATE`;
    const pub = await tx.publication.findUnique({
      where: { id: input.publicationId },
      include: { gates: true },
    });
    if (!pub || pub.deletedAt) return { applied: false };
    if (pub.currentRevision !== input.revision) return { applied: false };
    if (!['submitted', 'in_review'].includes(pub.status)) return { applied: false };

    const gate = pub.gates.find((row) => row.gate === input.gate);
    if (!gate || !gate.required) return { applied: false };
    if (gate.state !== 'pending') return { applied: false };

    const nextGateState: GateStateValue =
      input.decision === 'approve'
        ? 'approved'
        : input.decision === 'request_changes'
          ? 'changes_requested'
          : 'rejected';

    await tx.publicationGate.update({
      where: { id: gate.id },
      data: {
        state: nextGateState,
        externalRef: input.decisionRef,
        decidedAt: new Date(),
        decidedBySubject: input.decidedBySubject ?? null,
        note: input.note ?? null,
      },
    });
    await tx.publicationFeedback.create({
      data: {
        publicationId: pub.id,
        gate: input.gate,
        reviewerDisplay: input.reviewerDisplay ?? null,
        reviewerRole: input.reviewerRole ?? input.gate,
        decision: input.decision,
        note: input.note ?? null,
      },
    });

    const updatedGates = pub.gates.map((row) =>
      row.id === gate.id
        ? { gate: row.gate, required: row.required, state: nextGateState }
        : { gate: row.gate, required: row.required, state: row.state },
    );
    const evaluation = evaluatePublicationGates(updatedGates);

    if (evaluation.outcome === 'changes_requested') {
      await tx.publication.update({ where: { id: pub.id }, data: { status: 'changes_requested' } });
      await recordTransition(tx, pub.id, pub.status, 'changes_requested', 'gate', input.decidedBySubject ?? null, input.note ?? null);
      return { applied: true, status: 'changes_requested' };
    }
    if (evaluation.outcome === 'rejected') {
      await tx.publication.update({ where: { id: pub.id }, data: { status: 'rejected' } });
      await recordTransition(tx, pub.id, pub.status, 'rejected', 'gate', input.decidedBySubject ?? null, input.note ?? null);
      return { applied: true, status: 'rejected' };
    }
    if (evaluation.outcome === 'pending') {
      if (pub.status === 'submitted') {
        await tx.publication.update({ where: { id: pub.id }, data: { status: 'in_review' } });
        await recordTransition(tx, pub.id, 'submitted', 'in_review', 'gate', input.decidedBySubject ?? null, 'review started');
        return { applied: true, status: 'in_review' };
      }
      return { applied: true, status: pub.status };
    }

    // All required gates approved.
    const now = new Date();
    const targetStatus = nextStatusOnApproval(pub.scheduledFor, now);
    const next = await tx.publication.update({
      where: { id: pub.id },
      data: {
        status: targetStatus,
        approvedAt: now,
        ...(targetStatus === 'published' ? { publishedAt: now } : {}),
      },
    });
    await recordTransition(tx, pub.id, pub.status, 'approved', 'gate', input.decidedBySubject ?? null, 'all required gates approved');
    if (targetStatus === 'published') {
      await recordTransition(tx, pub.id, 'approved', 'published', 'system', null, 'auto-published after approval');
      await emitPublicationPublished(tx, next);
    } else {
      await recordTransition(tx, pub.id, 'approved', 'scheduled', 'system', null, 'scheduled for future publication');
    }
    return { applied: true, status: targetStatus };
  });
}

/** Publishes scheduled publications whose scheduled time has arrived. */
export async function publishDuePublications(
  prisma: PrismaClient,
  now: Date = new Date(),
): Promise<{ published: number }> {
  const due = await prisma.publication.findMany({
    where: { status: 'scheduled', scheduledFor: { lte: now }, deletedAt: null },
    take: 50,
  });
  let published = 0;
  for (const pub of due) {
    await prisma.$transaction(async (tx) => {
      const next = await tx.publication.update({
        where: { id: pub.id },
        data: { status: 'published', publishedAt: now },
      });
      await recordTransition(tx, pub.id, 'scheduled', 'published', 'system', null, 'scheduled publication released');
      await emitPublicationPublished(tx, next);
    });
    published += 1;
  }
  return { published };
}

/** Admin moderation takedown: unpublishes immediately and propagates a catalog removal event. */
export async function takedownPublication(
  prisma: PrismaClient,
  publicationId: string,
  reason: string,
  actorSubject: string | null,
): Promise<{ updated: boolean }> {
  return prisma.$transaction(async (tx) => {
    const pub = await tx.publication.findFirst({ where: { id: publicationId, deletedAt: null } });
    if (!pub) return { updated: false };
    if (pub.status === 'taken_down') return { updated: true };
    const next = await tx.publication.update({
      where: { id: pub.id },
      data: { status: 'taken_down', unpublishedAt: new Date() },
    });
    await recordTransition(tx, pub.id, pub.status, 'taken_down', 'admin', actorSubject, reason);
    await enqueueOutbox(tx, {
      aggregateType: 'publication',
      aggregateId: next.id,
      aggregateVersion: next.contentVersion,
      eventType: 'studio.publication.taken-down',
      payload: {
        publicationId: next.id,
        slug: next.slug,
        profileId: next.profileId,
        revision: next.currentRevision,
        version: next.contentVersion,
        state: 'taken_down',
      },
      catalogEntity: { entityType: 'publication', state: 'taken_down', version: next.contentVersion },
    });
    return { updated: true };
  });
}
