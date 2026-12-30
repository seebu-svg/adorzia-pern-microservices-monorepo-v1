import { STUDIO_LIBRARY_ASSETS } from '../../../data/mock';
import type { StudioBadgeVariant } from '../../../data/studioModules';

export type LibraryAssetType = 'Sketch' | 'Swatch' | 'Reference' | 'Lookbook';

export const LIBRARY_ASSET_TYPES: readonly LibraryAssetType[] = [
  'Sketch',
  'Swatch',
  'Reference',
  'Lookbook',
];

export interface LibraryAsset {
  id: string;
  title: string;
  type: LibraryAssetType;
  collection: string;
  description: string;
  tags: readonly string[];
  palette: readonly string[];
  fileLabel: string;
  updatedAt: string;
  linkedProjectId?: string;
  linkedProjectTitle?: string;
}

export const LIBRARY_ASSET_BADGE: Record<LibraryAssetType, StudioBadgeVariant> =
  {
    Sketch: 'info',
    Swatch: 'gold',
    Reference: 'muted',
    Lookbook: 'success',
  };

export interface NewAssetDraft {
  title: string;
  type: LibraryAssetType;
  collection: string;
  description: string;
  tags: readonly string[];
}

const DEFAULT_PALETTE: readonly string[] = ['#2f2a33', '#8a7080', '#e9dfe1'];

const SEED_ASSET_DETAILS: Record<
  string,
  {
    palette: readonly string[];
    fileLabel: string;
    linkedProjectId?: string;
  }
> = {
  'asset-velvet-look-04': {
    palette: ['#2b1d2a', '#6d4b63', '#e8dbe6'],
    fileLabel: 'SVG · 2.4 MB',
    linkedProjectId: 'project-runway-edits',
  },
  'asset-ivory-swatch': {
    palette: ['#f4efe6', '#d8c8ae', '#b59e7d'],
    fileLabel: 'PNG · 1.1 MB',
    linkedProjectId: 'project-kora-bridal',
  },
  'asset-silhouette-board': {
    palette: ['#1f242b', '#5a6675', '#c9d1da'],
    fileLabel: 'PDF · 6.8 MB',
    linkedProjectId: 'project-maison-lumiere',
  },
};

function toAssetType(value: string): LibraryAssetType {
  return (
    LIBRARY_ASSET_TYPES.find(
      (type) => type.toLowerCase() === value.toLowerCase(),
    ) ?? 'Sketch'
  );
}

function readingFromMeta(meta: readonly { label: string; value: string }[]) {
  const typeField = meta.find((field) => field.label === 'Type');
  const editedField = meta.find((field) => field.label === 'Edited');
  return {
    type: toAssetType(typeField?.value ?? 'Sketch'),
    updatedAt: editedField?.value ?? 'Recently',
  };
}

/** Assets seeded from the Studio mock library plus richer catalogue entries. */
export const INITIAL_LIBRARY_ASSETS: readonly LibraryAsset[] = [
  ...STUDIO_LIBRARY_ASSETS.map((item): LibraryAsset => {
    const { type, updatedAt } = readingFromMeta(item.meta);
    const details = SEED_ASSET_DETAILS[item.id];
    return {
      id: item.id,
      title: item.title,
      type,
      collection: item.subtitle.split('·')[0]?.trim() || 'Studio',
      description: item.description,
      tags: item.tags ?? [type],
      palette: details?.palette ?? DEFAULT_PALETTE,
      fileLabel: details?.fileLabel ?? 'PNG · 1.4 MB',
      updatedAt,
      linkedProjectId: details?.linkedProjectId,
    };
  }),
  {
    id: 'asset-embroidered-bodice-reference',
    title: 'Hand-embroidered bodice reference',
    type: 'Reference',
    collection: 'Sampling',
    description:
      'Close-up reference of gold thread embroidery on silk organza for the Marchetti capsule.',
    tags: ['Embroidery', 'Couture'],
    palette: ['#3b2a1a', '#b08d4f', '#f0e3c2'],
    fileLabel: 'JPG · 3.2 MB',
    updatedAt: '4 days ago',
    linkedProjectId: 'project-marchetti-embroidery',
  },
  {
    id: 'asset-bridal-lookbook-spread',
    title: 'Bridal Lookbook 26 · spread 03',
    type: 'Lookbook',
    collection: 'Bridal 26',
    description:
      'Approved two-page lookbook spread pairing the Ivory Silk Gown with the hand-embroidered veil.',
    tags: ['Bridal', 'Campaign'],
    palette: ['#efe7dd', '#c9b8a4', '#6f5b4b'],
    fileLabel: 'PDF · 12 MB',
    updatedAt: '1 week ago',
    linkedProjectId: 'project-bridal-lookbook',
  },
  {
    id: 'asset-linen-swatch',
    title: 'Fabric swatch · Sandwashed linen',
    type: 'Swatch',
    collection: 'Resort 27',
    description:
      'Sandwashed linen swatch selected as an alternative for the Atelier Capsule 04 linen blend.',
    tags: ['Material', 'Resort'],
    palette: ['#e6dccb', '#c2b29a', '#8f7f68'],
    fileLabel: 'PNG · 0.9 MB',
    updatedAt: '1 week ago',
    linkedProjectId: 'project-capsule-04',
  },
  {
    id: 'asset-resort-shirt-sketch',
    title: 'Resort shirt · interchange sketch',
    type: 'Sketch',
    collection: 'Resort 27',
    description:
      'Interchange shirt sketch with detachable collar and reversible placket for the Maison Lumière capsule.',
    tags: ['Sketch', 'Resort', 'Collaboration'],
    palette: ['#f1ede4', '#9aa7b1', '#2c3a45'],
    fileLabel: 'SVG · 1.8 MB',
    updatedAt: '2 weeks ago',
    linkedProjectId: 'project-maison-lumiere',
  },
];

/** Fresh deep copy of the seeded asset library. */
export function createInitialLibraryAssets(): LibraryAsset[] {
  return INITIAL_LIBRARY_ASSETS.map((asset) => ({
    ...asset,
    tags: [...asset.tags],
    palette: [...asset.palette],
  }));
}

/** Builds a new library asset from the upload dialog. */
export function buildAssetFromDraft(
  draft: NewAssetDraft,
  existing: readonly LibraryAsset[],
): LibraryAsset {
  const slug =
    draft.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') || 'asset';
  let id = `asset-${slug}`;
  let suffix = 2;
  while (existing.some((asset) => asset.id === id)) {
    id = `asset-${slug}-${suffix}`;
    suffix += 1;
  }
  return {
    id,
    title: draft.title,
    type: draft.type,
    collection: draft.collection.trim() || 'Studio',
    description:
      draft.description.trim() ||
      'Uploaded studio asset ready to link to a project.',
    tags: draft.tags.length > 0 ? draft.tags : [draft.type],
    palette: DEFAULT_PALETTE,
    fileLabel: 'PNG · 1.0 MB',
    updatedAt: 'Just now',
  };
}
