import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { App } from '../src/app/App';
import {
  CREATIVE_ACHIEVEMENTS,
  CREATIVE_JOURNEY,
  DESIGNER_BIOGRAPHY,
  DESIGNER_PORTRAIT,
  DESIGNER_PROFILE_CTA,
  EXCLUSIVE_INTERVIEW,
  FEATURED_DESIGNER_COLLECTIONS,
  PREVIOUS_FEATURED_DESIGNERS,
  SIGNATURE_CREATIONS,
} from '../src/data/designerOfTheMonth';
import { DesignerOfTheMonthPage } from '../src/pages/DesignerOfTheMonthPage';

const html = renderToStaticMarkup(<DesignerOfTheMonthPage />);

const SECTION_IDS = [
  'designer-portrait-heading',
  'designer-biography-heading',
  'creative-journey-heading',
  'signature-creations-heading',
  'featured-collections-heading',
  'creative-achievements-heading',
  'exclusive-interview-heading',
  'view-designer-profile-heading',
  'previous-featured-designers-heading',
];

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#x27;');
}

function renderAtPath(pathname: string) {
  const descriptor = Object.getOwnPropertyDescriptor(globalThis, 'window');
  Object.defineProperty(globalThis, 'window', {
    configurable: true,
    value: { location: { pathname, search: '' } },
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

describe('Designer of the Month data', () => {
  it('builds a complete feature for Amara Okafor', () => {
    expect(DESIGNER_PORTRAIT.designer.slug).toBe('amara-okafor');
    expect(DESIGNER_PORTRAIT.month).toBe('March 2026');
    expect(DESIGNER_PORTRAIT.profileHref).toBe('/designers/amara-okafor');
    expect(DESIGNER_PORTRAIT.collectionHref).toBe('/collections/velvet-noir');
    expect(DESIGNER_BIOGRAPHY.paragraphs.length).toBeGreaterThanOrEqual(4);
    expect(DESIGNER_BIOGRAPHY.facts.length).toBeGreaterThanOrEqual(6);
    expect(DESIGNER_BIOGRAPHY.pillars).toHaveLength(4);
    expect(CREATIVE_JOURNEY.length).toBeGreaterThanOrEqual(6);
    expect(SIGNATURE_CREATIONS).toHaveLength(4);
    expect(FEATURED_DESIGNER_COLLECTIONS).toHaveLength(4);
    expect(CREATIVE_ACHIEVEMENTS).toHaveLength(4);
    expect(EXCLUSIVE_INTERVIEW.exchanges.length).toBeGreaterThanOrEqual(5);
    expect(DESIGNER_PROFILE_CTA.profileHref).toBe('/designers/amara-okafor');
    expect(PREVIOUS_FEATURED_DESIGNERS).toHaveLength(6);

    expect(
      SIGNATURE_CREATIONS.every((creation) =>
        creation.href.startsWith('/collections/'),
      ),
    ).toBe(true);
    expect(
      FEATURED_DESIGNER_COLLECTIONS.every((collection) =>
        collection.href.startsWith('/collections/'),
      ),
    ).toBe(true);
    expect(
      PREVIOUS_FEATURED_DESIGNERS.every(
        (designer) =>
          designer.href === `/designers/${designer.slug}` &&
          designer.collectionHref.startsWith('/collections/'),
      ),
    ).toBe(true);
  });
});

describe('Designer of the Month page', () => {
  it('renders all nine sections in order', () => {
    let previousIndex = -1;
    for (const id of SECTION_IDS) {
      const index = html.indexOf(`id="${id}"`);
      expect(index, id).toBeGreaterThan(-1);
      expect(index, id).toBeGreaterThan(previousIndex);
      previousIndex = index;
    }

    for (const heading of [
      'Designer Portrait',
      'Designer Biography',
      'Creative Journey',
      'Signature Creations',
      'Featured Collections',
      'Creative Achievements',
      'Exclusive Interview',
      'View Designer Profile',
      'Previous Featured Designers',
    ]) {
      expect(html).toContain(heading);
    }
  });

  it('renders the portrait, biography and creative journey', () => {
    const designer = DESIGNER_PORTRAIT.designer;
    expect(html).toContain(escapeHtml(designer.name));
    expect(html).toContain(escapeHtml(designer.tagline));
    expect(html).toContain(escapeHtml(DESIGNER_PORTRAIT.month));
    expect(html).toContain(escapeHtml(DESIGNER_PORTRAIT.citation));
    expect(html).toContain(escapeHtml(DESIGNER_PORTRAIT.quote));
    expect(html).toContain(escapeHtml(DESIGNER_PORTRAIT.spotlightNote));
    expect(html).toContain(`href="${DESIGNER_PORTRAIT.profileHref}"`);
    expect(html).toContain(`href="${DESIGNER_PORTRAIT.collectionHref}"`);
    expect(html).toContain('href="/spotlight"');
    for (const badge of DESIGNER_PORTRAIT.badges) {
      expect(html).toContain(escapeHtml(badge));
    }
    for (const stat of DESIGNER_PORTRAIT.stats) {
      expect(html).toContain(escapeHtml(stat.label));
    }

    for (const paragraph of DESIGNER_BIOGRAPHY.paragraphs) {
      expect(html).toContain(escapeHtml(paragraph));
    }
    for (const highlight of DESIGNER_BIOGRAPHY.highlights) {
      expect(html).toContain(escapeHtml(highlight));
    }
    for (const fact of DESIGNER_BIOGRAPHY.facts) {
      expect(html).toContain(escapeHtml(fact.label));
      expect(html).toContain(escapeHtml(fact.value));
    }
    for (const pillar of DESIGNER_BIOGRAPHY.pillars) {
      expect(html).toContain(escapeHtml(pillar.label));
      expect(html).toContain(escapeHtml(pillar.value));
    }

    for (const entry of CREATIVE_JOURNEY) {
      expect(html).toContain(escapeHtml(entry.title));
      expect(html).toContain(escapeHtml(entry.stage));
      expect(html).toContain(escapeHtml(entry.description));
      expect(html).toContain(escapeHtml(entry.year));
    }
  });

  it('renders signature creations, featured collections and creative achievements', () => {
    for (const creation of SIGNATURE_CREATIONS) {
      expect(html).toContain(escapeHtml(creation.name));
      expect(html).toContain(escapeHtml(creation.type));
      expect(html).toContain(escapeHtml(creation.description));
      expect(html).toContain(escapeHtml(creation.materials));
      expect(html).toContain(escapeHtml(creation.collectionName));
      expect(html).toContain(escapeHtml(creation.passportId));
      expect(html).toContain(`href="${creation.href}"`);
    }

    for (const collection of FEATURED_DESIGNER_COLLECTIONS) {
      expect(html).toContain(escapeHtml(collection.name));
      expect(html).toContain(escapeHtml(collection.honour));
      expect(html).toContain(escapeHtml(collection.description));
      expect(html).toContain(escapeHtml(collection.citation));
      expect(html).toContain(escapeHtml(collection.season));
      expect(html).toContain(`href="${collection.href}"`);
    }

    for (const achievement of CREATIVE_ACHIEVEMENTS) {
      expect(html).toContain(escapeHtml(achievement.title));
      expect(html).toContain(escapeHtml(achievement.organisation));
      expect(html).toContain(escapeHtml(achievement.category));
      expect(html).toContain(escapeHtml(achievement.description));
      expect(html).toContain(escapeHtml(achievement.ctaLabel));
      expect(html).toContain(`href="${achievement.href}"`);
    }
  });

  it('renders the exclusive interview, profile CTA and previous designers', () => {
    expect(html).toContain(escapeHtml(EXCLUSIVE_INTERVIEW.title));
    expect(html).toContain(escapeHtml(EXCLUSIVE_INTERVIEW.standfirst));
    expect(html).toContain(escapeHtml(EXCLUSIVE_INTERVIEW.interviewer));
    expect(html).toContain(escapeHtml(EXCLUSIVE_INTERVIEW.readTime));
    expect(html).toContain(escapeHtml(EXCLUSIVE_INTERVIEW.quote));
    expect(html).toContain(`href="${EXCLUSIVE_INTERVIEW.editorialHref}"`);
    expect(html).toContain(escapeHtml(EXCLUSIVE_INTERVIEW.editorialLabel));
    for (const topic of EXCLUSIVE_INTERVIEW.topics) {
      expect(html).toContain(escapeHtml(topic));
    }
    for (const exchange of EXCLUSIVE_INTERVIEW.exchanges) {
      expect(html).toContain(escapeHtml(exchange.question));
      expect(html).toContain(escapeHtml(exchange.answer));
    }

    expect(html).toContain(escapeHtml(DESIGNER_PROFILE_CTA.description));
    expect(html).toContain(escapeHtml(DESIGNER_PROFILE_CTA.profileLabel));
    expect(html).toContain(`href="${DESIGNER_PROFILE_CTA.profileHref}"`);
    for (const highlight of DESIGNER_PROFILE_CTA.highlights) {
      expect(html).toContain(escapeHtml(highlight));
    }
    for (const action of DESIGNER_PROFILE_CTA.actions) {
      expect(html).toContain(escapeHtml(action.label));
      expect(html).toContain(`href="${action.href}"`);
    }

    for (const featured of PREVIOUS_FEATURED_DESIGNERS) {
      expect(html).toContain(escapeHtml(featured.name));
      expect(html).toContain(escapeHtml(featured.month));
      expect(html).toContain(escapeHtml(featured.year));
      expect(html).toContain(escapeHtml(featured.specialisation));
      expect(html).toContain(escapeHtml(featured.citation));
      expect(html).toContain(escapeHtml(featured.collectionName));
      expect(html).toContain(`href="${featured.href}"`);
      expect(html).toContain(`href="${featured.collectionHref}"`);
    }
  });

  it('routes /spotlight/designer-of-the-month and keeps Spotlight routes working', () => {
    for (const path of [
      '/spotlight/designer-of-the-month',
      '/spotlight/designer',
    ]) {
      const routeHtml = renderAtPath(path);
      expect(routeHtml).toContain('Designer Portrait');
      expect(routeHtml).toContain('Amara Okafor');
      expect(routeHtml).toContain('Exclusive Interview');
      expect(routeHtml).toContain('Previous Featured Designers');
    }

    const spotlightHtml = renderAtPath('/spotlight');
    expect(spotlightHtml).toContain(
      'Where Creative Excellence Takes Centre Stage.',
    );
    expect(spotlightHtml).toContain('href="/spotlight/designer-of-the-month"');

    const profileHtml = renderAtPath('/designers/amara-okafor');
    expect(profileHtml).toContain('Public Designer Profile');
  });
});
