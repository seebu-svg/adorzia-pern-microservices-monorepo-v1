import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';

interface RecordedRequest {
  url: URL;
  method: string;
  headers: Record<string, string>;
}

interface FetchOutcome {
  data?: unknown;
  status?: number;
  error?: { code: string; message: string };
}

interface FetchState {
  handler: ((request: RecordedRequest) => FetchOutcome) | null;
  requests: RecordedRequest[];
}

const { fetchState, getAccessTokenMock } = vi.hoisted(() => {
  // The API client captures the global fetch when its module is imported,
  // so the stub must be installed before module evaluation.
  const state: FetchState = { handler: null, requests: [] };
  const fetchMock = vi.fn(
    async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = new URL(String(input), 'http://localhost');
      const headers = (init?.headers ?? {}) as Record<string, string>;
      const request: RecordedRequest = {
        url,
        method: (init?.method ?? 'GET').toUpperCase(),
        headers,
      };
      state.requests.push(request);
      const outcome = state.handler ? state.handler(request) : { data: null };
      const meta = {
        requestId: 'req-test',
        timestamp: new Date().toISOString(),
      };
      if (outcome.error) {
        return new Response(JSON.stringify({ error: outcome.error, meta }), {
          status: outcome.status ?? 404,
          headers: { 'content-type': 'application/json' },
        });
      }
      return new Response(JSON.stringify({ data: outcome.data, meta }), {
        status: outcome.status ?? 200,
        headers: { 'content-type': 'application/json' },
      });
    },
  );
  globalThis.fetch = fetchMock as unknown as typeof fetch;
  return {
    fetchState: state,
    getAccessTokenMock: vi.fn(async (): Promise<string | null> => null),
  };
});

vi.mock('../src/services/auth', () => ({
  getAccessToken: getAccessTokenMock,
}));

import { ApiClientError } from '@adorzia/api-client';

import { App } from '../src/app/App';
import {
  getPassportProfile,
  getSamplePassportId,
} from '../src/data/passportProfiles';
import {
  getCatalogCollection,
  getCatalogCollectionCreation,
  getCatalogDesign,
  getCatalogDesigner,
  getCatalogLeaderboard,
  getCatalogPassport,
  getCatalogPublication,
  listCatalogCollections,
  listCatalogDesigners,
  searchCatalog,
  verifyCatalogPassport,
} from '../src/services/catalog/catalogApi';
import type {
  CatalogCollectionCreationDto,
  CatalogCollectionDetailDto,
  CatalogCollectionSummaryDto,
  CatalogDesignerDetailDto,
  CatalogDesignerPassportSnapshotDto,
  CatalogDesignerSummaryDto,
  CatalogDesignPassportSnapshotDto,
  CatalogDesignSnapshotDto,
  CatalogSearchItemDto,
  CatalogVerifyDto,
} from '../src/services/catalog/catalogDtos';
import {
  collectionDetailToProfile,
  creationDetailToProfile,
  designerDetailToProfile,
  liveCollectionDirectory,
  liveDesignerDirectory,
  passportSnapshotToProfile,
  searchItemsToResults,
  verifyDtoToProfile,
} from '../src/services/catalog/catalogMappers';

function page<T>(items: T[]) {
  return {
    items,
    pagination: {
      page: 1,
      pageSize: 100,
      total: items.length,
      totalPages: 1,
    },
  };
}

// ---------------------------------------------------------------------------
// DTO fixtures
// ---------------------------------------------------------------------------

function designerSummaryDto(
  overrides: Partial<CatalogDesignerSummaryDto> = {},
): CatalogDesignerSummaryDto {
  return {
    id: 'designer-1',
    slug: 'amara-okafor',
    displayName: 'Amara Okafor Atelier',
    headline: 'Hand-finished couture',
    studioName: 'House of Okafor',
    city: 'Lagos',
    country: 'Nigeria',
    avatarUrl: null,
    verificationStatus: 'verified',
    verified: true,
    specialisations: ['Accessories'],
    skills: ['Draping'],
    curation: { featured: true, trending: true, editorialNote: null },
    ...overrides,
  };
}

function designerPassportSnapshot(): CatalogDesignerPassportSnapshotDto {
  return {
    scope: 'designer',
    passportCode: 'ADZ-DES-2026-0002',
    status: 'active',
    summary: 'Verified independent couture atelier.',
    issuedAt: '2026-01-15T12:00:00.000Z',
    verifiedAt: '2026-01-15T12:00:00.000Z',
    nextReviewAt: null,
    revokedAt: null,
    revokeReason: null,
    designer: {
      id: 'designer-1',
      publicSlug: 'amara-okafor',
      displayName: 'Amara Okafor',
      studioName: 'House of Okafor',
      country: 'Nigeria',
    },
    checks: [
      {
        checkKey: 'identity',
        label: 'Identity verified',
        verified: true,
        verifiedAt: '2026-01-15T12:00:00.000Z',
      },
    ],
  };
}

function designerDetailDto(
  overrides: Partial<CatalogDesignerDetailDto> = {},
): CatalogDesignerDetailDto {
  return {
    designer: {
      id: 'designer-1',
      slug: 'amara-okafor',
      displayName: 'Amara Okafor',
      headline: 'Couture studio in Lagos',
      bio: { paragraphs: ['Live biography paragraph.'] },
      quote: 'Live studio quote',
      studioName: 'House of Okafor',
      city: 'Lagos',
      country: 'Nigeria',
      specialisations: ['Couture', 'Eveningwear'],
      skills: ['Draping'],
      avatarUrl: null,
      verificationStatus: 'verified',
      verifiedAt: '2026-01-10T12:00:00.000Z',
      designerPassport: designerPassportSnapshot(),
    },
    curation: { featured: true, trending: false, editorialNote: null },
    designs: [designSnapshotDto()],
    collections: [
      {
        id: 'col-live',
        slug: 'noir-chapter',
        name: 'Noir Chapter',
        description: 'Dark silhouettes.',
        season: 'Couture 2026',
        year: 2026,
        designs: [
          {
            id: 'design-1',
            slug: 'velvet-noir-gown',
            title: 'Velvet Noir Gown',
          },
        ],
      },
    ],
    publications: [],
    credits: [
      {
        id: 'credit-1',
        creditCode: 'ADC-2026-0001',
        brandName: 'Maison Lumiere',
        title: 'Runway Gown',
        category: 'Eveningwear',
        roles: ['Lead designer', 'Pattern cutter'],
        summary: 'Designed the closing gown.',
        season: 'AW26',
        year: 2026,
        verifiedAt: '2026-02-06T12:00:00.000Z',
        passportId: 'ADZ-2026-0001',
      },
    ],
    passports: [designPassportSnapshot()],
    rank: null,
    achievements: [
      {
        id: 'ach-1',
        title: 'Best Emerging House',
        issuer: 'Adorzia Council',
        kind: 'award',
        detail: null,
        awardedAt: '2026-03-01T12:00:00.000Z',
      },
    ],
    ...overrides,
  };
}

function collectionSummaryDto(
  overrides: Partial<CatalogCollectionSummaryDto> = {},
): CatalogCollectionSummaryDto {
  return {
    id: 'col-live',
    slug: 'noir-chapter',
    name: 'Noir Chapter',
    description: 'A live capsule.',
    season: 'Resort 2026',
    year: 2026,
    designerSlug: 'amara-okafor',
    designerName: 'Amara Okafor',
    designCount: 6,
    coverImageUrl: null,
    publishedAt: '2026-02-01T12:00:00.000Z',
    ...overrides,
  };
}

function designSnapshotDto(
  overrides: Partial<CatalogDesignSnapshotDto> = {},
): CatalogDesignSnapshotDto {
  return {
    id: 'design-1',
    slug: 'velvet-noir-gown',
    designerSlug: 'amara-okafor',
    designerName: 'Amara Okafor',
    title: 'Velvet Noir Gown',
    tagline: 'After dark',
    description: 'Structured velvet evening gown.',
    category: 'Eveningwear',
    discipline: 'fashion',
    season: 'Couture 2026',
    year: 2026,
    materials: ['Silk velvet', 'Beading'],
    media: [
      {
        kind: 'image',
        caption: 'Front view caption',
        altText: 'Front view',
        url: '/media/velvet-front.jpg',
      },
    ],
    ...overrides,
  };
}

function collectionDetailDto(
  overrides: Partial<CatalogCollectionDetailDto> = {},
): CatalogCollectionDetailDto {
  return {
    collection: {
      id: 'col-live',
      slug: 'noir-chapter',
      designerSlug: 'amara-okafor',
      designerName: 'Amara Okafor',
      name: 'Noir Chapter',
      description: 'A live evening story.',
      season: 'Couture 2026',
      year: 2026,
      publishedAt: '2026-02-01T12:00:00.000Z',
      designs: [
        designSnapshotDto(),
        designSnapshotDto({
          id: 'design-2',
          slug: 'ivory-drape',
          title: 'Ivory Drape',
          tagline: null,
          description: 'A draped column gown.',
          category: 'Couture',
          materials: ['Silk velvet'],
        }),
      ],
    },
    designer: { slug: 'amara-okafor', displayName: 'Amara Okafor' },
    ...overrides,
  };
}

function creationDto(
  overrides: Partial<CatalogCollectionCreationDto> = {},
): CatalogCollectionCreationDto {
  return {
    collection: {
      id: 'col-live',
      slug: 'noir-chapter',
      name: 'Noir Chapter',
      designerSlug: 'amara-okafor',
      designerName: 'Amara Okafor',
    },
    creation: designSnapshotDto(),
    ...overrides,
  };
}

function designPassportSnapshot(): CatalogDesignPassportSnapshotDto {
  return {
    scope: 'design',
    passportCode: 'ADZ-2026-0001',
    verifySlug: 'adz-2026-0001',
    status: 'verified',
    edition: 'Edition 01',
    issuedAt: '2026-02-10T12:00:00.000Z',
    verifiedAt: '2026-02-12T12:00:00.000Z',
    nextReviewAt: null,
    revokedAt: null,
    revokeReason: null,
    design: {
      id: 'design-1',
      slug: 'velvet-noir-gown',
      title: 'Velvet Noir Gown',
      tagline: 'An after-dark silhouette',
      category: 'Eveningwear',
      discipline: 'fashion',
      season: 'Couture 2026',
      year: 2026,
      coverImageUrl: null,
      media: [
        {
          kind: 'image',
          caption: 'Look one',
          altText: 'Velvet gown front view',
          url: '/media/velvet.jpg',
        },
      ],
    },
    designer: {
      id: 'designer-1',
      publicSlug: 'amara-okafor',
      displayName: 'Amara Okafor',
      studioName: 'House of Okafor',
      country: 'Nigeria',
    },
    contributors: [
      {
        name: 'Nia Adeyemi',
        role: 'Textile artist',
        craft: 'Handloom',
        verified: true,
      },
    ],
    materials: [
      { name: 'Silk velvet', role: 'Primary cloth', note: 'Hand-dyed.' },
    ],
    techniques: [
      {
        name: 'Hand finishing',
        hours: '40+ hrs',
        description: 'Edges finished by hand.',
      },
    ],
    checks: [
      {
        checkKey: 'identity',
        label: 'Designer identity verified',
        verified: true,
        verifiedAt: '2026-02-12T12:00:00.000Z',
      },
    ],
    events: [
      {
        eventType: 'verified',
        stage: 'Verification',
        title: 'Passport verified',
        description: 'Signed attestation logged.',
        effectiveAt: '2026-02-12T12:00:00.000Z',
      },
    ],
  };
}

function verifyDto(
  snapshot: CatalogDesignPassportSnapshotDto,
  overrides: Partial<CatalogVerifyDto> = {},
): CatalogVerifyDto {
  return {
    code: snapshot.passportCode,
    found: true,
    scope: snapshot.scope,
    passportCode: snapshot.passportCode,
    status: snapshot.status,
    verified: true,
    revoked: false,
    suspended: false,
    expired: false,
    attestation: {
      payloadVersion: 1,
      payloadHash: 'payload-hash',
      signature: 'signature',
      keyId: 'key-1',
      algorithm: 'Ed25519',
      issuedAt: '2026-02-12T12:00:00.000Z',
    },
    attestationVerification: { checked: true, valid: true, reason: null },
    snapshot,
    ...overrides,
  };
}

function searchItemDto(
  overrides: Partial<CatalogSearchItemDto> = {},
): CatalogSearchItemDto {
  return {
    entityType: 'designer',
    entityId: 'designer-1',
    slug: 'amara-okafor',
    title: 'Amara Okafor',
    snippet: 'Couture studio in Lagos.',
    verified: true,
    updatedAt: '2026-03-04T10:00:00.000Z',
    ...overrides,
  };
}

function recordFetch(handler: (request: RecordedRequest) => FetchOutcome) {
  fetchState.requests.length = 0;
  fetchState.handler = handler;
  return { requests: fetchState.requests };
}

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#x27;');
}

function renderAtPath(pathname: string, search = '') {
  const descriptor = Object.getOwnPropertyDescriptor(globalThis, 'window');
  Object.defineProperty(globalThis, 'window', {
    configurable: true,
    value: { location: { pathname, search } },
  });

  try {
    return renderToStaticMarkup(<App />);
  } finally {
    if (descriptor) {
      Object.defineProperty(globalThis, 'window', descriptor);
    } else {
      Reflect.deleteProperty(globalThis, 'window');
    }
  }
}

describe('Discovery live catalog API clients', () => {
  afterEach(() => {
    fetchState.handler = null;
    fetchState.requests.length = 0;
  });

  it('requests the public catalog endpoints without requiring a session', async () => {
    const expectedSuffixes = [
      '/designers',
      '/designers/amara-okafor',
      '/collections',
      '/collections/atelier-no-9',
      '/collections/atelier-no-9/creations/velvet-noir-gown',
      '/designs/velvet-noir-gown',
      '/publications/aw26-lookbook',
      '/passports/ADZ-2026-0001',
      '/verify',
      '/leaderboard',
      '/search',
    ];
    const { requests } = recordFetch(({ url }) => {
      if (url.pathname.endsWith('/designers')) {
        return { data: page([designerSummaryDto()]) };
      }
      if (url.pathname.endsWith('/designers/amara-okafor')) {
        return { data: designerDetailDto() };
      }
      if (url.pathname.endsWith('/collections')) {
        return { data: page([collectionSummaryDto()]) };
      }
      if (url.pathname.endsWith('/collections/atelier-no-9')) {
        return { data: collectionDetailDto() };
      }
      if (
        url.pathname.endsWith(
          '/collections/atelier-no-9/creations/velvet-noir-gown',
        )
      ) {
        return { data: creationDto() };
      }
      if (url.pathname.endsWith('/designs/velvet-noir-gown')) {
        return { data: designSnapshotDto() };
      }
      if (url.pathname.endsWith('/publications/aw26-lookbook')) {
        return {
          data: {
            publication: {
              id: 'publication-1',
              slug: 'aw26-lookbook',
              designerSlug: 'amara-okafor',
              designerName: 'Amara Okafor',
              title: 'AW26 Lookbook',
              kind: 'lookbook',
              description: 'Silhouettes for the new season.',
              tags: ['Lookbook'],
              publishedAt: '2026-02-04T12:00:00.000Z',
              designs: [designSnapshotDto()],
            },
            editorialFeature: null,
          },
        };
      }
      if (url.pathname.endsWith('/passports/ADZ-2026-0001')) {
        return { data: designPassportSnapshot() };
      }
      if (url.pathname.endsWith('/verify')) {
        return { data: verifyDto(designPassportSnapshot()) };
      }
      if (url.pathname.endsWith('/leaderboard')) {
        return {
          data: page([
            {
              profileId: 'designer-1',
              designerSlug: 'amara-okafor',
              displayName: 'Amara Okafor',
              avatarUrl: null,
              city: 'Lagos',
              country: 'Nigeria',
              verified: true,
              rankTitle: 'Couture Fellow',
              totalStyleCredits: 4,
              approvedStyleboxes: 2,
              achievedAt: null,
            },
          ]),
        };
      }
      if (url.pathname.endsWith('/search')) {
        return { data: page([searchItemDto()]) };
      }
      throw new Error(`Unexpected request: ${url.pathname}`);
    });

    const designers = await listCatalogDesigners();
    expect(designers.items[0]).toMatchObject({
      slug: 'amara-okafor',
      displayName: 'Amara Okafor Atelier',
    });

    const designer = await getCatalogDesigner('amara-okafor');
    expect(designer.designer.slug).toBe('amara-okafor');
    expect(designer.designs[0]?.slug).toBe('velvet-noir-gown');

    const collections = await listCatalogCollections();
    expect(collections.items[0]?.slug).toBe('noir-chapter');

    const collection = await getCatalogCollection('atelier-no-9');
    expect(collection.collection.designs).toHaveLength(2);

    const creation = await getCatalogCollectionCreation(
      'atelier-no-9',
      'velvet-noir-gown',
    );
    expect(creation.creation.slug).toBe('velvet-noir-gown');

    const design = await getCatalogDesign('velvet-noir-gown');
    expect(design.id).toBe('design-1');

    const publication = await getCatalogPublication('aw26-lookbook');
    expect(publication.publication.slug).toBe('aw26-lookbook');

    const passport = await getCatalogPassport('ADZ-2026-0001');
    expect(passport.scope).toBe('design');
    expect(passport.passportCode).toBe('ADZ-2026-0001');

    const verify = await verifyCatalogPassport('adz-2026-0001');
    expect(verify.found).toBe(true);
    expect(verify.passportCode).toBe('ADZ-2026-0001');

    const leaderboard = await getCatalogLeaderboard();
    expect(leaderboard.items[0]?.designerSlug).toBe('amara-okafor');

    const search = await searchCatalog({ q: '  velvet gown  ' });
    expect(search.items[0]?.slug).toBe('amara-okafor');

    expect(requests).toHaveLength(expectedSuffixes.length);
    expectedSuffixes.forEach((suffix, index) => {
      const request = requests[index];
      expect(request?.url.pathname.endsWith(suffix), suffix).toBe(true);
      expect(request?.method).toBe('GET');
      expect(request?.headers.Authorization).toBeUndefined();
    });
    expect(getAccessTokenMock).toHaveBeenCalled();

    const listRequests = requests.filter(
      (request) =>
        request.url.pathname.endsWith('/designers') ||
        request.url.pathname.endsWith('/collections') ||
        request.url.pathname.endsWith('/leaderboard') ||
        request.url.pathname.endsWith('/search'),
    );
    expect(listRequests).toHaveLength(4);
    for (const request of listRequests) {
      expect(request.url.searchParams.get('pageSize')).toBe('100');
    }
    expect(requests[8]?.url.searchParams.get('code')).toBe('adz-2026-0001');
    expect(requests[10]?.url.searchParams.get('q')).toBe('velvet gown');
  });

  it('surfaces API failures as ApiClientError with the response status', async () => {
    recordFetch(() => ({
      status: 404,
      error: {
        code: 'CATALOG_DESIGNER_NOT_FOUND',
        message: 'Designer not found',
      },
    }));

    const error = await getCatalogDesigner('missing-designer').catch(
      (caught: unknown) => caught,
    );
    expect(error).toBeInstanceOf(ApiClientError);
    expect(error).toMatchObject({
      status: 404,
      code: 'CATALOG_DESIGNER_NOT_FOUND',
      message: 'Designer not found',
    });
  });
});

describe('Discovery live DTO mappers', () => {
  it('overlays live designer summaries on fixture entries and keeps brand-new slugs', () => {
    const directory = liveDesignerDirectory([
      designerSummaryDto(),
      designerSummaryDto({
        id: 'designer-2',
        slug: 'nova-studio',
        displayName: 'Nova Studio',
        headline: null,
        studioName: 'Nova Atelier',
        city: null,
        country: null,
        verificationStatus: 'unverified',
        verified: false,
        specialisations: ['Ready to Wear'],
        curation: { featured: false, trending: false, editorialNote: null },
      }),
    ]);

    expect(directory).toHaveLength(2);
    const liveKnown = directory[0];
    expect(liveKnown).toMatchObject({
      name: 'Amara Okafor Atelier',
      slug: 'amara-okafor',
      specialisation: 'Accessories',
      city: 'Lagos',
      country: 'Nigeria',
      mark: 'AO',
      tone: 'from-[#987367] via-[#d6b7a2] to-[#e6d6c7]',
      tagline: 'Hand-finished couture',
      collections: 4,
      joinedYear: 2023,
      verified: true,
      featured: true,
      trendingRank: 3,
    });

    expect(directory[1]).toEqual({
      name: 'Nova Studio',
      slug: 'nova-studio',
      specialisation: 'Ready-to-Wear',
      city: 'Unknown',
      country: '',
      mark: 'NS',
      tone: expect.any(String),
      tagline: 'Nova Atelier',
      collections: 0,
      joinedYear: 2026,
      verified: false,
      featured: false,
      emerging: false,
      availableForCollaboration: false,
      trendingRank: null,
    });
  });

  it('maps a live designer detail with portfolio, collections, credits, passports and awards', () => {
    const profile = designerDetailToProfile(designerDetailDto());

    expect(profile).toMatchObject({
      name: 'Amara Okafor',
      slug: 'amara-okafor',
      quote: 'Live studio quote',
      bio: ['Live biography paragraph.'],
      specialisations: ['Couture', 'Eveningwear'],
      featured: true,
      verified: true,
    });
    expect(profile.portfolio[0]).toMatchObject({
      title: 'Velvet Noir Gown',
      slug: 'velvet-noir-gown',
      category: 'Eveningwear',
      season: 'Couture 2026',
      description: 'After dark',
    });
    expect(profile.publishedCollections[0]).toMatchObject({
      name: 'Noir Chapter',
      slug: 'noir-chapter',
      lookCount: 1,
      season: 'Couture 2026',
      description: 'Dark silhouettes.',
    });
    expect(profile.credits[0]).toEqual({
      title: 'Runway Gown',
      role: 'Lead designer / Pattern cutter',
      brand: 'Maison Lumiere',
      year: '2026',
      passportId: 'ADZ-2026-0001',
    });
    expect(profile.passports).toEqual([
      {
        id: 'ADZ-DES-2026-0002',
        piece: 'Designer passport',
        collection: 'House of Okafor',
        issued: '15 Jan 2026',
        status: 'Active',
      },
      {
        id: 'ADZ-2026-0001',
        piece: 'Velvet Noir Gown',
        collection: 'velvet-noir-gown',
        issued: '10 Feb 2026',
        status: 'Verified',
      },
    ]);
    expect(profile.awards[0]).toEqual({
      year: '2026',
      title: 'Best Emerging House',
      organisation: 'Adorzia Council',
    });
  });

  it('maps live collection summaries over fixture fallbacks and new slugs', () => {
    const directory = liveCollectionDirectory([
      collectionSummaryDto({
        slug: 'atelier-no-9',
        name: 'Atelier No. 9 Live',
        description: 'Live collection notes.',
        season: 'Couture 2026',
        designerSlug: 'maison-lumiere',
        designerName: 'Maison Lumière',
        designCount: 14,
      }),
      collectionSummaryDto(),
    ]);

    expect(directory).toHaveLength(2);
    expect(directory[0]).toMatchObject({
      name: 'Atelier No. 9 Live',
      slug: 'atelier-no-9',
      house: 'Maison Lumière',
      houseSlug: 'maison-lumiere',
      houseKind: 'Brand',
      category: 'Couture',
      season: 'Couture 2026',
      year: 2026,
      description: 'Live collection notes.',
      lookCount: 14,
      mark: 'ML',
      featured: true,
      trending: true,
      verified: true,
    });
    expect(directory[1]).toMatchObject({
      name: 'Noir Chapter',
      slug: 'noir-chapter',
      house: 'Amara Okafor',
      houseSlug: 'amara-okafor',
      houseKind: 'Designer',
      category: 'Ready-to-Wear',
      season: 'Resort 2026',
      year: 2026,
      description: 'A live capsule.',
      lookCount: 6,
      mark: 'AO',
      featured: false,
      trending: false,
      verified: true,
      independent: true,
      collaborative: false,
      archive: false,
      tags: [],
    });
  });

  it('maps a live collection detail with designs, lookbook and materials', () => {
    const profile = collectionDetailToProfile(collectionDetailDto());

    expect(profile).toMatchObject({
      name: 'Noir Chapter',
      slug: 'noir-chapter',
      house: 'Amara Okafor',
      houseSlug: 'amara-okafor',
      season: 'Couture 2026',
      year: 2026,
      description: 'A live evening story.',
      lookCount: 2,
      shareUrl: 'https://adorzia.com/collections/noir-chapter',
    });
    expect(profile.houseIdentity).toMatchObject({
      name: 'Amara Okafor',
      slug: 'amara-okafor',
      href: '/designers/amara-okafor',
      mark: 'AO',
    });
    expect(profile.leadDesigner).toMatchObject({
      name: 'Amara Okafor',
      slug: 'amara-okafor',
      href: '/designers/amara-okafor',
    });
    expect(profile.story.paragraphs[0]).toBe('A live evening story.');
    expect(profile.creations).toHaveLength(2);
    expect(profile.creations[0]).toMatchObject({
      name: 'Velvet Noir Gown',
      slug: 'velvet-noir-gown',
      type: 'Eveningwear',
      description: 'After dark',
      materials: 'Silk velvet, Beading',
      edition: 'Couture 2026',
    });
    expect(profile.creations[1]?.description).toBe('A draped column gown.');
    expect(profile.lookbook).toHaveLength(2);
    expect(profile.lookbook[0]).toMatchObject({
      number: '01',
      title: 'Velvet Noir Gown',
      description: 'After dark',
      finish: 'Eveningwear',
    });
    expect(profile.lookbook[1]).toMatchObject({
      number: '02',
      title: 'Ivory Drape',
      description: 'A draped column gown.',
    });
    expect(profile.materials.map((material) => material.name)).toEqual([
      'Silk velvet',
      'Beading',
    ]);
  });

  it('maps a live creation detail with gallery, designer and collection links', () => {
    const profile = creationDetailToProfile(creationDto());

    expect(profile).toMatchObject({
      name: 'Velvet Noir Gown',
      slug: 'velvet-noir-gown',
      type: 'Eveningwear',
      edition: 'Couture 2026',
      materials: 'Silk velvet, Beading',
      season: 'Couture 2026',
      year: 2026,
      verified: true,
      href: '/collections/noir-chapter/velvet-noir-gown',
      shareUrl: 'https://adorzia.com/collections/noir-chapter/velvet-noir-gown',
    });
    expect(profile.description).toBe('After dark');
    expect(profile.designer).toMatchObject({
      name: 'Amara Okafor',
      slug: 'amara-okafor',
      href: '/designers/amara-okafor',
      mark: 'AO',
      verified: true,
    });
    expect(profile.houseIdentity).toMatchObject({
      name: 'Amara Okafor',
      slug: 'amara-okafor',
      href: '/designers/amara-okafor',
    });
    expect(profile.collection).toMatchObject({
      name: 'Noir Chapter',
      slug: 'noir-chapter',
      href: '/collections/noir-chapter',
      houseName: 'Amara Okafor',
      houseHref: '/designers/amara-okafor',
    });
    expect(profile.gallery[0]).toMatchObject({
      number: '01',
      view: 'Front view',
      caption: 'Front view caption',
    });
    expect(profile.story.paragraphs[0]).toBe('After dark');
    expect(profile.passport).toMatchObject({
      piece: 'Velvet Noir Gown',
      collection: 'Noir Chapter',
    });
  });

  it('maps a live design passport snapshot with attribution records', () => {
    const profile = passportSnapshotToProfile(designPassportSnapshot());

    expect(profile).toMatchObject({
      id: 'ADZ-2026-0001',
      piece: 'Velvet Noir Gown',
      pieceType: 'Eveningwear',
      edition: 'Edition 01',
      description: 'An after-dark silhouette',
      status: 'Verified',
      verified: true,
      issued: '10 Feb 2026',
      source: 'collection',
      qrPayload: 'https://adorzia.com/verify?code=ADZ-2026-0001',
      verifyHref: '/verify?passport=ADZ-2026-0001',
      shareUrl: 'https://adorzia.com/design-passport/ADZ-2026-0001',
      reportHref: '/report-attribution?passport=ADZ-2026-0001',
      creationHref: null,
    });
    expect(profile.gallery[0]).toMatchObject({
      number: '01',
      view: 'Velvet gown front view',
      caption: 'Look one',
    });
    expect(profile.house).toMatchObject({
      name: 'House of Okafor',
      slug: 'amara-okafor',
      href: '/designers/amara-okafor',
      verified: true,
    });
    expect(profile.leadDesigner).toMatchObject({
      name: 'Amara Okafor',
      href: '/designers/amara-okafor',
    });
    expect(profile.contributors[0]).toMatchObject({
      name: 'Nia Adeyemi',
      role: 'Textile artist',
      craft: 'Handloom',
      initials: 'NA',
    });
    expect(profile.collection).toMatchObject({
      season: 'Couture 2026',
      year: '2026',
      category: 'Eveningwear',
    });
    expect(profile.materials[0]).toMatchObject({
      name: 'Silk velvet',
      role: 'Primary cloth',
      note: 'Hand-dyed.',
    });
    expect(profile.techniques[0]).toMatchObject({
      name: 'Hand finishing',
      hours: '40+ hrs',
    });
    expect(profile.verification).toMatchObject({
      holder: 'Amara Okafor',
      checks: ['Designer identity verified'],
    });
    expect(profile.attributionHistory[0]).toEqual({
      date: '12 Feb 2026',
      stage: 'Verification',
      title: 'Passport verified',
      description: 'Signed attestation logged.',
    });
  });

  it('maps a designer passport snapshot and resolves verify responses', () => {
    const designer = passportSnapshotToProfile(designerPassportSnapshot());

    expect(designer).toMatchObject({
      id: 'ADZ-DES-2026-0002',
      piece: 'Amara Okafor · Designer Passport',
      pieceType: 'Designer Passport',
      edition: 'Designer credential',
      description: 'Verified independent couture atelier.',
      status: 'Active',
      verified: true,
      issued: '15 Jan 2026',
      source: 'designer',
      coDesigners: [],
      contributors: [],
      creationHref: null,
      productUrl: null,
    });
    expect(designer.house).toMatchObject({
      name: 'House of Okafor',
      href: '/designers/amara-okafor',
    });
    expect(designer.verification.checks).toEqual(['Identity verified']);
    expect(designer.attributionHistory[0]).toMatchObject({
      stage: 'Issued',
      title: 'Designer passport issued',
    });

    const verified = verifyDtoToProfile(verifyDto(designPassportSnapshot()));
    expect(verified).not.toBeNull();
    expect(verified?.verified).toBe(true);
    expect(verified?.verification.ledger).toBe('Studio attestation');

    const invalidAttestation = verifyDtoToProfile(
      verifyDto(designPassportSnapshot(), {
        attestationVerification: {
          checked: true,
          valid: false,
          reason: 'Signature mismatch',
        },
      }),
    );
    expect(invalidAttestation?.verified).toBe(false);

    expect(
      verifyDtoToProfile(
        verifyDto(designPassportSnapshot(), { found: false, snapshot: null }),
      ),
    ).toBeNull();
  });

  it('maps live search items into categorised search results', () => {
    const results = searchItemsToResults([
      searchItemDto(),
      searchItemDto({
        entityType: 'collection',
        entityId: 'collection-1',
        slug: 'noir-chapter',
        title: 'Noir Chapter',
        snippet: 'A live evening story.',
        updatedAt: '2026-03-05T10:00:00.000Z',
      }),
      searchItemDto({
        entityType: 'design',
        entityId: 'design-1',
        slug: 'velvet-noir-gown',
        title: 'Velvet Noir Gown',
        snippet: 'Structured velvet evening gown.',
        updatedAt: '2026-03-06T10:00:00.000Z',
      }),
      searchItemDto({
        entityType: 'passport',
        entityId: 'passport-1',
        slug: 'ADZ-2026-0001',
        title: 'Velvet Noir Gown · Design Passport',
        snippet: 'Recorded on a verified passport.',
        updatedAt: '2026-03-07T10:00:00.000Z',
      }),
      searchItemDto({
        entityType: 'publication',
        entityId: 'publication-1',
        slug: 'aw26-lookbook',
        title: 'AW26 Lookbook',
        snippet: 'Silhouettes for the new season.',
        verified: false,
        updatedAt: '2026-03-08T10:00:00.000Z',
      }),
      searchItemDto({
        entityType: 'credit',
        entityId: 'credit-1',
        slug: null,
        title: 'Runway Gown Credit',
        snippet: 'Verified creative credit.',
        updatedAt: '2026-03-09T10:00:00.000Z',
      }),
    ]);

    expect(results).toHaveLength(6);
    expect(results[0]).toEqual({
      id: 'designer-designer-1',
      category: 'Designers',
      title: 'Amara Okafor',
      subtitle: 'amara-okafor',
      description: 'Couture studio in Lagos.',
      href: '/designers/amara-okafor',
      mark: 'AO',
      tone: 'from-[#987367] via-[#d6b7a2] to-[#e6d6c7]',
      meta: ['Designer', '2026-03-04'],
      verified: true,
      featured: false,
      date: '2026-03-04',
      keywords: [
        'Amara Okafor',
        'amara-okafor',
        'Couture studio in Lagos.',
        'Designer',
      ],
    });
    expect(results[1]).toMatchObject({
      id: 'collection-collection-1',
      category: 'Collections',
      href: '/collections/noir-chapter',
      tone: 'from-[#3b514c] via-[#769187] to-[#d2d3bd]',
      meta: ['Collection', '2026-03-05'],
    });
    expect(results[2]).toMatchObject({
      id: 'design-design-1',
      category: 'Fashion Creations',
      href: '/designs/velvet-noir-gown',
    });
    expect(results[3]).toMatchObject({
      id: 'passport-passport-1',
      category: 'Design Passports',
      href: '/design-passport/ADZ-2026-0001',
    });
    expect(results[4]).toMatchObject({
      id: 'publication-publication-1',
      category: 'Editorial',
      href: '/editorial/aw26-lookbook',
      verified: false,
      tone: 'from-[#987367] via-[#d6b7a2] to-[#e6d6c7]',
    });
    expect(results[5]).toMatchObject({
      id: 'credit-credit-1',
      category: 'Editorial',
      subtitle: 'credit',
      href: '/collections/credit-1',
      mark: 'RG',
      meta: ['Credit', '2026-03-09'],
    });
    expect(searchItemsToResults([])).toEqual([]);
  });
});

describe('Discovery SSR renders the fixture catalog without fetching', () => {
  afterEach(() => {
    fetchState.handler = null;
    fetchState.requests.length = 0;
  });

  it('serves fixture designers, collections, profiles, passports and search until hydration', () => {
    const { requests } = recordFetch(() => {
      throw new Error('SSR must not call the catalog API');
    });

    const designersHtml = renderAtPath('/designers');
    expect(designersHtml).toContain('Amara Okafor');

    const collectionHtml = renderAtPath('/collections/the-quiet-form');
    expect(collectionHtml).toContain('The Quiet Form');

    const sampleId = getSamplePassportId();
    expect(sampleId).toBeTruthy();
    if (sampleId) {
      const sampleProfile = getPassportProfile(sampleId);
      const passportHtml = renderAtPath(`/design-passport/${sampleId}`);
      expect(passportHtml).toContain(escapeHtml(sampleId));
      if (sampleProfile) {
        expect(passportHtml).toContain(escapeHtml(sampleProfile.piece));
      }

      const verifyHtml = renderAtPath('/verify', `?passport=${sampleId}`);
      expect(verifyHtml).toContain('Verified Record');
      expect(verifyHtml).toContain(escapeHtml(sampleId));
    }

    const searchHtml = renderAtPath('/search', '?q=velvet');
    expect(searchHtml).toContain('href="/collections/velvet-noir"');

    expect(requests).toHaveLength(0);
  });
});
