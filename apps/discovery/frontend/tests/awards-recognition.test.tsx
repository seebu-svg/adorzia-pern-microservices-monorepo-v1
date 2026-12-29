import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { App } from '../src/app/App';
import {
  AWARD_CATEGORIES,
  AWARD_RECIPIENTS,
  FEATURED_AWARDS,
  RECOGNITION_ARCHIVE,
  RECOGNIZED_COLLECTIONS,
  RECOGNIZED_DESIGNERS,
} from '../src/data/awardsRecognition';
import { AwardsRecognitionPage } from '../src/pages/AwardsRecognitionPage';

const html = renderToStaticMarkup(<AwardsRecognitionPage />);

const SECTION_IDS = [
  'featured-awards-heading',
  'award-categories-heading',
  'award-recipients-heading',
  'recognized-collections-heading',
  'recognized-designers-heading',
  'recognition-archive-heading',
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

describe('Awards & Recognition data', () => {
  it('assembles complete recognition datasets', () => {
    expect(FEATURED_AWARDS).toHaveLength(4);
    expect(FEATURED_AWARDS[0]?.recipientSlug).toBe('amara-okafor');
    expect(
      FEATURED_AWARDS.every(
        (award) =>
          award.href.startsWith('/') &&
          award.recipientHref === `/designers/${award.recipientSlug}`,
      ),
    ).toBe(true);

    expect(AWARD_CATEGORIES).toHaveLength(6);
    expect(
      AWARD_CATEGORIES.every(
        (category) =>
          category.count > 0 &&
          category.href.startsWith('/') &&
          category.ctaLabel.length > 0,
      ),
    ).toBe(true);
    expect(
      AWARD_CATEGORIES.reduce((total, category) => total + category.count, 0),
    ).toBe(RECOGNITION_ARCHIVE.length);

    expect(AWARD_RECIPIENTS).toHaveLength(6);
    expect(
      AWARD_RECIPIENTS.every(
        (recipient) =>
          recipient.profileHref === `/designers/${recipient.designer.slug}`,
      ),
    ).toBe(true);

    expect(RECOGNIZED_COLLECTIONS).toHaveLength(6);
    expect(
      RECOGNIZED_COLLECTIONS.every(
        (collection) => collection.href === `/collections/${collection.slug}`,
      ),
    ).toBe(true);

    expect(RECOGNIZED_DESIGNERS).toHaveLength(6);
    expect(
      RECOGNIZED_DESIGNERS.every(
        (recognized) =>
          recognized.profileHref === `/designers/${recognized.designer.slug}` &&
          recognized.collectionHref.startsWith('/collections/') &&
          recognized.honours.length >= 3 &&
          recognized.awardCount === recognized.honours.length,
      ),
    ).toBe(true);

    expect(RECOGNITION_ARCHIVE).toHaveLength(16);
    const years = RECOGNITION_ARCHIVE.map((entry) => Number(entry.year));
    expect(years).toEqual([...years].sort((a, b) => b - a));
    expect(
      RECOGNITION_ARCHIVE.every(
        (entry) =>
          entry.href.startsWith('/') &&
          entry.title.length > 0 &&
          entry.description.length > 0,
      ),
    ).toBe(true);
  });
});

describe('Awards & Recognition page', () => {
  it('renders all six sections in order', () => {
    let previousIndex = -1;
    for (const id of SECTION_IDS) {
      const index = html.indexOf(`id="${id}"`);
      expect(index, id).toBeGreaterThan(-1);
      expect(index, id).toBeGreaterThan(previousIndex);
      previousIndex = index;
    }

    for (const heading of [
      'Featured Awards',
      'Award Categories',
      'Award Recipients',
      'Recognized Collections',
      'Recognized Designers',
      'Recognition Archive',
    ]) {
      expect(html).toContain(heading);
    }
  });

  it('renders featured awards and award categories', () => {
    for (const award of FEATURED_AWARDS) {
      expect(html).toContain(escapeHtml(award.name));
      expect(html).toContain(escapeHtml(award.organisation));
      expect(html).toContain(escapeHtml(award.monogram));
      expect(html).toContain(escapeHtml(award.category));
      expect(html).toContain(escapeHtml(award.year));
      expect(html).toContain(escapeHtml(award.recipient));
      expect(html).toContain(escapeHtml(award.citation));
      expect(html).toContain(escapeHtml(award.description));
      expect(html).toContain(escapeHtml(award.scope));
      expect(html).toContain(`href="${award.href}"`);
    }
    expect(html).toContain('href="/spotlight"');

    for (const category of AWARD_CATEGORIES) {
      expect(html).toContain(escapeHtml(category.name));
      expect(html).toContain(escapeHtml(category.description));
      expect(html).toContain(escapeHtml(category.ctaLabel));
      expect(html).toContain(escapeHtml(category.mark));
      expect(html).toContain(`href="${category.href}"`);
      expect(html).toContain(
        `${category.count} ${category.count === 1 ? 'recognition' : 'recognitions'}`,
      );
    }
  });

  it('renders award recipients and recognized collections', () => {
    for (const recipient of AWARD_RECIPIENTS) {
      expect(html).toContain(escapeHtml(recipient.award));
      expect(html).toContain(escapeHtml(recipient.organisation));
      expect(html).toContain(escapeHtml(recipient.year));
      expect(html).toContain(escapeHtml(recipient.category));
      expect(html).toContain(escapeHtml(`Recognised for ${recipient.work}`));
      expect(html).toContain(escapeHtml(recipient.citation));
      expect(html).toContain(escapeHtml(recipient.designer.name));
      expect(html).toContain(escapeHtml(recipient.designer.specialisation));
      expect(html).toContain(`href="${recipient.profileHref}"`);
    }

    for (const collection of RECOGNIZED_COLLECTIONS) {
      expect(html).toContain(escapeHtml(collection.name));
      expect(html).toContain(escapeHtml(collection.house));
      expect(html).toContain(escapeHtml(collection.honour));
      expect(html).toContain(escapeHtml(collection.award));
      expect(html).toContain(escapeHtml(collection.citation));
      expect(html).toContain(escapeHtml(collection.description));
      expect(html).toContain(escapeHtml(collection.season));
      expect(html).toContain(`href="${collection.href}"`);
      expect(html).toContain(
        `${collection.lookCount} ${collection.lookCount === 1 ? 'look' : 'looks'}`,
      );
    }
  });

  it('renders recognized designers and the recognition archive', () => {
    for (const recognized of RECOGNIZED_DESIGNERS) {
      expect(html).toContain(escapeHtml(recognized.designer.name));
      expect(html).toContain(escapeHtml(recognized.headline));
      expect(html).toContain(escapeHtml(recognized.citation));
      expect(html).toContain(escapeHtml(recognized.designer.specialisation));
      expect(html).toContain(
        escapeHtml(`Explore ${recognized.collectionName}`),
      );
      expect(html).toContain(`href="${recognized.profileHref}"`);
      expect(html).toContain(`href="${recognized.collectionHref}"`);
      for (const honour of recognized.honours) {
        expect(html).toContain(escapeHtml(honour.title));
        expect(html).toContain(escapeHtml(honour.organisation));
        expect(html).toContain(escapeHtml(honour.year));
      }
    }

    for (const entry of RECOGNITION_ARCHIVE) {
      expect(html).toContain(escapeHtml(entry.title));
      expect(html).toContain(escapeHtml(entry.recipient));
      expect(html).toContain(escapeHtml(entry.organisation));
      expect(html).toContain(escapeHtml(entry.category));
      expect(html).toContain(escapeHtml(entry.description));
      expect(html).toContain(`href="${entry.href}"`);
    }
    for (const year of new Set(
      RECOGNITION_ARCHIVE.map((entry) => entry.year),
    )) {
      expect(html).toContain(`>${year}</h3>`);
    }
  });

  it('routes awards paths and keeps Spotlight and designer routes working', () => {
    for (const path of [
      '/spotlight/awards',
      '/spotlight/recognition',
      '/awards',
    ]) {
      const routeHtml = renderAtPath(path);
      expect(routeHtml).toContain('Featured Awards');
      expect(routeHtml).toContain('Award Categories');
      expect(routeHtml).toContain('Recognition Archive');
    }

    const spotlightHtml = renderAtPath('/spotlight');
    expect(spotlightHtml).toContain(
      'Where Creative Excellence Takes Centre Stage.',
    );
    expect(spotlightHtml).toContain('href="/spotlight/awards"');

    const designerMonthHtml = renderAtPath('/spotlight/designer-of-the-month');
    expect(designerMonthHtml).toContain('Designer Portrait');

    const profileHtml = renderAtPath('/designers/amara-okafor');
    expect(profileHtml).toContain('Public Designer Profile');
  });
});
