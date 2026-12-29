import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { App } from '../src/app/App';
import {
  getCollectionProfile,
  getRelatedCollections,
} from '../src/data/collectionProfiles';
import { COLLECTION_DIRECTORY } from '../src/data/collections';
import { CollectionProfilePage } from '../src/pages/CollectionProfilePage';

const profile = getCollectionProfile('the-quiet-form');
const html = renderToStaticMarkup(
  <CollectionProfilePage slug="the-quiet-form" />,
);

const SECTION_IDS = [
  'collection-campaign-heading',
  'collection-name-heading',
  'collection-season-heading',
  'collection-brand-identity-heading',
  'collection-lead-designer-heading',
  'collection-story-heading',
  'collection-inspiration-heading',
  'collection-lookbook-heading',
  'collection-creations-heading',
  'collection-contributors-heading',
  'collection-behind-scenes-heading',
  'collection-film-heading',
  'collection-related-heading',
  'collection-website-heading',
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

describe('Public Collection Detail page', () => {
  it('builds a full profile for every directory collection', () => {
    expect(profile).not.toBeNull();
    if (!profile) return;

    expect(profile.name).toBe('The Quiet Form');
    expect(profile.houseIdentity.name).toBe('Vela Studio');
    expect(profile.houseIdentity.kind).toBe('Brand');
    expect(profile.houseIdentity.label).toBe('Fashion House');
    expect(profile.houseIdentity.href).toBe('/brands/vela-studio');
    expect(profile.houseIdentity.collaborationNote).toBeNull();
    expect(profile.leadDesigner.name).toBe('Amara Okafor');
    expect(profile.leadDesigner.role).toBe('Creative Director');
    expect(profile.leadDesigner.href).toBe('/designers/amara-okafor');
    expect(profile.story.paragraphs).toHaveLength(3);
    expect(profile.story.quote).toBeTruthy();
    expect(profile.inspiration.notes).toHaveLength(4);
    expect(profile.inspiration.keywords).toEqual(
      expect.arrayContaining([
        'Tailoring',
        'Washed silk',
        'Neutral palette',
        'Everyday',
      ]),
    );
    expect(profile.lookbook).toHaveLength(6);
    expect(profile.lookbook[0]?.number).toBe('01');
    expect(profile.creations).toHaveLength(3);
    expect(profile.passports).toHaveLength(3);
    expect(profile.creations[0]?.passportId).toBe(profile.passports[0]?.id);
    expect(profile.materials).toHaveLength(3);
    expect(profile.craftSteps).toHaveLength(4);
    expect(profile.credits).toHaveLength(4);
    expect(profile.contributors).toHaveLength(4);
    expect(profile.behindScenes).toHaveLength(3);
    expect(profile.campaign.shots).toHaveLength(4);
    expect(profile.campaign.shots[0]?.format).toBe('Portrait');
    expect(profile.campaign.photographer).toBeTruthy();
    expect(profile.campaign.stylist).toBeTruthy();
    expect(profile.campaign.location).toBeTruthy();
    expect(profile.nameStory).toContain('The Quiet Form');
    expect(profile.seasonNote).toContain('Spring / Summer 2026');
    expect(profile.films).toHaveLength(2);
    expect(profile.editorial).toHaveLength(3);
    expect(profile.shareLinks).toHaveLength(3);
    expect(profile.website).toBe('https://velastudio.com');
    expect(profile.shareUrl).toBe(
      'https://adorzia.com/collections/the-quiet-form',
    );

    for (const collection of COLLECTION_DIRECTORY) {
      const built = getCollectionProfile(collection.slug);
      expect(built, collection.slug).not.toBeNull();
      expect(built?.houseIdentity.name, collection.slug).toBe(collection.house);
      expect(built?.houseIdentity.href, collection.slug).toBe(
        collection.houseKind === 'Brand'
          ? `/brands/${collection.houseSlug}`
          : `/designers/${collection.houseSlug}`,
      );
      expect(built?.leadDesigner.name, collection.slug).toBeTruthy();
      expect(built?.story.paragraphs.length, collection.slug).toBe(3);
      expect(built?.lookbook.length, collection.slug).toBe(
        Math.min(collection.lookCount, 6),
      );
      expect(built?.creations.length, collection.slug).toBe(3);
      expect(built?.passports.length, collection.slug).toBe(3);
      expect(built?.materials.length, collection.slug).toBe(3);
      expect(built?.craftSteps.length, collection.slug).toBe(4);
      expect(built?.credits.length, collection.slug).toBe(4);
      expect(built?.contributors.length, collection.slug).toBe(4);
      expect(built?.behindScenes.length, collection.slug).toBe(3);
      expect(built?.campaign.shots.length, collection.slug).toBe(4);
      expect(built?.campaign.photographer, collection.slug).toBeTruthy();
      expect(built?.nameStory, collection.slug).toBeTruthy();
      expect(built?.seasonNote, collection.slug).toBeTruthy();
      expect(built?.films.length, collection.slug).toBe(2);
      expect(built?.editorial.length, collection.slug).toBe(3);
      expect(built?.website.startsWith('https://'), collection.slug).toBe(true);
      expect(built?.shareUrl, collection.slug).toContain(
        `/collections/${collection.slug}`,
      );
    }

    expect(getCollectionProfile('not-a-collection')).toBeNull();
  });

  it('renders all fourteen sections in order', () => {
    let previousIndex = -1;
    for (const id of SECTION_IDS) {
      const index = html.indexOf(`id="${id}"`);
      expect(index, id).toBeGreaterThan(-1);
      expect(index, id).toBeGreaterThan(previousIndex);
      previousIndex = index;
    }

    for (const heading of [
      'Public Collection Detail',
      'Campaign Photography',
      'Collection Name',
      'Season &amp; Year',
      'Brand Identity',
      'Lead Designer',
      'Collection Story',
      'Inspiration &amp; Concept',
      'Lookbook',
      'Individual Fashion Creations',
      'Creative Contributors',
      'Behind the Scenes',
      'Fashion Film',
      'Related Collections',
      'Official Brand Website',
    ]) {
      expect(html).toContain(heading);
    }
  });

  it('renders the hero identity and actions', () => {
    expect(html).toContain('The Quiet Form');
    expect(html).toContain('Verified Collection');
    expect(html).toContain('Featured collection');
    expect(html).toContain('Trending collection');
    expect(html).toContain('Vela Studio · Spring / Summer 2026 · 2026');
    expect(html).toContain('View Lookbook');
    expect(html).toContain('Share Collection');
    expect(html).toContain('Visit Official Website');
    expect(html).toContain('href="#collection-lookbook"');
    expect(html).toContain('href="#share-collection"');
    expect(html).toContain('href="https://velastudio.com"');
    expect(html).toContain('href="/collections"');
    expect(html).toContain('All Collections');
  });

  it('renders curated content from the profile data', () => {
    expect(profile).not.toBeNull();
    if (!profile) return;

    for (const paragraph of profile.story.paragraphs) {
      expect(html).toContain(escapeHtml(paragraph));
    }
    expect(html).toContain(escapeHtml(profile.story.quote));
    expect(html).toContain(escapeHtml(profile.inspiration.concept));
    expect(html).toContain(escapeHtml(profile.inspiration.statement));
    for (const note of profile.inspiration.notes) {
      expect(html).toContain(escapeHtml(note.label));
      expect(html).toContain(escapeHtml(note.value));
    }
    for (const keyword of profile.inspiration.keywords) {
      expect(html).toContain(escapeHtml(keyword));
    }

    expect(html).toContain(escapeHtml(profile.nameStory));
    expect(html).toContain(escapeHtml(profile.seasonNote));
    expect(html).toContain(escapeHtml(profile.campaign.summary));
    expect(html).toContain(escapeHtml(profile.campaign.theme));
    expect(html).toContain(escapeHtml(profile.campaign.photographer));
    expect(html).toContain(escapeHtml(profile.campaign.stylist));
    expect(html).toContain(escapeHtml(profile.campaign.location));
    for (const shot of profile.campaign.shots) {
      expect(html).toContain(escapeHtml(shot.title));
      expect(html).toContain(escapeHtml(shot.caption));
      expect(html).toContain(escapeHtml(shot.format));
    }
    for (const look of profile.lookbook) {
      expect(html).toContain(escapeHtml(look.title));
      expect(html).toContain(escapeHtml(look.description));
      expect(html).toContain(escapeHtml(look.fabric));
      expect(html).toContain(escapeHtml(look.finish));
    }
    for (const creation of profile.creations) {
      expect(html).toContain(escapeHtml(creation.name));
      expect(html).toContain(escapeHtml(creation.description));
      expect(html).toContain(escapeHtml(creation.materials));
      expect(html).toContain(
        `href="/collections/${profile.slug}/${creation.slug}"`,
      );
    }
    for (const credit of profile.credits) {
      expect(html).toContain(escapeHtml(credit.role));
      expect(html).toContain(escapeHtml(credit.name));
      expect(html).toContain(escapeHtml(credit.note));
      expect(html).toContain(`href="${credit.href}"`);
    }
    for (const contributor of profile.contributors) {
      expect(html).toContain(escapeHtml(contributor.name));
      expect(html).toContain(escapeHtml(contributor.role));
      expect(html).toContain(escapeHtml(contributor.craft));
    }
    for (const entry of profile.behindScenes) {
      expect(html).toContain(escapeHtml(entry.title));
      expect(html).toContain(escapeHtml(entry.description));
      expect(html).toContain(escapeHtml(entry.medium));
    }
    for (const film of profile.films) {
      expect(html).toContain(escapeHtml(film.title));
      expect(html).toContain(escapeHtml(film.description));
      expect(html).toContain(escapeHtml(film.duration));
    }

    expect(html).toContain('href="/brands/vela-studio"');
    expect(html).toContain('href="/designers/amara-okafor"');
    expect(html).toContain('href="/brands"');
    expect(html).toContain('href="/designers"');
    expect(html).toContain('id="collection-lookbook"');
    expect(html).toContain('id="collection-creations"');
    expect(html).toContain('id="collection-campaign"');
    expect(html).toContain('id="collection-website"');
    expect(html).toContain(
      'href="/collections?category=Ready-to-Wear#all-collections"',
    );
    expect(html).toContain('href="/fashion-films"');
  });

  it('renders designer-house collections with an independent studio identity', () => {
    const velvet = getCollectionProfile('velvet-noir');
    expect(velvet).not.toBeNull();
    if (!velvet) return;

    expect(velvet.houseIdentity.kind).toBe('Designer');
    expect(velvet.houseIdentity.label).toBe('Independent Design Studio');
    expect(velvet.houseIdentity.href).toBe('/designers/amara-okafor');
    expect(velvet.houseIdentity.collaborationNote).toBeNull();
    expect(velvet.leadDesigner.name).toBe('Amara Okafor');
    expect(velvet.leadDesigner.role).toBe('Founder & Lead Designer');
    expect(velvet.leadDesigner.href).toBe('/designers/amara-okafor');
    expect(velvet.website).toBe('https://amaraokafor.studio');

    const velvetHtml = renderToStaticMarkup(
      <CollectionProfilePage slug="velvet-noir" />,
    );
    expect(velvetHtml).toContain('Independent Design Studio');
    expect(velvetHtml).toContain('Founder &amp; Lead Designer');
    expect(velvetHtml).toContain('Independent designer collection');
    expect(velvetHtml).toContain('href="https://amaraokafor.studio"');
    expect(velvetHtml).not.toContain('Fashion House');
  });

  it('renders collaborative collections with both houses credited', () => {
    const archival = getCollectionProfile('archival-study');
    expect(archival).not.toBeNull();
    if (!archival) return;

    expect(archival.houseIdentity.name).toBe('Vela Studio');
    expect(archival.houseIdentity.collaborationNote).toBe(
      'Vela Studio × Amara Okafor',
    );
    expect(archival.leadDesigner.name).toBe('Amara Okafor');
    expect(archival.leadDesigner.role).toBe('Collaborating Designer');
    expect(archival.leadDesigner.href).toBe('/designers/amara-okafor');

    const archivalHtml = renderToStaticMarkup(
      <CollectionProfilePage slug="archival-study" />,
    );
    expect(archivalHtml).toContain('Brand × Designer collaboration');
    expect(archivalHtml).toContain('Collaborating Designer');
    expect(archivalHtml).toContain('Vela Studio × Amara Okafor');
    expect(archivalHtml).toContain(
      'Vela Studio × Amara Okafor · Spring / Summer 2026 · 2026',
    );
  });

  it('marks unverified collections and passports as in review', () => {
    const lowTide = getCollectionProfile('low-tide');
    expect(lowTide).not.toBeNull();
    if (!lowTide) return;

    expect(lowTide.verified).toBe(false);
    expect(lowTide.passports.every((item) => item.status === 'In review')).toBe(
      true,
    );
    expect(lowTide.houseIdentity.verified).toBe(false);

    const lowTideHtml = renderToStaticMarkup(
      <CollectionProfilePage slug="low-tide" />,
    );
    expect(lowTideHtml).toContain('Verification in progress');
    expect(lowTideHtml).toContain('In review');
    expect(lowTideHtml).toContain('Official house website');
    expect(lowTideHtml).not.toContain('Verified Collection');
  });

  it('suggests related collections excluding the current collection', () => {
    expect(profile).not.toBeNull();
    if (!profile) return;

    const related = getRelatedCollections(profile);
    expect(related).toHaveLength(3);
    expect(related.every((item) => item.slug !== profile.slug)).toBe(true);
    expect(related.every((item) => item.category === 'Ready-to-Wear')).toBe(
      true,
    );
    expect(related[0]?.slug).toBe('archival-study');
    expect(related.some((item) => item.slug === 'everyday-studies')).toBe(true);
    expect(related.some((item) => item.slug === 'quiet-hours')).toBe(true);

    for (const collection of related) {
      expect(html).toContain(`href="/collections/${collection.slug}"`);
      expect(html).toContain(escapeHtml(collection.name));
    }
  });

  it('renders share links as safe external links and the official website', () => {
    expect(profile).not.toBeNull();
    if (!profile) return;

    expect(html).toContain('id="share-collection"');
    expect(html).toContain('Copy Collection Link');
    expect(html).toContain('role="status"');
    expect(html).toContain('https://adorzia.com/collections/the-quiet-form');
    expect(html).toContain('Official Website');
    expect(html).toContain('Verified official channel');
    expect(html).toContain('Explore Collections');

    for (const link of profile.shareLinks) {
      expect(html).toContain(escapeHtml(link.label));
      expect(html).toContain(`href="${escapeHtml(link.href)}"`);
      expect(html).toContain(
        `aria-label="${escapeHtml(`${link.label} (opens in a new tab)`)}"`,
      );
    }
    expect(html).toContain('target="_blank"');
    expect(html).toContain('rel="noreferrer"');
    expect(html).toContain('href="https://velastudio.com"');
    expect(html).toContain('velastudio.com');
  });

  it('renders an explicit not-found state for unknown slugs', () => {
    const missingHtml = renderToStaticMarkup(
      <CollectionProfilePage slug="unknown-collection" />,
    );
    expect(missingHtml).toContain('Collection Not Found');
    expect(missingHtml).toContain('unknown-collection');
    expect(missingHtml).toContain('Explore All Collections');
    expect(missingHtml).toContain('Back to Home');
    expect(missingHtml).toContain('href="/collections"');
    expect(missingHtml).toContain('href="/"');
  });

  it('routes /collections/:slug to the collection detail page', () => {
    const routeHtml = renderAtPath('/collections/the-quiet-form');
    expect(routeHtml).toContain('Public Collection Detail');
    expect(routeHtml).toContain('Campaign Photography');
    expect(routeHtml).toContain('Collection Name');
    expect(routeHtml).toContain('Lookbook');
    expect(routeHtml).not.toContain('All Collections Directory');

    const missingHtml = renderAtPath('/collections/unknown-collection');
    expect(missingHtml).toContain('Collection Not Found');

    const directoryHtml = renderAtPath('/collections');
    expect(directoryHtml).toContain('All Collections Directory');
    expect(directoryHtml).not.toContain('Public Collection Detail');
  });
});
