import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

interface RecordedRequest {
  url: URL;
  method: string;
  headers: Record<string, string>;
  body: unknown;
}

interface FetchState {
  handler: ((request: RecordedRequest) => unknown) | null;
  requests: RecordedRequest[];
}

const { getAccessTokenMock, isAuthenticatedMock, fetchState } = vi.hoisted(
  () => {
    // The API client captures the global fetch when its module is imported,
    // so the stub must be installed before module evaluation.
    const state: FetchState = { handler: null, requests: [] };
    const fetchMock = vi.fn(
      async (input: RequestInfo | URL, init?: RequestInit) => {
        const url = new URL(String(input), 'http://localhost');
        const headers = (init?.headers ?? {}) as Record<string, string>;
        const body = init?.body ? JSON.parse(String(init.body)) : undefined;
        const request: RecordedRequest = {
          url,
          method: (init?.method ?? 'GET').toUpperCase(),
          headers,
          body,
        };
        state.requests.push(request);
        if (!state.handler) {
          return new Response(
            JSON.stringify({
              data: null,
              meta: {
                requestId: 'req-test',
                timestamp: new Date().toISOString(),
              },
            }),
            {
              status: 200,
              headers: { 'content-type': 'application/json' },
            },
          );
        }
        return new Response(
          JSON.stringify({
            data: state.handler(request),
            meta: {
              requestId: 'req-test',
              timestamp: new Date().toISOString(),
            },
          }),
          {
            status: 200,
            headers: { 'content-type': 'application/json' },
          },
        );
      },
    );
    globalThis.fetch = fetchMock as unknown as typeof fetch;
    return {
      getAccessTokenMock: vi.fn(async () => 'studio-token'),
      isAuthenticatedMock: vi.fn(() => true),
      fetchState: state,
    };
  },
);

vi.mock('../src/services/auth', () => ({
  getAccessToken: getAccessTokenMock,
  isAuthenticated: isAuthenticatedMock,
}));

import { usePortfolioStore } from '../src/features/portfolio/store/usePortfolioStore';
import {
  designDtoToPortfolioProject,
  designerPassportSummary,
  editableProfileToUpdatePayload,
  publicationDtoToRecord,
  publicationRecordToCreatePayload,
  creditDtoToDesignCredit,
} from '../src/services/live/studioMappers';
import type {
  OwnerCreditDto,
  OwnerDesignDto,
  OwnerDesignerPassportDto,
  OwnerProfileDto,
  OwnerPublicationDto,
} from '../src/services/live/studioDtos';
import { fetchOwnerCredits } from '../src/services/repositories/creditsRepository';
import { fetchDesignerPassport } from '../src/services/repositories/passportRepository';
import { fetchPortfolioProjects } from '../src/services/repositories/portfolioRepository';
import {
  applyOwnerProfile,
  fetchOwnerProfile,
  saveOwnerProfile,
} from '../src/services/repositories/profileRepository';
import { fetchPublications } from '../src/services/repositories/publicationsRepository';
import {
  resetProfileStore,
  useProfileStore,
} from '../src/stores/useProfileStore';

const DESIGN_ID = '11111111-1111-4111-8111-111111111111';
const COLLECTION_ID = '22222222-2222-4222-8222-222222222222';
const CREDIT_ID = '33333333-3333-4333-8333-333333333333';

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

function designDto(overrides: Partial<OwnerDesignDto> = {}): OwnerDesignDto {
  return {
    id: DESIGN_ID,
    profileId: 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',
    slug: 'velvet-noir-gown',
    title: 'Velvet Noir Gown',
    tagline: 'An after-dark silhouette',
    description: 'Structured velvet evening gown.',
    processStatement: 'Draped then hand-finished.',
    category: 'Eveningwear',
    discipline: 'fashion',
    client: 'Atelier Noir',
    role: 'Lead designer',
    season: 'AW26',
    year: 2026,
    tags: ['Velvet'],
    materials: ['Silk velvet'],
    visibility: 'public',
    featured: true,
    archivedAt: null,
    archiveReason: null,
    contentVersion: 2,
    createdAt: '2026-01-10T09:00:00.000Z',
    updatedAt: '2026-01-12T09:00:00.000Z',
    media: [
      {
        id: 'media-1',
        mediaAssetId: null,
        kind: 'image',
        caption: 'Look one',
        altText: 'Velvet gown front view',
        position: 0,
        isCover: true,
      },
    ],
    processStages: [
      {
        id: 'stage-1',
        phase: 'Draping',
        title: 'Draping study',
        description: 'Tested bias drape.',
        period: 'Week 2',
        position: 0,
      },
    ],
    collectionIds: [COLLECTION_ID],
    ...overrides,
  };
}

function publicationDto(
  overrides: Partial<OwnerPublicationDto> = {},
): OwnerPublicationDto {
  return {
    id: '44444444-4444-4444-8444-444444444444',
    profileId: 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',
    slug: 'aw26-lookbook',
    title: 'AW26 Lookbook',
    kind: 'lookbook',
    collectionId: null,
    brandOrgId: null,
    description: 'Silhouettes for the new season.',
    tags: ['Lookbook'],
    coverMediaId: null,
    status: 'published',
    currentRevision: 1,
    submittedAt: '2026-02-01T09:00:00.000Z',
    approvedAt: '2026-02-03T09:00:00.000Z',
    scheduledFor: null,
    publishedAt: '2026-02-04T09:00:00.000Z',
    unpublishedAt: null,
    contentVersion: 3,
    createdAt: '2026-01-30T09:00:00.000Z',
    updatedAt: '2026-02-04T09:00:00.000Z',
    designIds: [DESIGN_ID],
    designs: [
      {
        id: DESIGN_ID,
        slug: 'velvet-noir-gown',
        title: 'Velvet Noir Gown',
        visibility: 'public',
        position: 0,
      },
    ],
    attributions: [
      {
        id: 'attr-1',
        name: 'Ada Lovelace',
        role: 'Photographer',
        creditLabel: 'Photography',
        publicCredit: true,
        contributorProfileId: null,
        position: 0,
      },
    ],
    gates: [
      {
        gate: 'administrative',
        required: true,
        state: 'approved',
        decidedAt: '2026-02-02T09:00:00.000Z',
        note: null,
      },
    ],
    feedback: [
      {
        id: 'feedback-1',
        gate: 'administrative',
        reviewerDisplay: 'Ada Editor',
        reviewerRole: 'Editor',
        decision: 'approved',
        note: 'Ready for publication.',
        createdAt: '2026-02-02T09:00:00.000Z',
      },
    ],
    transitions: [
      {
        id: 'transition-1',
        fromStatus: 'draft',
        toStatus: 'submitted',
        actorType: 'owner',
        reason: null,
        occurredAt: '2026-02-01T09:00:00.000Z',
      },
    ],
    revisions: [],
    ...overrides,
  };
}

function creditDto(overrides: Partial<OwnerCreditDto> = {}): OwnerCreditDto {
  return {
    id: CREDIT_ID,
    creditCode: 'ADC-2026-0001',
    profileId: 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',
    brandId: null,
    brandName: 'Maison Lumiere',
    title: 'Runway collection',
    category: 'Eveningwear',
    roles: ['Lead designer'],
    summary: 'Designed the closing gown.',
    contribution: 'Pattern cutting and draping.',
    responsibilities: ['Draping', 'Fitting'],
    collaborators: [{ name: 'Ada Lovelace', role: 'Photographer' }],
    season: 'AW26',
    year: 2026,
    releaseDate: '2026-02-14T00:00:00.000Z',
    issuingOrganization: 'Maison Lumiere',
    designId: null,
    publicationId: null,
    collectionId: null,
    passportId: null,
    status: 'verified',
    submittedAt: '2026-02-01T09:00:00.000Z',
    brandConfirmedAt: '2026-02-05T09:00:00.000Z',
    verifiedAt: '2026-02-06T09:00:00.000Z',
    disputeReason: null,
    createdAt: '2026-02-01T09:00:00.000Z',
    updatedAt: '2026-02-06T09:00:00.000Z',
    events: [
      {
        id: 'event-1',
        fromStatus: 'submitted',
        toStatus: 'verified',
        actorType: 'admin',
        note: null,
        occurredAt: '2026-02-06T09:00:00.000Z',
      },
    ],
    ...overrides,
  };
}

function profileDto(overrides: Partial<OwnerProfileDto> = {}): OwnerProfileDto {
  return {
    id: 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',
    publicSlug: 'mira-solene',
    displayName: 'Mira Solene',
    headline: 'Couture tailoring studio',
    bio: { paragraphs: ['First paragraph.', 'Second paragraph.'] },
    quote: null,
    studioName: 'Atelier Solene',
    city: 'Paris',
    country: 'France',
    specialisations: ['Couture', 'Eveningwear'],
    skills: [],
    education: [],
    experience: [],
    socialLinks: { website: 'https://solene.example' },
    avatarAssetId: null,
    coverAssetId: null,
    availability: 'busy',
    profileVisibility: 'public',
    verificationStatus: 'verified',
    verifiedAt: '2026-01-05T09:00:00.000Z',
    publicRankOptIn: true,
    publishedAt: '2026-01-05T09:00:00.000Z',
    createdAt: '2026-01-01T09:00:00.000Z',
    updatedAt: '2026-01-05T09:00:00.000Z',
    ...overrides,
  };
}

function designerPassportDto(): OwnerDesignerPassportDto {
  return {
    id: 'pp-id',
    profileId: 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',
    passportCode: 'ADZ-DES-2026-0007',
    status: 'active',
    summary: 'Verified designer passport.',
    issuedAt: '2026-01-15T09:00:00.000Z',
    verifiedAt: '2026-01-15T09:00:00.000Z',
    nextReviewAt: '2027-01-15T09:00:00.000Z',
    revokedAt: null,
    revokeReason: null,
    contentVersion: 1,
    createdAt: '2026-01-15T09:00:00.000Z',
    updatedAt: '2026-01-15T09:00:00.000Z',
    designer: {
      id: 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',
      publicSlug: 'mira-solene',
      displayName: 'Mira Solene',
      studioName: 'Atelier Solene',
      country: 'France',
    },
    checks: [
      {
        id: 'check-1',
        checkKey: 'identity',
        label: 'Identity verified',
        verified: true,
        verifiedAt: '2026-01-15T09:00:00.000Z',
        expiresAt: null,
      },
    ],
  };
}

function stubBrowserWindow() {
  const original = Object.getOwnPropertyDescriptor(globalThis, 'window');
  Object.defineProperty(globalThis, 'window', {
    configurable: true,
    value: {
      location: {
        origin: 'http://localhost:3001',
        href: 'http://localhost:3001/',
        pathname: '/',
        search: '',
        hash: '',
      },
    },
  });
  return () => {
    if (original) {
      Object.defineProperty(globalThis, 'window', original);
    } else {
      Reflect.deleteProperty(globalThis, 'window');
    }
  };
}

function recordFetch(handler: (request: RecordedRequest) => unknown) {
  fetchState.requests.length = 0;
  fetchState.handler = handler;
  return { requests: fetchState.requests };
}

describe('Studio live DTO mappers', () => {
  it('maps the editable profile to a PATCH profile payload', () => {
    const payload = editableProfileToUpdatePayload(
      {
        name: 'Mira Solene',
        professionalTitle: 'Couture designer',
        studio: 'Atelier Solene',
        location: 'Paris, France',
        handle: 'mira-solene',
        headline: 'Couture tailoring studio',
        biography: 'First paragraph.\n\nSecond paragraph.',
        specializations: ['Couture', 'Eveningwear'],
        socialLinks: {
          website: ' https://solene.example ',
          instagram: '',
          linkedin: '',
          behance: '',
        },
      },
      'busy',
    );

    expect(payload).toEqual({
      displayName: 'Mira Solene',
      headline: 'Couture tailoring studio',
      bio: { paragraphs: ['First paragraph.', 'Second paragraph.'] },
      studioName: 'Atelier Solene',
      city: 'Paris',
      country: 'France',
      specialisations: ['Couture', 'Eveningwear'],
      socialLinks: { website: 'https://solene.example' },
      availability: 'busy',
    });
  });

  it('maps owner designs into portfolio projects with media and process stages', () => {
    const project = designDtoToPortfolioProject(designDto());

    expect(project).toMatchObject({
      id: DESIGN_ID,
      slug: 'velvet-noir-gown',
      title: 'Velvet Noir Gown',
      categoryId: 'eveningwear',
      discipline: 'fashion',
      year: '2026',
      visibility: 'public',
      featured: true,
      client: 'Atelier Noir',
    });
    expect(project.media).toHaveLength(1);
    expect(project.media[0]).toMatchObject({
      id: 'media-1',
      kind: 'image',
      isCover: true,
    });
    expect(project.process).toHaveLength(1);
    expect(project.process[0]).toMatchObject({
      id: 'stage-1',
      phase: 'Draping',
      title: 'Draping study',
    });
  });

  it('maps owner publications and builds create payloads', () => {
    const dto = publicationDto();
    const record = publicationDtoToRecord(dto);

    expect(record).toMatchObject({
      id: dto.id,
      title: 'AW26 Lookbook',
      kind: 'Lookbook',
      status: 'Published',
      progress: 100,
      adminApproval: 'Approved',
      description: 'Silhouettes for the new season.',
    });
    expect(record.feedback[0]).toMatchObject({
      reviewer: 'Ada Editor',
      decision: 'Approved',
      variant: 'success',
    });
    expect(record.attribution[0]).toMatchObject({
      id: 'attr-1',
      name: 'Ada Lovelace',
      credit: 'Photography',
    });
    expect(record.publicUrl).toContain('/publications/aw26-lookbook');

    const payload = publicationRecordToCreatePayload({
      ...record,
      attribution: [
        ...record.attribution,
        { id: 'attr-blank', name: '', role: '', credit: '', publicCredit: false, tone: 'muted' },
      ],
    });
    expect(payload).toEqual({
      title: 'AW26 Lookbook',
      kind: 'lookbook',
      description: 'Silhouettes for the new season.',
      tags: ['Lookbook'],
      attributions: [
        {
          name: 'Ada Lovelace',
          role: 'Photographer',
          creditLabel: 'Photography',
          publicCredit: true,
          position: 0,
        },
      ],
    });
  });

  it('maps owner credits and designer passports', () => {
    const credit = creditDtoToDesignCredit(creditDto());

    expect(credit).toMatchObject({
      id: 'ADC-2026-0001',
      serverId: CREDIT_ID,
      brand: 'Maison Lumiere',
      status: 'Verified',
      responsibilities: ['Draping', 'Fitting'],
      collaborators: ['Ada Lovelace · Photographer'],
      releaseDate: '2026-02-14',
    });

    expect(
      creditDtoToDesignCredit(
        creditDto({ status: 'disputed', responsibilities: null, collaborators: null }),
      ).status,
    ).toBe('Disputed');

    expect(designerPassportSummary(designerPassportDto())).toEqual({
      id: 'ADZ-DES-2026-0007',
      status: 'Active passport',
      issued: expect.stringContaining('Issued'),
      nextReview: expect.stringContaining('Next review'),
      summary: 'Verified designer passport.',
      verified: true,
    });
  });
});

describe('Studio live API cutover', () => {
  let restoreWindow: () => void;

  beforeEach(() => {
    restoreWindow = stubBrowserWindow();
    isAuthenticatedMock.mockReturnValue(true);
    getAccessTokenMock.mockClear();
    resetProfileStore();
    usePortfolioStore.getState().resetPortfolio();
  });

  afterEach(() => {
    fetchState.handler = null;
    fetchState.requests.length = 0;
    restoreWindow();
    resetProfileStore();
    usePortfolioStore.getState().resetPortfolio();
  });

  it('reads portfolio, publications, credits and passport from owner endpoints', async () => {
    const { requests } = recordFetch(({ url }) => {
      if (url.pathname.endsWith('/portfolio/designs')) {
        return page([designDto()]);
      }
      if (url.pathname.endsWith('/publications')) {
        return page([publicationDto()]);
      }
      if (url.pathname.endsWith('/credits')) {
        return page([creditDto()]);
      }
      if (url.pathname.endsWith('/passports/me')) {
        return designerPassportDto();
      }
      throw new Error(`Unexpected request: ${url.pathname}`);
    });

    const projects = await fetchPortfolioProjects();
    expect(projects).toHaveLength(1);
    expect(projects[0]?.id).toBe(DESIGN_ID);
    expect(projects[0]?.title).toBe('Velvet Noir Gown');

    const publications = await fetchPublications();
    expect(publications).toHaveLength(1);
    expect(publications[0]?.kind).toBe('Lookbook');

    const credits = await fetchOwnerCredits();
    expect(credits).toHaveLength(1);
    expect(credits[0]?.serverId).toBe(CREDIT_ID);

    const passport = await fetchDesignerPassport();
    expect(passport.passportCode).toBe('ADZ-DES-2026-0007');

    expect(requests).toHaveLength(4);
    for (const request of requests) {
      expect(request.headers.Authorization).toBe('Bearer studio-token');
      if (!request.url.pathname.endsWith('/passports/me')) {
        expect(request.url.searchParams.get('pageSize')).toBe('100');
      }
    }
  });

  it('persists profile edits via PATCH /profile and hydrates the store', async () => {
    const { requests } = recordFetch(() => profileDto());

    const loaded = await fetchOwnerProfile();
    applyOwnerProfile(loaded);
    expect(useProfileStore.getState().profile.name).toBe('Mira Solene');
    expect(useProfileStore.getState().availability).toBe('busy');

    const saved = await saveOwnerProfile(
      {
        ...useProfileStore.getState().profile,
        name: 'Mira Solene Updated',
        location: 'Lyon, France',
      },
      'available',
    );

    expect(saved?.name).toBe('Mira Solene');
    const patch = requests.find((request) => request.method === 'PATCH');
    expect(patch?.url.pathname).toContain('/profile');
    expect(patch?.body).toMatchObject({
      displayName: 'Mira Solene Updated',
      city: 'Lyon',
      country: 'France',
      availability: 'available',
    });
  });

  it('mirrors portfolio mutations to the owner design endpoints', async () => {
    const { requests } = recordFetch(({ method }) => {
      if (method === 'POST') return designDto();
      if (method === 'PATCH') return designDto({ title: 'Velvet Noir Gown Edited' });
      return designDto({ visibility: 'private' });
    });

    const [seed] = usePortfolioStore.getState().projects;
    expect(seed).toBeDefined();
    const draft = {
      ...seed!,
      id: 'local-draft-1',
      title: 'New velvet study',
    };
    usePortfolioStore.getState().saveProject(draft);
    await vi.waitFor(() => {
      expect(requests.some((request) => request.method === 'POST')).toBe(true);
    });
    const createRequest = requests.find((request) => request.method === 'POST');
    expect(createRequest?.url.pathname).toContain('/portfolio/designs');
    expect(createRequest?.headers['Idempotency-Key']).toBeTruthy();
    expect(createRequest?.headers['Idempotency-Key']?.length).toBeGreaterThanOrEqual(8);
    await vi.waitFor(() => {
      expect(
        usePortfolioStore
          .getState()
          .projects.some((project) => project.id === DESIGN_ID),
      ).toBe(true);
    });

    const edited = {
      ...designDtoToPortfolioProject(designDto()),
      title: 'Velvet Noir Gown Edited',
    };
    usePortfolioStore.getState().saveProject(edited);
    await vi.waitFor(() => {
      expect(requests.some((request) => request.method === 'PATCH')).toBe(true);
    });
    const patchRequest = requests.find((request) => request.method === 'PATCH');
    expect(patchRequest?.url.pathname).toContain(`/portfolio/designs/${DESIGN_ID}`);
    expect(patchRequest?.body).toMatchObject({ title: 'Velvet Noir Gown Edited' });

    usePortfolioStore.getState().setVisibility(DESIGN_ID, 'private');
    await vi.waitFor(() => {
      expect(requests.some((request) => request.method === 'PUT')).toBe(true);
    });
    const putRequest = requests.find((request) => request.method === 'PUT');
    expect(putRequest?.url.pathname).toContain(
      `/portfolio/designs/${DESIGN_ID}/visibility`,
    );
    expect(putRequest?.body).toEqual({ visibility: 'private' });
  });

  it('falls back to seeded fixtures when no OIDC session exists', async () => {
    isAuthenticatedMock.mockReturnValue(false);
    const { requests } = recordFetch(() => {
      throw new Error('fetch must not be called without a session');
    });

    const projects = await fetchPortfolioProjects();
    const publications = await fetchPublications();

    expect(projects.length).toBeGreaterThan(0);
    expect(publications.length).toBeGreaterThan(0);
    expect(requests).toHaveLength(0);
  });
});
