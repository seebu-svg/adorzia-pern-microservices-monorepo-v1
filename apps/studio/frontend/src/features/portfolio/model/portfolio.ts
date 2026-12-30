import type { DashboardTone } from '@adorzia/ui';

export type PortfolioCategoryId =
  | 'eveningwear'
  | 'bridal'
  | 'tailoring'
  | 'resort'
  | 'couture'
  | 'accessories';

export interface PortfolioCategory {
  id: PortfolioCategoryId;
  label: string;
  description: string;
  tone: DashboardTone;
}

export const PORTFOLIO_CATEGORIES: readonly PortfolioCategory[] = [
  {
    id: 'eveningwear',
    label: 'Eveningwear',
    description: 'Capsules, gowns and after-dark statements.',
    tone: 'accent',
  },
  {
    id: 'bridal',
    label: 'Bridal',
    description: 'Bridal gowns, veils and ceremonial tailoring.',
    tone: 'info',
  },
  {
    id: 'tailoring',
    label: 'Tailoring',
    description: 'Structured suiting and precision silhouettes.',
    tone: 'primary',
  },
  {
    id: 'resort',
    label: 'Resort',
    description: 'Lightweight capsule collections and vacation edits.',
    tone: 'success',
  },
  {
    id: 'couture',
    label: 'Couture',
    description: 'Hand-finished, made-to-measure pieces.',
    tone: 'warning',
  },
  {
    id: 'accessories',
    label: 'Accessories',
    description: 'Veils, headpieces and finishing objects.',
    tone: 'muted',
  },
];

const FALLBACK_CATEGORY: PortfolioCategory = PORTFOLIO_CATEGORIES[0]!;

export function getPortfolioCategory(
  id: PortfolioCategoryId,
): PortfolioCategory {
  return (
    PORTFOLIO_CATEGORIES.find((category) => category.id === id) ??
    FALLBACK_CATEGORY
  );
}

export function isPortfolioCategoryId(
  value: string,
): value is PortfolioCategoryId {
  return PORTFOLIO_CATEGORIES.some((category) => category.id === value);
}

export type PortfolioDiscipline = 'fashion' | 'textile' | 'jewelry';

export interface PortfolioDisciplineOption {
  id: PortfolioDiscipline;
  label: string;
  description: string;
  tone: DashboardTone;
}

export const PORTFOLIO_DISCIPLINES: readonly PortfolioDisciplineOption[] = [
  {
    id: 'fashion',
    label: 'Fashion',
    description: 'Garments, silhouettes and seasonal collections.',
    tone: 'accent',
  },
  {
    id: 'textile',
    label: 'Textile',
    description: 'Prints, weaves, embroidery and surface studies.',
    tone: 'info',
  },
  {
    id: 'jewelry',
    label: 'Jewelry',
    description: 'Adornment, metalwork and gemstone studies.',
    tone: 'success',
  },
];

const FALLBACK_DISCIPLINE: PortfolioDisciplineOption =
  PORTFOLIO_DISCIPLINES[0]!;

export function getPortfolioDiscipline(
  id: PortfolioDiscipline,
): PortfolioDisciplineOption {
  return (
    PORTFOLIO_DISCIPLINES.find((discipline) => discipline.id === id) ??
    FALLBACK_DISCIPLINE
  );
}

export function isPortfolioDiscipline(
  value: string,
): value is PortfolioDiscipline {
  return PORTFOLIO_DISCIPLINES.some((discipline) => discipline.id === value);
}

export type PortfolioVisibility = 'public' | 'draft' | 'private';

export interface PortfolioVisibilityOption {
  id: PortfolioVisibility;
  label: string;
  description: string;
  tone: DashboardTone;
}

export const PORTFOLIO_VISIBILITY_OPTIONS: readonly PortfolioVisibilityOption[] =
  [
    {
      id: 'public',
      label: 'Public',
      description: 'Visible on your public portfolio and shared profile link.',
      tone: 'success',
    },
    {
      id: 'draft',
      label: 'Draft',
      description: 'Private working copy. Not shown to brands or visitors.',
      tone: 'warning',
    },
    {
      id: 'private',
      label: 'Private',
      description: 'Only you and invited collaborators can open this project.',
      tone: 'muted',
    },
  ];

export const PORTFOLIO_VISIBILITY_LABELS: Record<PortfolioVisibility, string> =
  {
    public: 'Public',
    draft: 'Draft',
    private: 'Private',
  };

export function isPortfolioVisibility(
  value: string,
): value is PortfolioVisibility {
  return value === 'public' || value === 'draft' || value === 'private';
}

export type PortfolioMediaKind = 'image' | 'sketch' | 'video' | 'document';

export const PORTFOLIO_MEDIA_KIND_LABELS: Record<PortfolioMediaKind, string> = {
  image: 'Image',
  sketch: 'Sketch',
  video: 'Video',
  document: 'Document',
};

export type PortfolioPalette = readonly [string, string, string];

export const DEFAULT_PORTFOLIO_PALETTE: PortfolioPalette = [
  '#2b1a24',
  '#5d3346',
  '#c6a76d',
];

export const PORTFOLIO_PALETTES: readonly PortfolioPalette[] = [
  ['#1b1622', '#3d2b45', '#b08d57'],
  ['#22121a', '#5a1f2d', '#c6a76d'],
  ['#102024', '#2c4d52', '#c7b299'],
  ['#3d2a33', '#8a5d6b', '#e9d3c3'],
  ['#1c2430', '#3b536b', '#c7b299'],
  ['#231f2d', '#5e5470', '#d9c08c'],
  ['#33241d', '#7a5540', '#e3c8a0'],
];

export function paletteForSeed(seed: string): PortfolioPalette {
  let hash = 0;
  for (const character of seed) {
    hash = (hash * 31 + character.charCodeAt(0)) >>> 0;
  }
  return (
    PORTFOLIO_PALETTES[hash % PORTFOLIO_PALETTES.length] ??
    DEFAULT_PORTFOLIO_PALETTE
  );
}

export interface PortfolioMediaItem {
  id: string;
  kind: PortfolioMediaKind;
  name: string;
  caption: string;
  palette: PortfolioPalette;
  isCover: boolean;
  sizeLabel?: string;
  previewUrl?: string;
}

export const PORTFOLIO_PROCESS_PHASES = [
  'Research',
  'Concept',
  'Sketching',
  'Draping',
  'Material sourcing',
  'Prototyping',
  'Construction',
  'Finishing',
  'Presentation',
] as const;

export type PortfolioProcessPhase = (typeof PORTFOLIO_PROCESS_PHASES)[number];

export interface PortfolioProcessStage {
  id: string;
  phase: PortfolioProcessPhase;
  title: string;
  description: string;
  period: string;
}

export interface PortfolioProject {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  categoryId: PortfolioCategoryId;
  discipline: PortfolioDiscipline;
  description: string;
  processStatement: string;
  client: string;
  role: string;
  season: string;
  year: string;
  tags: readonly string[];
  materials: readonly string[];
  visibility: PortfolioVisibility;
  featured: boolean;
  media: readonly PortfolioMediaItem[];
  process: readonly PortfolioProcessStage[];
  views: number;
  saves: number;
  createdAt: string;
  updatedAt: string;
}

export interface PortfolioDraft {
  title: string;
  tagline: string;
  categoryId: PortfolioCategoryId;
  discipline: PortfolioDiscipline;
  description: string;
  processStatement: string;
  client: string;
  role: string;
  season: string;
  year: string;
  tags: string[];
  materials: string[];
  visibility: PortfolioVisibility;
  featured: boolean;
  media: PortfolioMediaItem[];
  process: PortfolioProcessStage[];
}

export interface PortfolioDraftErrors {
  title?: string;
  categoryId?: string;
  discipline?: string;
  tagline?: string;
  description?: string;
  processStatement?: string;
  coverMedia?: string;
  process?: string;
}

export type PortfolioValidationMode = 'draft' | 'publish';

export function hasDocumentedProcessStage(
  stages: readonly PortfolioProcessStage[],
): boolean {
  return stages.some((stage) => stage.title.trim().length > 0);
}

export function validatePortfolioDraft(
  draft: PortfolioDraft,
  mode: PortfolioValidationMode = 'draft',
): PortfolioDraftErrors {
  const errors: PortfolioDraftErrors = {};

  if (!draft.title.trim()) {
    errors.title = 'Add a project title.';
  } else if (draft.title.trim().length < 3) {
    errors.title = 'Use at least 3 characters for the title.';
  }

  if (!isPortfolioCategoryId(draft.categoryId)) {
    errors.categoryId = 'Choose a category.';
  }

  if (!isPortfolioDiscipline(draft.discipline)) {
    errors.discipline = 'Choose a discipline.';
  }

  if (mode === 'publish') {
    if (!draft.tagline.trim()) {
      errors.tagline = 'Add a short tagline for the portfolio card.';
    }
    if (draft.description.trim().length < 40) {
      errors.description =
        'Write at least 40 characters describing the brief, silhouette and outcome.';
    }
    if (draft.processStatement.trim().length < 20) {
      errors.processStatement =
        'Add a short creative process statement (20+ characters).';
    }
    if (draft.media.length === 0 || !draft.media.some((item) => item.isCover)) {
      errors.coverMedia =
        'Upload at least one media asset and mark it as the cover.';
    }
    if (!hasDocumentedProcessStage(draft.process)) {
      errors.process = 'Document at least one creative process stage.';
    }
  }

  return errors;
}

export interface PortfolioCompletenessItem {
  id: string;
  label: string;
  hint: string;
  complete: boolean;
}

export interface PortfolioCompleteness {
  items: PortfolioCompletenessItem[];
  completed: number;
  total: number;
  percent: number;
  readyToPublish: boolean;
}

export function getPortfolioCompleteness(
  draft: PortfolioDraft,
): PortfolioCompleteness {
  const items: PortfolioCompletenessItem[] = [
    {
      id: 'identity',
      label: 'Title & tagline',
      hint: 'Give the project a clear editorial headline.',
      complete:
        draft.title.trim().length >= 3 && draft.tagline.trim().length > 0,
    },
    {
      id: 'category',
      label: 'Category & season',
      hint: 'Help brands find the work by discipline.',
      complete:
        isPortfolioCategoryId(draft.categoryId) &&
        isPortfolioDiscipline(draft.discipline) &&
        draft.season.trim().length > 0 &&
        draft.year.trim().length > 0,
    },
    {
      id: 'story',
      label: 'Project story',
      hint: 'Describe the brief, silhouette and outcome (40+ characters).',
      complete: draft.description.trim().length >= 40,
    },
    {
      id: 'cover',
      label: 'Cover media',
      hint: 'Upload media and select a cover asset.',
      complete: draft.media.some((item) => item.isCover),
    },
    {
      id: 'process',
      label: 'Creative process',
      hint: 'Add a process statement and at least one stage.',
      complete:
        draft.processStatement.trim().length >= 20 &&
        hasDocumentedProcessStage(draft.process),
    },
    {
      id: 'tags',
      label: 'Tags & materials',
      hint: 'Add discovery tags and key materials.',
      complete: draft.tags.length >= 2 && draft.materials.length >= 1,
    },
  ];
  const completed = items.filter((item) => item.complete).length;
  const total = items.length;
  return {
    items,
    completed,
    total,
    percent: Math.round((completed / total) * 100),
    readyToPublish:
      Object.keys(validatePortfolioDraft(draft, 'publish')).length === 0,
  };
}

export function createEmptyPortfolioDraft(): PortfolioDraft {
  return {
    title: '',
    tagline: '',
    categoryId: 'eveningwear',
    discipline: 'fashion',
    description: '',
    processStatement: '',
    client: '',
    role: 'Designer',
    season: 'SS27',
    year: '2027',
    tags: [],
    materials: [],
    visibility: 'public',
    featured: false,
    media: [],
    process: [],
  };
}

export function draftFromProject(project: PortfolioProject): PortfolioDraft {
  return {
    title: project.title,
    tagline: project.tagline,
    categoryId: project.categoryId,
    discipline: project.discipline,
    description: project.description,
    processStatement: project.processStatement,
    client: project.client,
    role: project.role,
    season: project.season,
    year: project.year,
    tags: [...project.tags],
    materials: [...project.materials],
    visibility: project.visibility,
    featured: project.featured,
    media: project.media.map((item) => ({
      ...item,
      palette: [...item.palette] as PortfolioPalette,
    })),
    process: project.process.map((stage) => ({ ...stage })),
  };
}

export function parseListInput(value: string): string[] {
  const seen = new Set<string>();
  const items: string[] = [];
  for (const part of value.split(',')) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    const key = trimmed.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    items.push(trimmed);
  }
  return items;
}

export function slugifyPortfolioTitle(title: string): string {
  const slug = title
    .trim()
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return slug || 'untitled-project';
}

export function buildProjectId(
  title: string,
  existingIds: readonly string[],
): string {
  const base = `portfolio-${slugifyPortfolioTitle(title)}`;
  if (!existingIds.includes(base)) return base;
  let suffix = 2;
  while (existingIds.includes(`${base}-${suffix}`)) suffix += 1;
  return `${base}-${suffix}`;
}

export function nextPortfolioEntryId(
  prefix: string,
  existingIds: readonly string[],
): string {
  let index = existingIds.length + 1;
  let candidate = `${prefix}-${index}`;
  while (existingIds.includes(candidate)) {
    index += 1;
    candidate = `${prefix}-${index}`;
  }
  return candidate;
}

export function normalizeMediaCover(
  media: readonly PortfolioMediaItem[],
): PortfolioMediaItem[] {
  if (media.length === 0) return [];
  let coverIndex = media.findIndex((item) => item.isCover);
  if (coverIndex === -1) coverIndex = 0;
  return media.map((item, index) => ({
    ...item,
    isCover: index === coverIndex,
  }));
}

export function getCoverMedia(
  media: readonly PortfolioMediaItem[],
): PortfolioMediaItem | undefined {
  return media.find((item) => item.isCover) ?? media[0];
}

export function inferMediaKind(file: {
  name: string;
  type: string;
}): PortfolioMediaKind {
  const fileType = file.type.toLowerCase();
  const fileName = file.name.toLowerCase();
  if (fileType.startsWith('image/')) {
    return /sketch|draft|flat|technical/.test(fileName) ? 'sketch' : 'image';
  }
  if (fileType.startsWith('video/')) return 'video';
  if (/\.(pdf|ai|psd|docx?|txt)$/.test(fileName)) return 'document';
  return 'document';
}

export function formatFileSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 KB';
  if (bytes < 1024) return `${bytes} B`;
  const kilobytes = bytes / 1024;
  if (kilobytes < 1024) {
    return `${kilobytes < 10 ? kilobytes.toFixed(1) : Math.round(kilobytes)} KB`;
  }
  const megabytes = kilobytes / 1024;
  return `${megabytes < 10 ? megabytes.toFixed(1) : Math.round(megabytes)} MB`;
}

export interface PortfolioUploadInput {
  id: string;
  name: string;
  type: string;
  size: number;
  previewUrl?: string;
}

export function createMediaItemFromUpload(
  input: PortfolioUploadInput,
): PortfolioMediaItem {
  return {
    id: input.id,
    kind: inferMediaKind(input),
    name: input.name,
    caption: '',
    palette: paletteForSeed(input.name),
    isCover: false,
    sizeLabel: formatFileSize(input.size),
    ...(input.previewUrl ? { previewUrl: input.previewUrl } : {}),
  };
}

export function createProcessStage(
  id: string,
  index: number,
): PortfolioProcessStage {
  const phase =
    PORTFOLIO_PROCESS_PHASES[
      Math.min(index, PORTFOLIO_PROCESS_PHASES.length - 1)
    ] ?? 'Concept';
  return {
    id,
    phase,
    title: '',
    description: '',
    period: '',
  };
}

export function moveListItem<T>(
  items: readonly T[],
  from: number,
  to: number,
): T[] {
  if (
    from < 0 ||
    to < 0 ||
    from >= items.length ||
    to >= items.length ||
    from === to
  ) {
    return [...items];
  }
  const next = [...items];
  const [moved] = next.splice(from, 1);
  if (moved !== undefined) next.splice(to, 0, moved);
  return next;
}

export interface BuildProjectOptions {
  existing?: PortfolioProject;
  existingIds?: readonly string[];
  now?: string;
}

export function buildProjectFromDraft(
  draft: PortfolioDraft,
  options: BuildProjectOptions = {},
): PortfolioProject {
  const {
    existing,
    existingIds = [],
    now = new Date().toISOString(),
  } = options;
  const title = draft.title.trim();
  const media = normalizeMediaCover(
    draft.media.map((item) => ({
      ...item,
      name: item.name.trim() || 'Untitled media',
      caption: item.caption.trim(),
    })),
  );
  const process = draft.process
    .filter(
      (stage) =>
        stage.title.trim().length > 0 || stage.description.trim().length > 0,
    )
    .map((stage) => ({
      ...stage,
      title: stage.title.trim() || stage.phase,
      description: stage.description.trim(),
      period: stage.period.trim(),
    }));
  const shared = {
    title,
    tagline: draft.tagline.trim(),
    categoryId: draft.categoryId,
    discipline: draft.discipline,
    description: draft.description.trim(),
    processStatement: draft.processStatement.trim(),
    client: draft.client.trim(),
    role: draft.role.trim(),
    season: draft.season.trim(),
    year: draft.year.trim(),
    tags: draft.tags.map((tag) => tag.trim()).filter(Boolean),
    materials: draft.materials.map((item) => item.trim()).filter(Boolean),
    visibility: draft.visibility,
    featured: draft.featured,
    media,
    process,
  };

  if (existing) {
    return {
      ...existing,
      ...shared,
      slug: existing.slug,
      updatedAt: now,
    };
  }

  return {
    ...shared,
    id: buildProjectId(title, existingIds),
    slug: slugifyPortfolioTitle(title),
    views: 0,
    saves: 0,
    createdAt: now,
    updatedAt: now,
  };
}

export type PortfolioCategoryFilter = 'all' | PortfolioCategoryId;
export type PortfolioDisciplineFilter = 'all' | PortfolioDiscipline;
export type PortfolioVisibilityFilter = 'all' | PortfolioVisibility;
export type PortfolioSortOption = 'recent' | 'views' | 'title' | 'featured';

export interface PortfolioFilters {
  search: string;
  categoryId: PortfolioCategoryFilter;
  discipline: PortfolioDisciplineFilter;
  visibility: PortfolioVisibilityFilter;
  featuredOnly: boolean;
  sort: PortfolioSortOption;
}

export const DEFAULT_PORTFOLIO_FILTERS: PortfolioFilters = {
  search: '',
  categoryId: 'all',
  discipline: 'all',
  visibility: 'all',
  featuredOnly: false,
  sort: 'recent',
};

export const PORTFOLIO_SORT_OPTIONS: readonly {
  value: PortfolioSortOption;
  label: string;
}[] = [
  { value: 'recent', label: 'Recently updated' },
  { value: 'featured', label: 'Featured first' },
  { value: 'views', label: 'Most viewed' },
  { value: 'title', label: 'Title A–Z' },
];

function compareUpdatedDesc(a: PortfolioProject, b: PortfolioProject): number {
  const timeDiff = Date.parse(b.updatedAt) - Date.parse(a.updatedAt);
  if (!Number.isNaN(timeDiff) && timeDiff !== 0) return timeDiff;
  const lexical = b.updatedAt.localeCompare(a.updatedAt);
  if (lexical !== 0) return lexical;
  return a.title.localeCompare(b.title);
}

export function isPortfolioFilterActive(filters: PortfolioFilters): boolean {
  return (
    filters.search.trim() !== '' ||
    filters.categoryId !== 'all' ||
    filters.discipline !== 'all' ||
    filters.visibility !== 'all' ||
    filters.featuredOnly ||
    filters.sort !== DEFAULT_PORTFOLIO_FILTERS.sort
  );
}

export function filterPortfolioProjects(
  projects: readonly PortfolioProject[],
  filters: PortfolioFilters,
): PortfolioProject[] {
  const query = filters.search.trim().toLowerCase();
  const filtered = projects.filter((project) => {
    if (
      filters.categoryId !== 'all' &&
      project.categoryId !== filters.categoryId
    ) {
      return false;
    }
    if (
      filters.discipline !== 'all' &&
      project.discipline !== filters.discipline
    ) {
      return false;
    }
    if (
      filters.visibility !== 'all' &&
      project.visibility !== filters.visibility
    ) {
      return false;
    }
    if (filters.featuredOnly && !project.featured) return false;
    if (!query) return true;
    const category = getPortfolioCategory(project.categoryId).label;
    const discipline = getPortfolioDiscipline(project.discipline).label;
    const haystack = [
      project.title,
      project.tagline,
      project.description,
      project.client,
      project.role,
      project.season,
      category,
      discipline,
      ...project.tags,
      ...project.materials,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(query);
  });

  return [...filtered].sort((a, b) => {
    switch (filters.sort) {
      case 'views':
        return b.views - a.views || compareUpdatedDesc(a, b);
      case 'title':
        return a.title.localeCompare(b.title);
      case 'featured':
        return (
          Number(b.featured) - Number(a.featured) || compareUpdatedDesc(a, b)
        );
      case 'recent':
      default:
        return compareUpdatedDesc(a, b);
    }
  });
}

export function sortFeaturedProjects(
  projects: readonly PortfolioProject[],
): PortfolioProject[] {
  return projects
    .filter((project) => project.featured)
    .sort((a, b) => compareUpdatedDesc(a, b));
}

export interface PortfolioStats {
  total: number;
  published: number;
  drafts: number;
  privateCount: number;
  featured: number;
  views: number;
  saves: number;
}

export function getPortfolioStats(
  projects: readonly PortfolioProject[],
): PortfolioStats {
  const stats: PortfolioStats = {
    total: projects.length,
    published: 0,
    drafts: 0,
    privateCount: 0,
    featured: 0,
    views: 0,
    saves: 0,
  };
  for (const project of projects) {
    if (project.visibility === 'public') stats.published += 1;
    else if (project.visibility === 'draft') stats.drafts += 1;
    else stats.privateCount += 1;
    if (project.featured) stats.featured += 1;
    stats.views += project.views;
    stats.saves += project.saves;
  }
  return stats;
}

export function getPortfolioDisciplineCounts(
  projects: readonly PortfolioProject[],
): Record<PortfolioDisciplineFilter, number> {
  const counts: Record<PortfolioDisciplineFilter, number> = {
    all: projects.length,
    fashion: 0,
    textile: 0,
    jewelry: 0,
  };
  for (const project of projects) {
    counts[project.discipline] += 1;
  }
  return counts;
}

export function getPortfolioCategoryCounts(
  projects: readonly PortfolioProject[],
): Record<PortfolioCategoryFilter, number> {
  const counts: Record<PortfolioCategoryFilter, number> = {
    all: projects.length,
    eveningwear: 0,
    bridal: 0,
    tailoring: 0,
    resort: 0,
    couture: 0,
    accessories: 0,
  };
  for (const project of projects) {
    counts[project.categoryId] += 1;
  }
  return counts;
}

const MONTH_LABELS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const;

export function formatPortfolioDate(iso: string): string {
  const datePart = iso.slice(0, 10);
  const [year, month, day] = datePart.split('-');
  if (!year || !month || !day) return iso;
  const monthLabel = MONTH_LABELS[Number(month) - 1];
  const dayNumber = Number(day);
  if (!monthLabel || Number.isNaN(dayNumber)) return iso;
  return `${String(dayNumber).padStart(2, '0')} ${monthLabel} ${year}`;
}

export function formatPortfolioCount(value: number): string {
  return Math.max(0, Math.round(value)).toLocaleString('en-US');
}

export function getProjectMonogram(title: string): string {
  const words = title.trim().split(/\s+/).filter(Boolean).slice(0, 2);
  if (words.length === 0) return 'AP';
  return words.map((word) => word[0]?.toUpperCase() ?? '').join('');
}
