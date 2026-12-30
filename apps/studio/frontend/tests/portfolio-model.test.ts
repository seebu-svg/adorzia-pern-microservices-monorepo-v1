import { describe, expect, it } from 'vitest';

import {
  DEFAULT_PORTFOLIO_FILTERS,
  DEFAULT_PORTFOLIO_PALETTE,
  PORTFOLIO_DISCIPLINES,
  buildProjectFromDraft,
  buildProjectId,
  createEmptyPortfolioDraft,
  createMediaItemFromUpload,
  createProcessStage,
  filterPortfolioProjects,
  formatFileSize,
  formatPortfolioCount,
  formatPortfolioDate,
  getCoverMedia,
  getPortfolioCategory,
  getPortfolioCategoryCounts,
  getPortfolioCompleteness,
  getPortfolioDiscipline,
  getPortfolioDisciplineCounts,
  getPortfolioStats,
  getProjectMonogram,
  hasDocumentedProcessStage,
  inferMediaKind,
  isPortfolioDiscipline,
  isPortfolioFilterActive,
  moveListItem,
  nextPortfolioEntryId,
  normalizeMediaCover,
  parseListInput,
  slugifyPortfolioTitle,
  sortFeaturedProjects,
  validatePortfolioDraft,
  type PortfolioDraft,
  type PortfolioMediaItem,
  type PortfolioProject,
} from '../src/features/portfolio/model/portfolio';
import { buildPortfolioInsights } from '../src/features/portfolio/model/portfolioInsights';

function makeMedia(
  id: string,
  overrides: Partial<PortfolioMediaItem> = {},
): PortfolioMediaItem {
  return {
    id,
    kind: 'image',
    name: `${id}.jpg`,
    caption: '',
    palette: DEFAULT_PORTFOLIO_PALETTE,
    isCover: false,
    ...overrides,
  };
}

function publishableDraft(
  overrides: Partial<PortfolioDraft> = {},
): PortfolioDraft {
  return {
    ...createEmptyPortfolioDraft(),
    title: 'Velvet Dusk',
    tagline: 'Eveningwear capsule · 8 looks',
    categoryId: 'eveningwear',
    description:
      'A sculptural eveningwear capsule exploring liquid satin and tailored volume.',
    processStatement:
      'Research began with archival nightwear and moved through draping and final fitting.',
    tags: ['Eveningwear', 'Satin'],
    materials: ['Silk satin', 'Wool crepe'],
    media: [makeMedia('media-1', { isCover: true })],
    process: [
      {
        id: 'stage-1',
        phase: 'Research',
        title: 'Archival study',
        description: 'Reviewed 1920s eveningwear silhouettes.',
        period: 'Week 1',
      },
    ],
    ...overrides,
  };
}

function makeProject(
  title: string,
  overrides: Partial<PortfolioProject> = {},
): PortfolioProject {
  return {
    ...buildProjectFromDraft(
      publishableDraft({
        title,
        description: `${title} is a sculpted capsule exploring material and silhouette.`,
      }),
      { now: '2026-01-01T00:00:00.000Z' },
    ),
    ...overrides,
  };
}

describe('portfolio validation', () => {
  it('requires only a title and valid category in draft mode', () => {
    const errors = validatePortfolioDraft(createEmptyPortfolioDraft());
    expect(errors.title).toBeDefined();
    expect(errors.tagline).toBeUndefined();
    expect(errors.description).toBeUndefined();
    expect(errors.coverMedia).toBeUndefined();
    expect(errors.process).toBeUndefined();
  });

  it('requires the full publishing checklist in publish mode', () => {
    const errors = validatePortfolioDraft(
      createEmptyPortfolioDraft(),
      'publish',
    );
    expect(errors.title).toBeDefined();
    expect(errors.tagline).toBeDefined();
    expect(errors.description).toBeDefined();
    expect(errors.processStatement).toBeDefined();
    expect(errors.coverMedia).toBeDefined();
    expect(errors.process).toBeDefined();
  });

  it('rejects short titles and invalid categories', () => {
    const errors = validatePortfolioDraft({
      ...createEmptyPortfolioDraft(),
      title: 'Ab',
      categoryId: 'unknown' as PortfolioDraft['categoryId'],
    });
    expect(errors.title).toContain('3 characters');
    expect(errors.categoryId).toBeDefined();
  });

  it('accepts a complete draft in both draft and publish modes', () => {
    const draft = publishableDraft();
    expect(validatePortfolioDraft(draft, 'draft')).toEqual({});
    expect(validatePortfolioDraft(draft, 'publish')).toEqual({});
  });

  it('detects whether any process stage has a title', () => {
    expect(hasDocumentedProcessStage([])).toBe(false);
    expect(
      hasDocumentedProcessStage([
        {
          id: 's',
          phase: 'Concept',
          title: '   ',
          description: 'x',
          period: '',
        },
      ]),
    ).toBe(false);
    expect(
      hasDocumentedProcessStage([
        {
          id: 's',
          phase: 'Concept',
          title: 'Draping',
          description: '',
          period: '',
        },
      ]),
    ).toBe(true);
  });
});

describe('portfolio completeness', () => {
  it('marks an empty draft as incomplete', () => {
    const completeness = getPortfolioCompleteness(createEmptyPortfolioDraft());
    expect(completeness.readyToPublish).toBe(false);
    expect(completeness.total).toBe(6);
    expect(completeness.completed).toBeLessThan(completeness.total);
    expect(
      completeness.items.some((item) => item.id === 'cover' && !item.complete),
    ).toBe(true);
  });

  it('marks a publishable draft as 100% complete and ready', () => {
    const completeness = getPortfolioCompleteness(publishableDraft());
    expect(completeness.readyToPublish).toBe(true);
    expect(completeness.completed).toBe(6);
    expect(completeness.percent).toBe(100);
  });
});

describe('portfolio identifiers and list helpers', () => {
  it('parses comma separated tags with trimming and dedupe', () => {
    expect(parseListInput(' Satin, wool , satin, , Silk ')).toEqual([
      'Satin',
      'wool',
      'Silk',
    ]);
    expect(parseListInput('   ,  ')).toEqual([]);
  });

  it('slugifies titles and falls back for empty input', () => {
    expect(slugifyPortfolioTitle('Atelier Noir · SS27')).toBe(
      'atelier-noir-ss27',
    );
    expect(slugifyPortfolioTitle('Café Crème')).toBe('cafe-creme');
    expect(slugifyPortfolioTitle('   ')).toBe('untitled-project');
  });

  it('builds unique project ids from titles', () => {
    expect(buildProjectId('Velvet Noir', [])).toBe('portfolio-velvet-noir');
    expect(buildProjectId('Velvet Noir', ['portfolio-velvet-noir'])).toBe(
      'portfolio-velvet-noir-2',
    );
    expect(
      buildProjectId('Velvet Noir', [
        'portfolio-velvet-noir',
        'portfolio-velvet-noir-2',
      ]),
    ).toBe('portfolio-velvet-noir-3');
  });

  it('generates unique entry ids and moves list items safely', () => {
    expect(nextPortfolioEntryId('media', [])).toBe('media-1');
    expect(nextPortfolioEntryId('media', ['media-1'])).toBe('media-2');
    expect(nextPortfolioEntryId('media', ['media-2'])).toBe('media-3');

    expect(moveListItem(['a', 'b', 'c'], 0, 2)).toEqual(['b', 'c', 'a']);
    expect(moveListItem(['a', 'b', 'c'], 2, 0)).toEqual(['c', 'a', 'b']);
    expect(moveListItem(['a', 'b', 'c'], 5, 0)).toEqual(['a', 'b', 'c']);
    const original = ['a', 'b'];
    const copy = moveListItem(original, 0, 0);
    expect(copy).toEqual(original);
    expect(copy).not.toBe(original);
  });
});

describe('portfolio media helpers', () => {
  it('normalizes cover media and falls back to the first asset', () => {
    expect(normalizeMediaCover([])).toEqual([]);
    const noCover = normalizeMediaCover([makeMedia('a'), makeMedia('b')]);
    expect(noCover.map((item) => item.isCover)).toEqual([true, false]);

    const multipleCovers = normalizeMediaCover([
      makeMedia('a', { isCover: true }),
      makeMedia('b', { isCover: true }),
    ]);
    expect(multipleCovers.map((item) => item.isCover)).toEqual([true, false]);

    expect(getCoverMedia([makeMedia('a'), makeMedia('b')])?.id).toBe('a');
    expect(
      getCoverMedia([makeMedia('a'), makeMedia('b', { isCover: true })])?.id,
    ).toBe('b');
  });

  it('infers media kinds from upload metadata', () => {
    expect(inferMediaKind({ name: 'look.jpg', type: 'image/jpeg' })).toBe(
      'image',
    );
    expect(inferMediaKind({ name: 'flat-sketch.png', type: 'image/png' })).toBe(
      'sketch',
    );
    expect(inferMediaKind({ name: 'walkthrough.mp4', type: 'video/mp4' })).toBe(
      'video',
    );
    expect(
      inferMediaKind({ name: 'tech-pack.pdf', type: 'application/pdf' }),
    ).toBe('document');
    expect(inferMediaKind({ name: 'notes', type: 'text/plain' })).toBe(
      'document',
    );
  });

  it('formats file sizes across units', () => {
    expect(formatFileSize(0)).toBe('0 KB');
    expect(formatFileSize(512)).toBe('512 B');
    expect(formatFileSize(1536)).toBe('1.5 KB');
    expect(formatFileSize(20480)).toBe('20 KB');
    expect(formatFileSize(1572864)).toBe('1.5 MB');
    expect(formatFileSize(20 * 1024 * 1024)).toBe('20 MB');
  });

  it('creates media items from uploads with optional previews', () => {
    const withPreview = createMediaItemFromUpload({
      id: 'media-1',
      name: 'flat-sketch.png',
      type: 'image/png',
      size: 2048,
      previewUrl: 'blob:preview',
    });
    expect(withPreview.kind).toBe('sketch');
    expect(withPreview.isCover).toBe(false);
    expect(withPreview.sizeLabel).toBe('2.0 KB');
    expect(withPreview.previewUrl).toBe('blob:preview');
    expect(withPreview.palette).toHaveLength(3);

    const withoutPreview = createMediaItemFromUpload({
      id: 'media-2',
      name: 'lookbook.pdf',
      type: 'application/pdf',
      size: 1024 * 1024,
    });
    expect(withoutPreview.kind).toBe('document');
    expect('previewUrl' in withoutPreview).toBe(false);
  });

  it('creates process stages seeded with sequential phases', () => {
    expect(createProcessStage('stage-1', 0)).toMatchObject({
      id: 'stage-1',
      phase: 'Research',
      title: '',
    });
    expect(createProcessStage('stage-2', 2).phase).toBe('Sketching');
    expect(createProcessStage('stage-3', 99).phase).toBe('Presentation');
  });
});

describe('buildProjectFromDraft', () => {
  it('creates a new project with trimmed fields and sanitized media/process', () => {
    const draft = publishableDraft({
      title: '  Velvet Dusk  ',
      tagline: '  A capsule  ',
      tags: [' Eveningwear ', '  ', 'Satin'],
      media: [
        makeMedia('media-1', { name: '  ', caption: '  Front look  ' }),
        makeMedia('media-2', { isCover: true }),
      ],
      process: [
        {
          id: 'blank',
          phase: 'Research',
          title: '   ',
          description: '   ',
          period: '',
        },
        {
          id: 'stage-1',
          phase: 'Draping',
          title: '  Draping studies ',
          description: '  Toile work.  ',
          period: ' Week 2 ',
        },
        {
          id: 'stage-2',
          phase: 'Finishing',
          title: '',
          description: 'Hand finishing on the hem.',
          period: '',
        },
      ],
    });

    const project = buildProjectFromDraft(draft, {
      now: '2027-01-02T00:00:00.000Z',
    });

    expect(project.id).toBe('portfolio-velvet-dusk');
    expect(project.slug).toBe('velvet-dusk');
    expect(project.title).toBe('Velvet Dusk');
    expect(project.tagline).toBe('A capsule');
    expect(project.tags).toEqual(['Eveningwear', 'Satin']);
    expect(project.views).toBe(0);
    expect(project.saves).toBe(0);
    expect(project.createdAt).toBe('2027-01-02T00:00:00.000Z');
    expect(project.updatedAt).toBe('2027-01-02T00:00:00.000Z');

    expect(project.media).toHaveLength(2);
    expect(project.media[0]?.name).toBe('Untitled media');
    expect(project.media[0]?.caption).toBe('Front look');
    expect(project.media.map((item) => item.isCover)).toEqual([false, true]);

    expect(project.process.map((stage) => stage.id)).toEqual([
      'stage-1',
      'stage-2',
    ]);
    expect(project.process[0]).toMatchObject({
      title: 'Draping studies',
      description: 'Toile work.',
      period: 'Week 2',
    });
    expect(project.process[1]?.title).toBe('Finishing');
  });

  it('preserves identity, metrics and slug when updating an existing project', () => {
    const existing = makeProject('Velvet Dusk', {
      id: 'portfolio-velvet-dusk',
      views: 1200,
      saves: 310,
      createdAt: '2025-11-01T00:00:00.000Z',
      updatedAt: '2026-01-01T00:00:00.000Z',
    });
    const updated = buildProjectFromDraft(
      publishableDraft({ title: 'Velvet Dusk Relaunch', featured: true }),
      {
        existing,
        existingIds: [existing.id],
        now: '2027-03-04T00:00:00.000Z',
      },
    );

    expect(updated.id).toBe('portfolio-velvet-dusk');
    expect(updated.slug).toBe('velvet-dusk');
    expect(updated.title).toBe('Velvet Dusk Relaunch');
    expect(updated.featured).toBe(true);
    expect(updated.views).toBe(1200);
    expect(updated.saves).toBe(310);
    expect(updated.createdAt).toBe('2025-11-01T00:00:00.000Z');
    expect(updated.updatedAt).toBe('2027-03-04T00:00:00.000Z');
  });
});

describe('portfolio filters and stats', () => {
  const evening = makeProject('Velvet Noir', {
    categoryId: 'eveningwear',
    visibility: 'public',
    featured: true,
    views: 100,
    saves: 10,
    tags: ['Satin'],
    client: 'Maison Serein',
    updatedAt: '2026-03-01T00:00:00.000Z',
  });
  const bridal = makeProject('Ivory Gown', {
    categoryId: 'bridal',
    visibility: 'draft',
    featured: false,
    views: 500,
    saves: 20,
    tags: ['Lace'],
    updatedAt: '2026-02-01T00:00:00.000Z',
  });
  const tailoring = makeProject('Tailored Blazer', {
    categoryId: 'tailoring',
    visibility: 'private',
    featured: false,
    views: 50,
    saves: 5,
    tags: ['Wool'],
    updatedAt: '2026-01-01T00:00:00.000Z',
  });
  const projects = [evening, bridal, tailoring];

  it('detects whether any filter is active', () => {
    expect(isPortfolioFilterActive(DEFAULT_PORTFOLIO_FILTERS)).toBe(false);
    expect(
      isPortfolioFilterActive({
        ...DEFAULT_PORTFOLIO_FILTERS,
        search: 'velvet',
      }),
    ).toBe(true);
    expect(
      isPortfolioFilterActive({
        ...DEFAULT_PORTFOLIO_FILTERS,
        categoryId: 'bridal',
      }),
    ).toBe(true);
    expect(
      isPortfolioFilterActive({
        ...DEFAULT_PORTFOLIO_FILTERS,
        featuredOnly: true,
      }),
    ).toBe(true);
    expect(
      isPortfolioFilterActive({ ...DEFAULT_PORTFOLIO_FILTERS, sort: 'views' }),
    ).toBe(true);
  });

  it('filters by search across title, client, tags and category label', () => {
    expect(
      filterPortfolioProjects(projects, {
        ...DEFAULT_PORTFOLIO_FILTERS,
        search: 'maison',
      }).map((project) => project.id),
    ).toEqual([evening.id]);

    expect(
      filterPortfolioProjects(projects, {
        ...DEFAULT_PORTFOLIO_FILTERS,
        search: 'lace',
      }).map((project) => project.id),
    ).toEqual([bridal.id]);

    expect(
      filterPortfolioProjects(projects, {
        ...DEFAULT_PORTFOLIO_FILTERS,
        search: getPortfolioCategory('bridal').label,
      }).map((project) => project.id),
    ).toEqual([bridal.id]);
  });

  it('filters by category, visibility and featured-only', () => {
    expect(
      filterPortfolioProjects(projects, {
        ...DEFAULT_PORTFOLIO_FILTERS,
        categoryId: 'bridal',
      }).map((project) => project.id),
    ).toEqual([bridal.id]);

    expect(
      filterPortfolioProjects(projects, {
        ...DEFAULT_PORTFOLIO_FILTERS,
        visibility: 'private',
      }).map((project) => project.id),
    ).toEqual([tailoring.id]);

    expect(
      filterPortfolioProjects(projects, {
        ...DEFAULT_PORTFOLIO_FILTERS,
        featuredOnly: true,
      }).map((project) => project.id),
    ).toEqual([evening.id]);
  });

  it('sorts by recent, views, title and featured', () => {
    expect(
      filterPortfolioProjects(projects, DEFAULT_PORTFOLIO_FILTERS).map(
        (project) => project.id,
      ),
    ).toEqual([evening.id, bridal.id, tailoring.id]);

    expect(
      filterPortfolioProjects(projects, {
        ...DEFAULT_PORTFOLIO_FILTERS,
        sort: 'views',
      }).map((project) => project.id),
    ).toEqual([bridal.id, evening.id, tailoring.id]);

    expect(
      filterPortfolioProjects(projects, {
        ...DEFAULT_PORTFOLIO_FILTERS,
        sort: 'title',
      }).map((project) => project.id),
    ).toEqual([bridal.id, tailoring.id, evening.id]);

    expect(
      filterPortfolioProjects(projects, {
        ...DEFAULT_PORTFOLIO_FILTERS,
        sort: 'featured',
      }).map((project) => project.id),
    ).toEqual([evening.id, bridal.id, tailoring.id]);
  });

  it('returns featured projects sorted by most recently updated', () => {
    const olderFeatured = makeProject('Older Featured', {
      featured: true,
      updatedAt: '2026-01-15T00:00:00.000Z',
    });
    expect(
      sortFeaturedProjects([olderFeatured, evening, bridal]).map(
        (project) => project.id,
      ),
    ).toEqual([evening.id, olderFeatured.id]);
  });

  it('computes portfolio stats and category counts', () => {
    expect(getPortfolioStats(projects)).toEqual({
      total: 3,
      published: 1,
      drafts: 1,
      privateCount: 1,
      featured: 1,
      views: 650,
      saves: 35,
    });

    const counts = getPortfolioCategoryCounts(projects);
    expect(counts.all).toBe(3);
    expect(counts.eveningwear).toBe(1);
    expect(counts.bridal).toBe(1);
    expect(counts.tailoring).toBe(1);
    expect(counts.resort).toBe(0);
    expect(counts.couture).toBe(0);
    expect(counts.accessories).toBe(0);
  });
});

describe('portfolio formatting', () => {
  it('formats ISO dates and falls back to the original value', () => {
    expect(formatPortfolioDate('2026-03-08T12:00:00.000Z')).toBe('08 Mar 2026');
    expect(formatPortfolioDate('2025-11-02')).toBe('02 Nov 2025');
    expect(formatPortfolioDate('not-a-date')).toBe('not-a-date');
  });

  it('formats counts and derives monograms', () => {
    expect(formatPortfolioCount(1234.6)).toBe('1,235');
    expect(formatPortfolioCount(-5)).toBe('0');

    expect(getProjectMonogram('Velvet Noir')).toBe('VN');
    expect(getProjectMonogram('Atelier Noir · SS27')).toBe('AN');
    expect(getProjectMonogram('Solo')).toBe('S');
    expect(getProjectMonogram('   ')).toBe('AP');
  });
});

describe('portfolio disciplines', () => {
  it('defaults new drafts to Fashion and validates the discipline choice', () => {
    const draft = createEmptyPortfolioDraft();
    expect(draft.discipline).toBe('fashion');
    expect(validatePortfolioDraft(draft).discipline).toBeUndefined();

    const invalid = validatePortfolioDraft({
      ...publishableDraft(),
      discipline: 'sculpture' as PortfolioDraft['discipline'],
    });
    expect(invalid.discipline).toBeDefined();

    const textile = buildProjectFromDraft(
      publishableDraft({ discipline: 'textile' }),
      { now: '2027-01-02T00:00:00.000Z' },
    );
    expect(textile.discipline).toBe('textile');
  });

  it('lists Fashion, Textile and Jewelry disciplines and resolves labels', () => {
    expect(PORTFOLIO_DISCIPLINES.map((item) => item.label)).toEqual([
      'Fashion',
      'Textile',
      'Jewelry',
    ]);
    expect(isPortfolioDiscipline('textile')).toBe(true);
    expect(isPortfolioDiscipline('unknown')).toBe(false);
    expect(getPortfolioDiscipline('jewelry').label).toBe('Jewelry');
  });

  it('filters projects by discipline and counts each discipline', () => {
    const fashion = makeProject('Velvet Noir', { discipline: 'fashion' });
    const textile = makeProject('Indigo Weave', { discipline: 'textile' });
    const jewelry = makeProject('Gold Cuff', { discipline: 'jewelry' });
    const projects = [fashion, textile, jewelry];

    expect(
      filterPortfolioProjects(projects, {
        ...DEFAULT_PORTFOLIO_FILTERS,
        discipline: 'textile',
      }).map((project) => project.id),
    ).toEqual([textile.id]);
    expect(
      isPortfolioFilterActive({
        ...DEFAULT_PORTFOLIO_FILTERS,
        discipline: 'jewelry',
      }),
    ).toBe(true);
    expect(getPortfolioDisciplineCounts(projects)).toEqual({
      all: 3,
      fashion: 1,
      textile: 1,
      jewelry: 1,
    });
  });
});

describe('buildPortfolioInsights', () => {
  const projects = [
    makeProject('Velvet Noir', {
      id: 'portfolio-velvet-noir',
      discipline: 'fashion',
      visibility: 'public',
      featured: true,
      views: 1000,
      saves: 120,
    }),
    makeProject('Indigo Weave', {
      id: 'portfolio-indigo-weave',
      discipline: 'textile',
      visibility: 'draft',
      views: 400,
      saves: 30,
    }),
    makeProject('Gold Cuff', {
      id: 'portfolio-gold-cuff',
      discipline: 'jewelry',
      visibility: 'private',
      views: 100,
      saves: 5,
    }),
  ];

  it('derives totals, visibility and discipline counts from the store', () => {
    const insights = buildPortfolioInsights(projects);
    const stats = getPortfolioStats(projects);

    expect(insights.totalDesigns).toBe(stats.total);
    expect(insights.publishedDesigns).toBe(stats.published);
    expect(insights.draftDesigns).toBe(stats.drafts);
    expect(insights.privateDesigns).toBe(stats.privateCount);
    expect(insights.featuredDesigns).toBe(stats.featured);
    expect(insights.views).toBe(stats.views);
    expect(insights.saves).toBe(stats.saves);
    expect(insights.mockEngagement).toBe(true);
    expect(insights.disciplines.map((item) => [item.id, item.count])).toEqual([
      ['fashion', 1],
      ['textile', 1],
      ['jewelry', 1],
    ]);
    expect(insights.visibility.map((item) => [item.id, item.count])).toEqual([
      ['public', 1],
      ['draft', 1],
      ['private', 1],
    ]);
  });

  it('ranks top designs by views and stays deterministic', () => {
    const first = buildPortfolioInsights(projects);
    const second = buildPortfolioInsights(projects);

    expect(first).toEqual(second);
    expect(first.topDesign?.id).toBe('portfolio-velvet-noir');
    expect(first.topDesigns.map((design) => design.id)).toEqual([
      'portfolio-velvet-noir',
      'portfolio-indigo-weave',
      'portfolio-gold-cuff',
    ]);
    expect(first.loves).toBeGreaterThan(0);
    expect(first.engagementRate).toBeGreaterThan(0);
  });

  it('handles an empty portfolio without dividing by zero', () => {
    const insights = buildPortfolioInsights([]);
    expect(insights.totalDesigns).toBe(0);
    expect(insights.topDesign).toBeNull();
    expect(insights.loves).toBe(0);
    expect(insights.engagementRate).toBe(0);
    expect(insights.disciplines.every((item) => item.percent === 0)).toBe(true);
  });
});
