import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { App } from '../src/app/App';
import { getCollectionProfile } from '../src/data/collectionProfiles';
import { getCreationProfile } from '../src/data/creationProfiles';
import { CreationProfilePage } from '../src/pages/CreationProfilePage';

const collectionSlug = 'the-quiet-form';
const collection = getCollectionProfile(collectionSlug);
const creationSlug = collection?.creations[0]?.slug ?? '';
const profile = getCreationProfile(collectionSlug, creationSlug);
const html = renderToStaticMarkup(
  <CreationProfilePage
    collectionSlug={collectionSlug}
    creationSlug={creationSlug}
  />,
);

const SECTION_IDS = [
  'creation-gallery-heading',
  'creation-name-heading',
  'creation-collection-info-heading',
  'creation-brand-heading',
  'creation-designer-heading',
  'creation-credits-heading',
  'creation-specs-heading',
  'creation-craft-heading',
  'creation-passport-heading',
  'creation-related-heading',
  'creation-product-heading',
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

describe('Individual Fashion Creation page', () => {
  it('builds a full profile for a creation in the collection', () => {
    expect(profile).not.toBeNull();
    if (!profile) return;

    expect(profile.name).toBe('The Everyday Coat');
    expect(profile.houseIdentity.name).toBe('Vela Studio');
    expect(profile.designer.name).toBe('Amara Okafor');
    expect(profile.collection.name).toBe('The Quiet Form');
    expect(profile.gallery).toHaveLength(6);
    expect(profile.materialList).toHaveLength(3);
    expect(profile.techniques).toHaveLength(3);
    expect(profile.process).toHaveLength(4);
    expect(profile.contributors).toHaveLength(4);
    expect(profile.related).toHaveLength(6);
    expect(profile.passport.id).toMatch(/^ADZ-/);
    expect(profile.productUrl.startsWith('https://')).toBe(true);
    expect(profile.productHost).toContain('velastudio.com');

    expect(getCreationProfile('not-a-collection', creationSlug)).toBeNull();
    expect(getCreationProfile(collectionSlug, 'not-a-creation')).toBeNull();
  });

  it('renders all eleven sections in order', () => {
    let previousIndex = -1;
    for (const id of SECTION_IDS) {
      const index = html.indexOf(`id="${id}"`);
      expect(index, id).toBeGreaterThan(-1);
      expect(index, id).toBeGreaterThan(previousIndex);
      previousIndex = index;
    }

    for (const heading of [
      'Individual Fashion Creation',
      'Creation Gallery',
      'Design Name',
      'Collection Information',
      'Brand Identity',
      'Designed By',
      'Creative Credits',
      'Design Details',
      'Materials &amp; Techniques',
      'Digital Design Passport',
      'Related Creations',
      'Official Brand Product Link',
    ]) {
      expect(html).toContain(heading);
    }
  });

  it('renders curated content from the creation profile data', () => {
    expect(profile).not.toBeNull();
    if (!profile) return;

    expect(html).toContain(escapeHtml(profile.description));
    expect(html).toContain(escapeHtml(profile.designer.bio));
    expect(html).toContain(escapeHtml(profile.houseIdentity.tagline));

    for (const view of profile.gallery) {
      expect(html).toContain(escapeHtml(view.view));
      expect(html).toContain(escapeHtml(view.caption));
    }
    for (const credit of profile.credits) {
      expect(html).toContain(escapeHtml(credit.role));
      expect(html).toContain(escapeHtml(credit.name));
      expect(html).toContain(`href="${credit.href}"`);
    }
    for (const contributor of profile.contributors) {
      expect(html).toContain(escapeHtml(contributor.name));
      expect(html).toContain(escapeHtml(contributor.role));
    }
    for (const spec of profile.specifications) {
      expect(html).toContain(escapeHtml(spec.label));
      expect(html).toContain(escapeHtml(spec.value));
    }
    for (const material of profile.materialList) {
      expect(html).toContain(escapeHtml(material.name));
      expect(html).toContain(escapeHtml(material.note));
    }
    for (const technique of profile.techniques) {
      expect(html).toContain(escapeHtml(technique.name));
      expect(html).toContain(escapeHtml(technique.description));
    }
    for (const related of profile.related) {
      expect(html).toContain(escapeHtml(related.name));
      expect(html).toContain(
        `href="/collections/${related.collectionSlug}/${related.slug}"`,
      );
    }

    expect(html).toContain('id="creation-gallery"');
    expect(html).toContain('id="creation-passport"');
    expect(html).toContain(`href="/design-passport/${profile.passport.id}"`);
    expect(html).toContain('href="/design-passport"');
    expect(html).toContain('href="/verify"');
    expect(html).toContain(`href="${escapeHtml(profile.productUrl)}"`);
    expect(html).toContain(escapeHtml(profile.productHost));
    expect(html).toContain('Copy Creation Link');
    expect(html).toContain('id="share-creation"');
    expect(html).toContain('role="status"');
    expect(html).toContain(escapeHtml(profile.shareUrl));
    expect(html).toContain('Official Brand Product Page');
    expect(html).toContain('Verified official channel');
  });

  it('renders an explicit not-found state for unknown creations', () => {
    const missingHtml = renderToStaticMarkup(
      <CreationProfilePage
        collectionSlug={collectionSlug}
        creationSlug="unknown-creation"
      />,
    );
    expect(missingHtml).toContain('Creation Not Found');
    expect(missingHtml).toContain('unknown-creation');
    expect(missingHtml).toContain('View the Collection');
    expect(missingHtml).toContain('Explore All Collections');
    expect(missingHtml).toContain(`href="/collections/${collectionSlug}"`);
    expect(missingHtml).toContain('href="/collections"');
  });

  it('routes /collections/:collectionSlug/:creationSlug to the creation page', () => {
    const routeHtml = renderAtPath(
      `/collections/${collectionSlug}/${creationSlug}`,
    );
    expect(routeHtml).toContain('Individual Fashion Creation');
    expect(routeHtml).toContain('Creation Gallery');
    expect(routeHtml).toContain('Design Name');
    expect(routeHtml).toContain('Official Brand Product Link');
    expect(routeHtml).not.toContain('Public Collection Detail');

    const missingHtml = renderAtPath(
      `/collections/${collectionSlug}/unknown-creation`,
    );
    expect(missingHtml).toContain('Creation Not Found');

    const collectionHtml = renderAtPath(`/collections/${collectionSlug}`);
    expect(collectionHtml).toContain('Public Collection Detail');
    expect(collectionHtml).not.toContain('Creation Gallery');
    expect(collectionHtml).not.toContain('Official Brand Product Link');
  });
});
