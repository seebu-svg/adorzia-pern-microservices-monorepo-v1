import type { EditableProfile } from '../../stores/useProfileStore';
import type { StudioPublicationRecord } from '../../data/publications';
import type { DesignCredit } from '../../features/design-credits/data/mockCredits';
import {
  DEFAULT_PORTFOLIO_PALETTE,
  getPortfolioCategory,
  isPortfolioCategoryId,
  paletteForSeed,
  type PortfolioCategoryId,
  type PortfolioDiscipline,
  type PortfolioMediaItem,
  type PortfolioMediaKind,
  type PortfolioProcessPhase,
  type PortfolioProcessStage,
  type PortfolioProject,
} from '../../features/portfolio/model/portfolio';
import { appUrls } from '../../utils/env';
import type {
  CreatePublicationPayload,
  DesignPayload,
  OwnerCreditDto,
  OwnerDesignDto,
  OwnerDesignerPassportDto,
  OwnerProfileDto,
  OwnerPublicationDto,
  UpdateProfilePayload,
} from './studioDtos';

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function isUuid(value: string): boolean {
  return UUID_PATTERN.test(value);
}

/** Formats an ISO timestamp as e.g. "15 Jan 2026"; empty input yields undefined. */
export function formatDateLabel(
  value: string | null | undefined,
): string | undefined {
  if (!value) return undefined;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return undefined;
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

function titleCase(value: string): string {
  return value
    .replace(/[_-]+/g, ' ')
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

// ---------------------------------------------------------------------------
// Profile
// ---------------------------------------------------------------------------

function bioParagraphs(dto: OwnerProfileDto): string[] {
  if (Array.isArray((dto.bio as { paragraphs?: unknown })?.paragraphs)) {
    return ((dto.bio as { paragraphs?: unknown[] }).paragraphs ?? []).filter(
      (entry): entry is string => typeof entry === 'string' && entry.trim().length > 0,
    );
  }
  if (typeof dto.bio === 'string' && dto.bio.trim().length > 0) {
    return dto.bio.split(/\n\s*\n/).map((part) => part.trim()).filter(Boolean);
  }
  return [];
}

/** Overlays the owner profile API payload onto the editable editor model. */
export function profileDtoToEditableProfile(
  dto: OwnerProfileDto,
  fallback: EditableProfile,
): EditableProfile {
  const location =
    [dto.city, dto.country].filter((part): part is string => Boolean(part)).join(', ') ||
    fallback.location;
  const biography = bioParagraphs(dto).join('\n\n') || fallback.biography;
  const specializations =
    dto.specialisations.length > 0 ? dto.specialisations : fallback.specializations;
  const social = dto.socialLinks ?? {};

  return {
    name: dto.displayName || fallback.name,
    professionalTitle:
      specializations[0] ?? fallback.professionalTitle,
    studio: dto.studioName || fallback.studio,
    location,
    handle: dto.publicSlug || fallback.handle,
    headline: dto.headline || fallback.headline,
    biography,
    specializations,
    socialLinks: {
      website: social.website ?? fallback.socialLinks.website,
      instagram: social.instagram ?? fallback.socialLinks.instagram,
      linkedin: social.linkedin ?? fallback.socialLinks.linkedin,
      behance: social.behance ?? fallback.socialLinks.behance,
    },
  };
}

/** Splits a "City, Country" display string into profile city/country fields. */
export function splitLocation(location: string): {
  city: string | null;
  country: string | null;
} {
  const trimmed = location.trim();
  if (!trimmed) return { city: null, country: null };
  const [city, ...rest] = trimmed.split(',');
  const country = rest.join(',').trim();
  return {
    city: city?.trim() || null,
    country: country || null,
  };
}

/** Builds the PATCH /profile payload from the editable editor model. */
export function editableProfileToUpdatePayload(
  profile: EditableProfile,
  availability?: string,
): UpdateProfilePayload {
  const { city, country } = splitLocation(profile.location);
  const paragraphs = profile.biography
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .filter(Boolean);
  const socialLinks = Object.fromEntries(
    Object.entries(profile.socialLinks)
      .map(([key, value]) => [key, value.trim()] as const)
      .filter(([, value]) => value.length > 0),
  );

  return {
    displayName: profile.name,
    headline: profile.headline || null,
    bio: paragraphs.length > 0 ? { paragraphs } : null,
    studioName: profile.studio || null,
    city,
    country,
    specialisations: profile.specializations,
    socialLinks,
    ...(availability ? { availability } : {}),
  };
}

// ---------------------------------------------------------------------------
// Portfolio designs
// ---------------------------------------------------------------------------

const CATEGORY_ALIASES: Record<string, PortfolioCategoryId> = {
  eveningwear: 'eveningwear',
  'evening wear': 'eveningwear',
  bridal: 'bridal',
  tailoring: 'tailoring',
  'ready-to-wear': 'tailoring',
  'ready to wear': 'tailoring',
  menswear: 'tailoring',
  resort: 'resort',
  'resort wear': 'resort',
  couture: 'couture',
  accessories: 'accessories',
};

export function categoryIdFromLabel(
  label: string | null | undefined,
): PortfolioCategoryId {
  const key = (label ?? '').trim().toLowerCase();
  if (isPortfolioCategoryId(key)) return key;
  return CATEGORY_ALIASES[key] ?? 'eveningwear';
}

function toDiscipline(value: string): PortfolioDiscipline {
  return value === 'textile' || value === 'jewelry' ? value : 'fashion';
}

function toMediaKind(value: string): PortfolioMediaKind {
  return value === 'sketch' || value === 'video' || value === 'document'
    ? value
    : 'image';
}

function toProcessPhase(value: string): PortfolioProcessPhase {
  const normalized = value.trim().toLowerCase();
  const match = (
    [
      'Research',
      'Concept',
      'Sketching',
      'Draping',
      'Material sourcing',
      'Prototyping',
      'Construction',
      'Finishing',
      'Presentation',
    ] as const
  ).find((phase) => phase.toLowerCase() === normalized);
  return match ?? 'Research';
}

export function designDtoToPortfolioProject(
  dto: OwnerDesignDto,
): PortfolioProject {
  const media: PortfolioMediaItem[] = dto.media
    .slice()
    .sort((a, b) => a.position - b.position)
    .map((item) => ({
      id: item.id,
      kind: toMediaKind(item.kind),
      name: item.altText ?? item.caption ?? dto.title,
      caption: item.caption ?? '',
      palette: paletteForSeed(item.id),
      isCover: item.isCover,
    }));
  const process: PortfolioProcessStage[] = dto.processStages
    .slice()
    .sort((a, b) => a.position - b.position)
    .map((stage) => ({
      id: stage.id,
      phase: toProcessPhase(stage.phase),
      title: stage.title,
      description: stage.description ?? '',
      period: stage.period ?? '',
    }));

  return {
    id: dto.id,
    slug: dto.slug,
    title: dto.title,
    tagline: dto.tagline ?? '',
    categoryId: categoryIdFromLabel(dto.category),
    discipline: toDiscipline(dto.discipline),
    description: dto.description ?? '',
    processStatement: dto.processStatement ?? '',
    client: dto.client ?? '',
    role: dto.role ?? '',
    season: dto.season ?? '',
    year: dto.year ? String(dto.year) : '',
    tags: dto.tags,
    materials: dto.materials,
    visibility: dto.visibility,
    featured: dto.featured,
    media,
    process,
    views: 0,
    saves: 0,
    createdAt: dto.createdAt,
    updatedAt: dto.updatedAt,
  };
}

export function portfolioProjectToDesignPayload(
  project: PortfolioProject,
): DesignPayload {
  const yearValue = Number.parseInt(project.year, 10);
  const payload: DesignPayload = {
    title: project.title,
    tagline: project.tagline || null,
    description: project.description || null,
    processStatement: project.processStatement || null,
    category: getPortfolioCategory(project.categoryId).label,
    discipline: project.discipline,
    client: project.client || null,
    role: project.role || null,
    season: project.season || null,
    year: Number.isFinite(yearValue) ? yearValue : null,
    tags: [...project.tags],
    materials: [...project.materials],
    visibility: project.visibility,
    featured: project.featured,
    processStages: project.process.map((stage, index) => ({
      phase: stage.phase,
      title: stage.title,
      description: stage.description || undefined,
      period: stage.period || undefined,
      position: index,
    })),
  };
  const media = project.media
    .filter((item) => isUuid(item.id))
    .map((item, index) => ({
      mediaAssetId: item.id,
      kind: item.kind,
      caption: item.caption || undefined,
      altText: item.name || undefined,
      position: index,
      isCover: item.isCover,
    }));
  if (media.length > 0) payload.media = media;
  return payload;
}

/** Default palette for newly drafted local media items. */
export function defaultMediaPalette() {
  return DEFAULT_PORTFOLIO_PALETTE;
}

// ---------------------------------------------------------------------------
// Publications
// ---------------------------------------------------------------------------

type PublicationStatusLabel =
  | 'Draft'
  | 'Submitted'
  | 'In review'
  | 'Changes requested'
  | 'Approved'
  | 'Rejected'
  | 'Published';

function publicationStatusLabel(status: string): PublicationStatusLabel {
  switch (status) {
    case 'submitted':
      return 'Submitted';
    case 'in_review':
      return 'In review';
    case 'changes_requested':
      return 'Changes requested';
    case 'approved':
    case 'scheduled':
      return 'Approved';
    case 'published':
      return 'Published';
    case 'rejected':
    case 'taken_down':
      return 'Rejected';
    case 'draft':
    case 'withdrawn':
    case 'unpublished':
    case 'archived':
    default:
      return 'Draft';
  }
}

function publicationStageLabel(status: string): string {
  switch (status) {
    case 'submitted':
      return 'Awaiting editorial triage';
    case 'in_review':
      return 'Editorial review in progress';
    case 'changes_requested':
      return 'Changes requested by reviewer';
    case 'approved':
      return 'Approved — ready to publish';
    case 'scheduled':
      return 'Scheduled for publication';
    case 'published':
      return 'Published on Discovery';
    case 'rejected':
      return 'Rejected by editorial';
    case 'withdrawn':
      return 'Withdrawn from review';
    case 'unpublished':
      return 'Unpublished';
    case 'taken_down':
      return 'Removed after moderation';
    case 'archived':
      return 'Archived';
    case 'draft':
    default:
      return 'Draft in preparation';
  }
}

function publicationProgress(status: string): number {
  switch (status) {
    case 'submitted':
      return 50;
    case 'in_review':
      return 65;
    case 'changes_requested':
      return 40;
    case 'approved':
      return 85;
    case 'scheduled':
      return 90;
    case 'published':
      return 100;
    case 'rejected':
    case 'taken_down':
      return 100;
    case 'withdrawn':
      return 20;
    case 'unpublished':
      return 60;
    case 'archived':
      return 100;
    case 'draft':
    default:
      return 15;
  }
}

function publicationKindLabel(
  kind: string,
): StudioPublicationRecord['kind'] {
  if (kind === 'editorial') return 'Editorial';
  if (kind === 'campaign') return 'Campaign';
  if (kind === 'collection') return 'Collection';
  return 'Lookbook';
}

function adminApprovalLabel(
  dto: OwnerPublicationDto,
): StudioPublicationRecord['adminApproval'] {
  const gate = dto.gates.find((entry) => entry.gate === 'administrative');
  if (!gate || !gate.required) return 'Not requested';
  if (gate.state === 'approved') return 'Approved';
  if (gate.state === 'pending') return 'Pending';
  return 'Not requested';
}

function feedbackVariant(
  decision: string,
): StudioPublicationRecord['feedback'][number]['variant'] {
  if (decision === 'rejected') return 'danger';
  if (decision === 'changes_requested') return 'warning';
  return 'success';
}

export function publicationDtoToRecord(
  dto: OwnerPublicationDto,
  collectionName?: string,
): StudioPublicationRecord {
  const latestFeedback = dto.feedback[dto.feedback.length - 1];

  return {
    id: dto.id,
    title: dto.title,
    kind: publicationKindLabel(dto.kind),
    collection:
      collectionName ??
      (dto.designs[0]?.title ? `Collection · ${dto.designs[0].title}` : 'Unassigned collection'),
    status: publicationStatusLabel(dto.status),
    stage: publicationStageLabel(dto.status),
    progress: publicationProgress(dto.status),
    submitted: formatDateLabel(dto.submittedAt) ?? 'Not submitted',
    reviewer: latestFeedback?.reviewerDisplay ?? 'Adorzia editorial',
    views: 0,
    tags: dto.tags,
    description: dto.description ?? '',
    ...(latestFeedback?.note ? { note: latestFeedback.note } : {}),
    ...(dto.publishedAt
      ? { publishedDate: formatDateLabel(dto.publishedAt) }
      : {}),
    ...(dto.status === 'published'
      ? { publicUrl: `${appUrls.discovery}/publications/${dto.slug}` }
      : {}),
    adminApproval: adminApprovalLabel(dto),
    feedback: dto.feedback.map((entry) => ({
      id: entry.id,
      reviewer: entry.reviewerDisplay ?? 'Adorzia editorial',
      role: entry.reviewerRole ?? 'Editorial',
      date: formatDateLabel(entry.createdAt) ?? '',
      decision: titleCase(entry.decision),
      note: entry.note ?? '',
      variant: feedbackVariant(entry.decision),
    })),
    history: dto.transitions
      .slice()
      .reverse()
      .map((transition) => ({
        id: transition.id,
        date: formatDateLabel(transition.occurredAt) ?? '',
        event: publicationStageLabel(transition.toStatus),
        actor:
          transition.actorType === 'owner'
            ? 'Studio owner'
            : titleCase(transition.actorType),
        status: publicationStatusLabel(transition.toStatus),
      })),
    attribution: dto.attributions
      .slice()
      .sort((a, b) => a.position - b.position)
      .map((entry) => ({
        id: entry.id,
        name: entry.name,
        role: entry.role,
        credit: entry.creditLabel ?? entry.role,
        publicCredit: entry.publicCredit,
        tone: 'muted' as const,
      })),
  };
}

// ---------------------------------------------------------------------------
// Credits
// ---------------------------------------------------------------------------

const PUBLICATION_KIND_DTO: Record<
  StudioPublicationRecord['kind'],
  CreatePublicationPayload['kind']
> = {
  Lookbook: 'lookbook',
  Editorial: 'editorial',
  Campaign: 'campaign',
  Collection: 'collection',
};

/** Builds the POST /publications payload from a locally drafted publication. */
export function publicationRecordToCreatePayload(
  record: StudioPublicationRecord,
): CreatePublicationPayload {
  const payload: CreatePublicationPayload = {
    title: record.title,
    kind: PUBLICATION_KIND_DTO[record.kind],
    description: record.description || null,
    tags: [...record.tags],
  };
  const attributions = record.attribution
    .filter((entry) => entry.name.trim().length > 0 && entry.role.trim().length > 0)
    .map((entry, index) => ({
      name: entry.name,
      role: entry.role,
      creditLabel: entry.credit || null,
      publicCredit: entry.publicCredit,
      position: index,
    }));
  if (attributions.length > 0) payload.attributions = attributions;
  return payload;
}

function creditStatusLabel(status: string): DesignCredit['status'] {
  switch (status) {
    case 'verified':
      return 'Verified';
    case 'disputed':
      return 'Disputed';
    case 'awaiting_brand_confirmation':
    case 'brand_confirmed':
      return 'Awaiting Brand Confirmation';
    default:
      return 'Under Review';
  }
}

function parseStringList(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value
      .map((entry) => {
        if (typeof entry === 'string') return entry.trim();
        if (typeof entry === 'object' && entry !== null) {
          const record = entry as { name?: unknown; role?: unknown };
          const name = typeof record.name === 'string' ? record.name.trim() : '';
          const role = typeof record.role === 'string' ? record.role.trim() : '';
          if (name && role) return `${name} · ${role}`;
          return name || role;
        }
        return '';
      })
      .filter((entry) => entry.length > 0);
  }
  if (typeof value === 'string' && value.trim().length > 0) {
    try {
      const parsed: unknown = JSON.parse(value);
      if (Array.isArray(parsed)) return parseStringList(parsed);
    } catch {
      return value
        .split(/[;,]/)
        .map((entry) => entry.trim())
        .filter(Boolean);
    }
  }
  return [];
}

export function creditDtoToDesignCredit(dto: OwnerCreditDto): DesignCredit {
  const yearValue = dto.year ? String(dto.year) : '';
  const verifiedEvent = dto.events.find((event) => event.toStatus === 'verified');
  return {
    id: dto.creditCode || dto.id,
    serverId: dto.id,
    title: dto.title,
    brand: dto.brandName ?? 'Independent brand',
    category: dto.category ?? 'Fashion',
    role: dto.roles.length > 0 ? dto.roles : ['Contributor'],
    summary: dto.summary ?? '',
    image: '',
    season: dto.season ?? '',
    year: yearValue,
    releaseDate: dto.releaseDate ? dto.releaseDate.slice(0, 10) : '',
    status: creditStatusLabel(dto.status),
    passport: dto.passportId ?? '',
    contribution: dto.contribution ?? '',
    responsibilities: parseStringList(dto.responsibilities),
    collaborators: parseStringList(dto.collaborators),
    ...(dto.verifiedAt
      ? {
          verificationDate:
            formatDateLabel(dto.verifiedAt) ??
            formatDateLabel(verifiedEvent?.occurredAt),
        }
      : {}),
    issuingOrganization: dto.issuingOrganization ?? dto.brandName ?? '',
    createdAt: dto.createdAt.slice(0, 10),
    updatedAt: dto.updatedAt.slice(0, 10),
  };
}

// ---------------------------------------------------------------------------
// Designer passport
// ---------------------------------------------------------------------------

export interface DesignerPassportSummary {
  id: string;
  status: string;
  issued: string;
  nextReview: string;
  summary: string | null;
  verified: boolean;
}

export function designerPassportSummary(
  dto: OwnerDesignerPassportDto,
): DesignerPassportSummary {
  const statusLabel = dto.status
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
  return {
    id: dto.passportCode,
    status: `${statusLabel} passport`,
    issued: dto.issuedAt ? `Issued ${formatDateLabel(dto.issuedAt)}` : 'Not yet issued',
    nextReview: dto.nextReviewAt
      ? `Next review ${formatDateLabel(dto.nextReviewAt)}`
      : 'Review date pending',
    summary: dto.summary,
    verified: dto.status === 'active' || dto.status === 'verified',
  };
}
