import type { Prisma } from '#prisma-client';

import type { CatalogEntityType } from './studioClient.js';

type Db = Prisma.TransactionClient;

const asRecord = (value: unknown): Record<string, unknown> =>
  value !== null && typeof value === 'object' && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};

const asString = (value: unknown): string | null =>
  typeof value === 'string' && value.length > 0 ? value : null;

const asNumber = (value: unknown): number | null =>
  typeof value === 'number' && Number.isFinite(value) ? value : null;

const asTextList = (value: unknown): string[] =>
  Array.isArray(value) ? value.filter((entry): entry is string => typeof entry === 'string') : [];

function snapshotVersion(snapshot: Record<string, unknown>, fallback: number): number {
  return asNumber(snapshot.contentVersion) ?? asNumber(snapshot.version) ?? fallback;
}

function joinText(parts: Array<string | null | undefined>): string {
  return parts
    .filter((part): part is string => typeof part === 'string' && part.length > 0)
    .join(' ');
}

interface SearchDocumentInput {
  slug: string | null;
  title: string;
  body: string;
  verified: boolean;
}

async function upsertSearchDocument(
  tx: Db,
  entityType: string,
  entityId: string,
  doc: SearchDocumentInput,
): Promise<void> {
  await tx.catalogSearchDocument.upsert({
    where: { entityType_entityId: { entityType, entityId } },
    create: { entityType, entityId, ...doc },
    update: doc,
  });
}

async function deleteSearchDocument(tx: Db, entityType: string, entityId: string): Promise<void> {
  await tx.catalogSearchDocument.deleteMany({ where: { entityType, entityId } });
}

function isStale(row: { sourceVersion: number }, aggregateVersion?: number): boolean {
  return aggregateVersion !== undefined && row.sourceVersion > aggregateVersion;
}

/** Upserts the sanitized public snapshot into its projection table and search index. */
export async function upsertProjectionSnapshot(
  tx: Db,
  entityType: CatalogEntityType,
  entityId: string,
  snapshot: Record<string, unknown>,
  fallbackVersion = 1,
): Promise<void> {
  const json = snapshot as Prisma.InputJsonValue;
  const version = snapshotVersion(snapshot, fallbackVersion);

  switch (entityType) {
    case 'designer': {
      const id = asString(snapshot.id) ?? entityId;
      const slug = asString(snapshot.slug) ?? id;
      const displayName = asString(snapshot.displayName) ?? 'Designer';
      const verificationStatus = asString(snapshot.verificationStatus) ?? 'unverified';
      const data = {
        slug,
        displayName,
        verificationStatus,
        city: asString(snapshot.city),
        country: asString(snapshot.country),
        avatarUrl: asString(snapshot.avatarUrl),
        snapshot: json,
        sourceVersion: version,
      };
      await tx.catalogDesigner.upsert({
        where: { sourceId: id },
        create: { sourceId: id, ...data },
        update: data,
      });
      await upsertSearchDocument(tx, 'designer', id, {
        slug,
        title: displayName,
        body: joinText([
          asString(snapshot.headline),
          asString(snapshot.studioName),
          asTextList(snapshot.specialisations).join(' '),
          asTextList(snapshot.skills).join(' '),
          asString(snapshot.city),
          asString(snapshot.country),
        ]),
        verified: verificationStatus === 'verified',
      });
      return;
    }
    case 'design': {
      const id = asString(snapshot.id) ?? entityId;
      const slug = asString(snapshot.slug) ?? id;
      const profileId = asString(snapshot.profileId) ?? '';
      const designerSlug = asString(snapshot.designerSlug) ?? '';
      const title = asString(snapshot.title) ?? 'Untitled design';
      const data = {
        slug,
        profileId,
        designerSlug,
        title,
        snapshot: json,
        sourceVersion: version,
      };
      await tx.catalogDesign.upsert({
        where: { sourceId: id },
        create: { sourceId: id, ...data },
        update: data,
      });
      await upsertSearchDocument(tx, 'design', id, {
        slug,
        title,
        body: joinText([
          asString(snapshot.tagline),
          asString(snapshot.description),
          asString(snapshot.category),
          asString(snapshot.discipline),
          asString(snapshot.designerName),
          asTextList(snapshot.tags).join(' '),
          asTextList(snapshot.materials).join(' '),
        ]),
        verified: false,
      });
      return;
    }
    case 'collection': {
      const id = asString(snapshot.id) ?? entityId;
      const slug = asString(snapshot.slug) ?? id;
      const profileId = asString(snapshot.profileId) ?? '';
      const designerSlug = asString(snapshot.designerSlug) ?? '';
      const name = asString(snapshot.name) ?? 'Collection';
      const data = {
        slug,
        profileId,
        designerSlug,
        name,
        snapshot: json,
        sourceVersion: version,
      };
      await tx.catalogCollection.upsert({
        where: { sourceId: id },
        create: { sourceId: id, ...data },
        update: data,
      });
      await upsertSearchDocument(tx, 'collection', id, {
        slug,
        title: name,
        body: joinText([
          asString(snapshot.description),
          asString(snapshot.season),
          asNumber(snapshot.year)?.toString(),
          asString(snapshot.designerName),
        ]),
        verified: false,
      });
      return;
    }
    case 'publication': {
      const id = asString(snapshot.id) ?? entityId;
      const slug = asString(snapshot.slug) ?? id;
      const profileId = asString(snapshot.profileId) ?? '';
      const designerSlug = asString(snapshot.designerSlug) ?? '';
      const title = asString(snapshot.title) ?? 'Publication';
      const data = {
        slug,
        profileId,
        designerSlug,
        title,
        snapshot: json,
        sourceVersion: version,
      };
      await tx.catalogPublication.upsert({
        where: { sourceId: id },
        create: { sourceId: id, ...data },
        update: data,
      });
      await upsertSearchDocument(tx, 'publication', id, {
        slug,
        title,
        body: joinText([
          asString(snapshot.description),
          asString(snapshot.kind),
          asString(snapshot.designerName),
          asTextList(snapshot.tags).join(' '),
        ]),
        verified: false,
      });
      return;
    }
    case 'passport': {
      const scope = asString(snapshot.scope) ?? 'design';
      const passportCode = asString(snapshot.passportCode) ?? entityId;
      const verifySlug = asString(snapshot.verifySlug);
      const status = asString(snapshot.status) ?? 'verified';
      const designer = asRecord(snapshot.designer);
      const design = asRecord(snapshot.design);
      const profileId = asString(designer.id);
      const designerSlug = asString(designer.publicSlug);
      const designerName = asString(designer.displayName);
      const title =
        scope === 'design'
          ? (asString(design.title) ?? `Design passport ${passportCode}`)
          : `Designer passport ${passportCode}`;
      const data = {
        sourceRef: entityId,
        passportCode,
        verifySlug,
        scope,
        status,
        profileId,
        designerSlug,
        snapshot: json,
        sourceVersion: version,
      };
      await tx.catalogPassport.upsert({
        where: { passportCode },
        create: { sourceId: passportCode, ...data },
        update: data,
      });
      await upsertSearchDocument(tx, 'passport', passportCode, {
        slug: passportCode,
        title,
        body: joinText([title, designerName, passportCode, verifySlug]),
        verified: status === 'verified' || status === 'active',
      });
      return;
    }
    case 'credit': {
      const id = asString(snapshot.id) ?? entityId;
      const creditCode = asString(snapshot.creditCode) ?? id;
      const profileId = asString(snapshot.profileId) ?? '';
      const designerSlug = asString(snapshot.designerSlug) ?? '';
      const brandName = asString(snapshot.brandName);
      const title = asString(snapshot.title) ?? 'Creative credit';
      const data = {
        creditCode,
        profileId,
        designerSlug,
        brandName,
        title,
        snapshot: json,
        sourceVersion: version,
      };
      await tx.catalogCredit.upsert({
        where: { sourceId: id },
        create: { sourceId: id, ...data },
        update: data,
      });
      await upsertSearchDocument(tx, 'credit', id, {
        slug: creditCode,
        title,
        body: joinText([
          brandName,
          asString(snapshot.category),
          asString(snapshot.summary),
          asString(snapshot.designerName),
          asTextList(snapshot.roles).join(' '),
        ]),
        verified: true,
      });
      return;
    }
    case 'rank': {
      const profileId = asString(snapshot.profileId) ?? entityId;
      const data = {
        profileId,
        designerSlug: asString(snapshot.designerSlug) ?? '',
        publicRankOptIn: snapshot.publicRankOptIn === true,
        totalStyleCredits: asNumber(snapshot.totalStyleCredits) ?? 0,
        rankTitle: asString(snapshot.rankTitle),
        snapshot: json,
        sourceVersion: version,
      };
      await tx.catalogRank.upsert({
        where: { sourceId: profileId },
        create: { sourceId: profileId, ...data },
        update: data,
      });
      return;
    }
    case 'achievement': {
      const id = asString(snapshot.id) ?? entityId;
      const profileId = asString(snapshot.profileId) ?? '';
      const designerSlug = asString(snapshot.designerSlug) ?? '';
      const title = asString(snapshot.title) ?? 'Achievement';
      const issuer = asString(snapshot.issuer) ?? 'Adorzia';
      const kind = asString(snapshot.kind) ?? 'milestone';
      const data = {
        profileId,
        designerSlug,
        title,
        issuer,
        kind,
        snapshot: json,
        sourceVersion: version,
      };
      await tx.catalogAchievement.upsert({
        where: { sourceId: id },
        create: { sourceId: id, ...data },
        update: data,
      });
      await upsertSearchDocument(tx, 'achievement', id, {
        slug: null,
        title,
        body: joinText([asString(snapshot.detail), issuer, asString(snapshot.designerName)]),
        verified: false,
      });
      return;
    }
  }
}

async function removeDesignerCascade(
  tx: Db,
  row: { sourceId: string; sourceVersion: number },
  aggregateVersion?: number,
): Promise<'removed' | 'missing' | 'stale'> {
  if (isStale(row, aggregateVersion)) return 'stale';
  const profileId = row.sourceId;
  const [designs, collections, publications, credits, passports, achievements] = await Promise.all([
    tx.catalogDesign.findMany({ where: { profileId }, select: { sourceId: true } }),
    tx.catalogCollection.findMany({ where: { profileId }, select: { sourceId: true } }),
    tx.catalogPublication.findMany({ where: { profileId }, select: { sourceId: true } }),
    tx.catalogCredit.findMany({ where: { profileId }, select: { sourceId: true } }),
    tx.catalogPassport.findMany({ where: { profileId }, select: { sourceId: true } }),
    tx.catalogAchievement.findMany({ where: { profileId }, select: { sourceId: true } }),
  ]);
  await tx.catalogDesign.deleteMany({ where: { profileId } });
  await tx.catalogCollection.deleteMany({ where: { profileId } });
  await tx.catalogPublication.deleteMany({ where: { profileId } });
  await tx.catalogCredit.deleteMany({ where: { profileId } });
  await tx.catalogPassport.deleteMany({ where: { profileId } });
  await tx.catalogRank.deleteMany({ where: { profileId } });
  await tx.catalogAchievement.deleteMany({ where: { profileId } });
  await tx.catalogDesigner.delete({ where: { sourceId: profileId } });

  const searchTargets: Array<{ entityType: string; entityId: string }> = [
    { entityType: 'designer', entityId: profileId },
    ...designs.map((r) => ({ entityType: 'design', entityId: r.sourceId })),
    ...collections.map((r) => ({ entityType: 'collection', entityId: r.sourceId })),
    ...publications.map((r) => ({ entityType: 'publication', entityId: r.sourceId })),
    ...credits.map((r) => ({ entityType: 'credit', entityId: r.sourceId })),
    ...passports.map((r) => ({ entityType: 'passport', entityId: r.sourceId })),
    ...achievements.map((r) => ({ entityType: 'achievement', entityId: r.sourceId })),
  ];
  await tx.catalogSearchDocument.deleteMany({ where: { OR: searchTargets } });
  return 'removed';
}

/**
 * Removes a projection row and its search document. Rows carrying a newer source version
 * than the event that triggered the removal are left untouched (stale event guard).
 */
export async function removeProjectionRow(
  tx: Db,
  entityType: CatalogEntityType,
  entityId: string,
  aggregateVersion?: number,
): Promise<'removed' | 'missing' | 'stale'> {
  switch (entityType) {
    case 'designer': {
      const row = await tx.catalogDesigner.findUnique({ where: { sourceId: entityId } });
      if (!row) return 'missing';
      return removeDesignerCascade(tx, row, aggregateVersion);
    }
    case 'design': {
      const row = await tx.catalogDesign.findUnique({ where: { sourceId: entityId } });
      if (!row) return 'missing';
      if (isStale(row, aggregateVersion)) return 'stale';
      await tx.catalogDesign.delete({ where: { sourceId: entityId } });
      await deleteSearchDocument(tx, 'design', entityId);
      return 'removed';
    }
    case 'collection': {
      const row = await tx.catalogCollection.findUnique({ where: { sourceId: entityId } });
      if (!row) return 'missing';
      if (isStale(row, aggregateVersion)) return 'stale';
      await tx.catalogCollection.delete({ where: { sourceId: entityId } });
      await deleteSearchDocument(tx, 'collection', entityId);
      return 'removed';
    }
    case 'publication': {
      const row = await tx.catalogPublication.findUnique({ where: { sourceId: entityId } });
      if (!row) return 'missing';
      if (isStale(row, aggregateVersion)) return 'stale';
      await tx.catalogPublication.delete({ where: { sourceId: entityId } });
      await deleteSearchDocument(tx, 'publication', entityId);
      await tx.editorialFeatureProjection.deleteMany({ where: { publicationId: entityId } });
      return 'removed';
    }
    case 'passport': {
      const row = await tx.catalogPassport.findFirst({
        where: {
          OR: [{ passportCode: entityId }, { sourceRef: entityId }, { sourceId: entityId }],
        },
      });
      if (!row) return 'missing';
      if (isStale(row, aggregateVersion)) return 'stale';
      await tx.catalogPassport.delete({ where: { passportCode: row.passportCode } });
      await deleteSearchDocument(tx, 'passport', row.passportCode);
      return 'removed';
    }
    case 'credit': {
      const row = await tx.catalogCredit.findUnique({ where: { sourceId: entityId } });
      if (!row) return 'missing';
      if (isStale(row, aggregateVersion)) return 'stale';
      await tx.catalogCredit.delete({ where: { sourceId: entityId } });
      await deleteSearchDocument(tx, 'credit', entityId);
      return 'removed';
    }
    case 'rank': {
      const row = await tx.catalogRank.findFirst({
        where: { OR: [{ sourceId: entityId }, { profileId: entityId }] },
      });
      if (!row) return 'missing';
      if (isStale(row, aggregateVersion)) return 'stale';
      await tx.catalogRank.delete({ where: { sourceId: row.sourceId } });
      return 'removed';
    }
    case 'achievement': {
      const row = await tx.catalogAchievement.findUnique({ where: { sourceId: entityId } });
      if (!row) return 'missing';
      if (isStale(row, aggregateVersion)) return 'stale';
      await tx.catalogAchievement.delete({ where: { sourceId: entityId } });
      await deleteSearchDocument(tx, 'achievement', entityId);
      return 'removed';
    }
  }
}
