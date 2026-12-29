import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { App } from '../src/app/App';
import { BRAND_DIRECTORY } from '../src/data/brands';
import {
  COLLABORATION_ARCHIVE,
  COLLABORATION_CAMPAIGNS,
  COLLABORATIONS,
  EMERGING_TALENT_PARTNERSHIPS,
  FEATURED_COLLABORATIONS,
  INDEPENDENT_PARTNERSHIPS,
  LATEST_COLLABORATIONS,
  OPEN_COLLABORATION_OPPORTUNITIES,
  getCollaborationBySlug,
} from '../src/data/collaborations';
import { COLLECTION_DIRECTORY } from '../src/data/collections';
import { CollaborationsPage } from '../src/pages/CollaborationsPage';

const html = renderToStaticMarkup(<CollaborationsPage />);

const SECTION_IDS = [
  'collaborations-hero-heading',
  'featured-collaborations-heading',
  'latest-collaborations-heading',
  'collaboration-campaigns-heading',
  'independent-partnerships-heading',
  'emerging-partnerships-heading',
  'open-opportunities-heading',
  'collaboration-archive-heading',
  'post-collaboration-heading',
];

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

describe('Collaborations homepage', () => {
  it('builds collaboration records across brands, independent studios and emerging talent', () => {
    expect(COLLABORATIONS.length).toBeGreaterThanOrEqual(20);
    expect(new Set(COLLABORATIONS.map((item) => item.slug)).size).toBe(
      COLLABORATIONS.length,
    );

    expect(FEATURED_COLLABORATIONS).toHaveLength(4);
    expect(
      FEATURED_COLLABORATIONS.every(
        (item) =>
          item.featured && !item.archive && item.kind === 'Brand × Designer',
      ),
    ).toBe(true);

    expect(LATEST_COLLABORATIONS).toHaveLength(6);
    expect(LATEST_COLLABORATIONS.every((item) => !item.archive)).toBe(true);
    const latestDates = LATEST_COLLABORATIONS.map((item) => item.isoDate);
    expect(latestDates).toEqual([...latestDates].sort().reverse());

    expect(COLLABORATION_CAMPAIGNS).toHaveLength(3);
    for (const campaign of COLLABORATION_CAMPAIGNS) {
      expect(
        COLLECTION_DIRECTORY.some(
          (collection) => collection.slug === campaign.collectionSlug,
        ),
      ).toBe(true);
      expect(campaign.highlights).toHaveLength(3);
    }

    expect(INDEPENDENT_PARTNERSHIPS).toHaveLength(4);
    expect(
      INDEPENDENT_PARTNERSHIPS.every(
        (item) =>
          item.kind === 'Independent Partnership' &&
          !item.archive &&
          item.brand.role === 'Independent designer' &&
          item.brand.href.startsWith('/designers/'),
      ),
    ).toBe(true);

    expect(EMERGING_TALENT_PARTNERSHIPS).toHaveLength(6);
    expect(
      EMERGING_TALENT_PARTNERSHIPS.every(
        (item) =>
          item.kind === 'Emerging Talent Partnership' &&
          !item.archive &&
          item.designer.role === 'Emerging talent',
      ),
    ).toBe(true);

    expect(OPEN_COLLABORATION_OPPORTUNITIES.length).toBeGreaterThan(0);
    for (const opportunity of OPEN_COLLABORATION_OPPORTUNITIES) {
      const brand = BRAND_DIRECTORY.find(
        (entry) => entry.slug === opportunity.brandSlug,
      );
      expect(brand?.seekingDesigners).toBe(true);
      expect(opportunity.href).toBe(`/brands/${opportunity.brandSlug}`);
      expect(opportunity.seekingFor.length).toBeGreaterThan(0);
    }

    expect(COLLABORATION_ARCHIVE).toHaveLength(4);
    expect(COLLABORATION_ARCHIVE.every((item) => item.archive)).toBe(true);

    const featured = getCollaborationBySlug('vela-studio-amara-okafor');
    expect(featured?.title).toBe('Vela Studio × Amara Okafor');
    expect(getCollaborationBySlug('VELA-STUDIO-AMARA-OKAFOR')?.slug).toBe(
      'vela-studio-amara-okafor',
    );
    expect(getCollaborationBySlug('no-such-collaboration')).toBeNull();
  });

  it('renders all nine sections in order', () => {
    let previousIndex = -1;
    for (const id of SECTION_IDS) {
      const index = html.indexOf(`id="${id}"`);
      expect(index, id).toBeGreaterThan(-1);
      expect(index, id).toBeGreaterThan(previousIndex);
      previousIndex = index;
    }

    for (const heading of [
      'Where Creative Visions Meet.',
      'Featured Brand × Designer Collaborations',
      'Latest Collaborations',
      'Collaboration Campaigns',
      'Independent Designer Partnerships',
      'Emerging Talent Partnerships',
      'Open Collaboration Opportunities',
      'Collaboration Archive',
      'Post a Collaboration',
    ]) {
      expect(html).toContain(heading);
    }
  });

  it('renders the hero and page introduction', () => {
    const preview = FEATURED_COLLABORATIONS[0];
    expect(preview).toBeDefined();
    if (!preview) return;

    expect(html).toContain('Collaborations');
    expect(html).toContain('href="#featured-collaborations"');
    expect(html).toContain('Explore Featured Collaborations');
    expect(html).toContain('href="#post-collaboration"');
    for (const label of [
      'Live collaborations',
      'Campaigns',
      'Open briefs',
      'Archive entries',
    ]) {
      expect(html).toContain(label);
    }
    expect(html).toContain(escapeHtml(preview.title));
    expect(html).toContain(escapeHtml(preview.description));
    expect(html).toContain(`href="/collaborations/${preview.slug}"`);
  });

  it('renders featured and latest collaborations', () => {
    for (const collaboration of [
      ...FEATURED_COLLABORATIONS,
      ...LATEST_COLLABORATIONS,
    ]) {
      expect(html).toContain(escapeHtml(collaboration.title));
      expect(html).toContain(escapeHtml(collaboration.description));
      expect(html).toContain(escapeHtml(collaboration.outcome));
      expect(html).toContain(`href="/collaborations/${collaboration.slug}"`);
    }
    for (const collaboration of FEATURED_COLLABORATIONS) {
      expect(html).toContain(escapeHtml(collaboration.brand.name));
      expect(html).toContain(escapeHtml(collaboration.designer.name));
    }
    for (const collaboration of LATEST_COLLABORATIONS) {
      expect(html).toContain(escapeHtml(collaboration.published));
      expect(html).toContain(escapeHtml(collaboration.season));
    }
    expect(html).toContain('View collaboration');
    expect(html).toContain('href="#collaboration-archive"');
    expect(html).toContain('Browse the Archive');
  });

  it('renders collaboration campaigns linked to their collections', () => {
    for (const campaign of COLLABORATION_CAMPAIGNS) {
      expect(html).toContain(escapeHtml(campaign.title));
      expect(html).toContain(escapeHtml(campaign.kicker));
      expect(html).toContain(escapeHtml(campaign.status));
      expect(html).toContain(escapeHtml(campaign.description));
      expect(html).toContain(escapeHtml(campaign.collectionName));
      expect(html).toContain(`href="/collections/${campaign.collectionSlug}"`);
      expect(html).toContain(`${campaign.looks} looks`);
      for (const highlight of campaign.highlights) {
        expect(html).toContain(escapeHtml(highlight));
      }
    }
    expect(html).toContain('href="/collections"');
    expect(html).toContain('Explore Collections');
  });

  it('renders independent and emerging talent partnerships', () => {
    for (const collaboration of [
      ...INDEPENDENT_PARTNERSHIPS,
      ...EMERGING_TALENT_PARTNERSHIPS,
    ]) {
      expect(html).toContain(escapeHtml(collaboration.title));
      expect(html).toContain(escapeHtml(collaboration.description));
      expect(html).toContain(escapeHtml(collaboration.outcome));
      expect(html).toContain(`href="/collaborations/${collaboration.slug}"`);
      expect(html).toContain(`href="${collaboration.brand.href}"`);
      expect(html).toContain(`href="${collaboration.designer.href}"`);
    }
    expect(html).toContain('Independent');
    expect(html).toContain('Emerging talent');
    expect(html).toContain('href="/designers/emerging-talent"');
    expect(html).toContain('Discover Emerging Talent');
  });

  it('renders open collaboration opportunities', () => {
    for (const opportunity of OPEN_COLLABORATION_OPPORTUNITIES) {
      expect(html).toContain(escapeHtml(opportunity.title));
      expect(html).toContain(escapeHtml(opportunity.brand));
      expect(html).toContain(escapeHtml(opportunity.seekingFor));
      expect(html).toContain(escapeHtml(opportunity.type));
      expect(html).toContain(escapeHtml(opportunity.location));
      expect(html).toContain(escapeHtml(opportunity.commitment));
      expect(html).toContain(escapeHtml(opportunity.posted));
      expect(html).toContain(`href="${opportunity.href}"`);
    }
    expect(html).toContain('Looking for');
    expect(html).toContain('Explore All Opportunities');
    expect(html).toContain('href="/opportunities"');
  });

  it('renders the collaboration archive', () => {
    for (const collaboration of COLLABORATION_ARCHIVE) {
      expect(html).toContain(escapeHtml(collaboration.title));
      expect(html).toContain(escapeHtml(collaboration.description));
      expect(html).toContain(escapeHtml(collaboration.kind));
      expect(html).toContain(collaboration.year);
      expect(html).toContain(`href="/collaborations/${collaboration.slug}"`);
    }
    expect(html).toContain('Archive');
    expect(html).toContain('href="#latest-collaborations"');
    expect(html).toContain('See Latest Collaborations');
  });

  it('renders the post a collaboration form and CTAs', () => {
    expect(html).toContain('id="post-collaboration"');
    expect(html).toContain('id="post-collaboration-title"');
    expect(html).toContain('id="post-collaboration-party"');
    expect(html).toContain('id="post-collaboration-email"');
    expect(html).toContain('id="post-collaboration-brief"');

    for (const label of [
      'Collaboration title',
      'Posting as',
      'Contact email',
      'Collaboration brief',
      'Brand',
      'Independent designer',
      'Emerging talent',
    ]) {
      expect(html).toContain(label);
    }
    expect(html).toContain(
      'placeholder="e.g. Capsule collection with a textile designer"',
    );
    expect(html).toContain(
      'placeholder="Scope, timeline and the kind of partner you are looking for"',
    );
    expect(html).toContain('Post a Collaboration');
    expect(html).toContain('Join as Brand');
    expect(html).toContain('Join as Designer');
    expect(html).toContain('href="http://localhost:3002/join"');
    expect(html).toContain('href="http://localhost:3001/join"');
    expect(html).toContain('href="/opportunities"');
    for (const step of [
      'Reach designers and brands actively open to working together',
      'Keep your brief attached to verified profiles and design passports',
      'Track every response from one place in Adorzia Brand or Studio',
    ]) {
      expect(html).toContain(step);
    }
  });

  it('routes /collaborations and /collaborations/featured to the homepage', () => {
    for (const pathname of ['/collaborations', '/collaborations/featured']) {
      const routeHtml = renderAtPath(pathname);
      expect(routeHtml).toContain('Where Creative Visions Meet.');
      expect(routeHtml).toContain('Featured Brand × Designer Collaborations');
      expect(routeHtml).toContain('Post a Collaboration');
      expect(routeHtml).not.toContain('Bring your work into view.');
    }
  });
});
