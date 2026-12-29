import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { App } from '../src/app/App';
import { getBrandProfile } from '../src/data/brandProfiles';
import { getCollectionProfile } from '../src/data/collectionProfiles';
import { getCreationProfile } from '../src/data/creationProfiles';
import { getDesignerProfile } from '../src/data/designerProfiles';
import { getPassportProfile } from '../src/data/passportProfiles';
import { DesignPassportPage } from '../src/pages/DesignPassportPage';

const collectionSlug = 'the-quiet-form';
const collection = getCollectionProfile(collectionSlug);
const creationSlug = collection?.creations[0]?.slug ?? '';
const creationProfile = getCreationProfile(collectionSlug, creationSlug);
const passportId = creationProfile?.passport.id ?? '';

const profile = getPassportProfile(passportId);
const html = renderToStaticMarkup(
  <DesignPassportPage passportId={passportId} />,
);

const SECTION_IDS = [
  'passport-identity-heading',
  'passport-verification-heading',
  'passport-gallery-heading',
  'passport-brand-heading',
  'passport-lead-designer-heading',
  'passport-co-designers-heading',
  'passport-textile-designer-heading',
  'passport-embroidery-designer-heading',
  'passport-pattern-maker-heading',
  'passport-contributors-heading',
  'passport-collection-heading',
  'passport-materials-heading',
  'passport-origin-heading',
  'passport-publication-heading',
  'passport-history-heading',
  'passport-qr-heading',
  'passport-share-heading',
  'passport-report-heading',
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

describe('Digital Design Passport page', () => {
  it('builds a full passport profile from a collection creation', () => {
    expect(profile).not.toBeNull();
    if (!profile) return;

    expect(profile.source).toBe('collection');
    expect(profile.id).toBe(passportId);
    expect(profile.id).toMatch(/^ADZ-\d{4}-\d{4}$/);
    expect(profile.piece).toBe('The Everyday Coat');
    expect(profile.house.name).toBe('Vela Studio');
    expect(profile.leadDesigner.name).toBe('Amara Okafor');
    expect(profile.collection.name).toBe('The Quiet Form');
    expect(profile.gallery).toHaveLength(6);
    expect(profile.materials).toHaveLength(3);
    expect(profile.techniques).toHaveLength(3);
    expect(profile.coDesigners.length).toBeGreaterThan(0);
    expect(profile.contributors.length).toBeGreaterThan(0);
    expect(profile.attributionHistory).toHaveLength(4);
    expect(profile.verifyHref).toBe(`/verify?passport=${profile.id}`);
    expect(profile.reportHref).toBe(
      `/report-attribution?passport=${profile.id}`,
    );
    expect(profile.qrPayload).toContain(profile.verifyHref);
    expect(profile.shareUrl).toBe(
      `https://adorzia.com/design-passport/${profile.id}`,
    );
    expect(profile.creationHref).toBe(
      `/collections/${collectionSlug}/${creationSlug}`,
    );

    expect(getPassportProfile(passportId.toLowerCase())?.id).toBe(profile.id);
    expect(getPassportProfile('ADZ-2026-9999')).toBeNull();
    expect(getPassportProfile('not-a-passport')).toBeNull();
    expect(getPassportProfile('')).toBeNull();
  });

  it('resolves designer and brand passport records', () => {
    const designerSource = getDesignerProfile('amara-okafor');
    const designerRecord = designerSource?.passports[0];
    expect(designerSource).not.toBeNull();
    expect(designerRecord).toBeDefined();
    if (!designerSource || !designerRecord) return;

    const designerPassport = getPassportProfile(designerRecord.id);
    expect(designerPassport).not.toBeNull();
    if (!designerPassport) return;
    expect(designerPassport.source).toBe('designer');
    expect(designerPassport.piece).toBe(designerRecord.piece);
    expect(designerPassport.leadDesigner.name).toBe(designerSource.name);
    expect(designerPassport.collection.name).toBe(designerRecord.collection);
    expect(designerPassport.gallery).toHaveLength(6);
    expect(designerPassport.materials).toHaveLength(3);
    expect(designerPassport.techniques).toHaveLength(3);
    expect(designerPassport.attributionHistory).toHaveLength(4);
    expect(designerPassport.leadDesigner.bio).toBe(
      designerSource.bio[0] ?? designerPassport.leadDesigner.bio,
    );

    const brandSource = getBrandProfile('vela-studio');
    const brandRecord = brandSource?.passports[0];
    expect(brandSource).not.toBeNull();
    expect(brandRecord).toBeDefined();
    if (!brandSource || !brandRecord) return;

    const brandPassport = getPassportProfile(brandRecord.id);
    expect(brandPassport).not.toBeNull();
    if (!brandPassport) return;
    expect(brandPassport.source).toBe('brand');
    expect(brandPassport.piece).toBe(brandRecord.piece);
    expect(brandPassport.house.name).toBe(brandSource.name);
    expect(brandPassport.coDesigners).toHaveLength(brandSource.team.length);
    expect(brandPassport.contributors).toHaveLength(
      brandSource.contributors.length,
    );
    expect(brandPassport.attributionHistory).toHaveLength(4);

    const previous = brandSource.previousDesigners[0];
    if (previous) {
      const previousPassport = getPassportProfile(previous.passportId);
      expect(previousPassport).not.toBeNull();
      if (previousPassport) {
        expect(previousPassport.source).toBe('brand');
        expect(previousPassport.leadDesigner.name).toBe(previous.name);
        expect(previousPassport.leadDesigner.role).toBe(previous.role);
        expect(previousPassport.piece).toBe(previous.credit);
      }
    }
  });

  it('renders all eighteen sections in order', () => {
    expect(profile).not.toBeNull();
    if (!profile) return;

    let previousIndex = -1;
    for (const id of SECTION_IDS) {
      const index = html.indexOf(`id="${id}"`);
      expect(index, id).toBeGreaterThan(-1);
      expect(index, id).toBeGreaterThan(previousIndex);
      previousIndex = index;
    }

    for (const heading of [
      'Digital Design Passport',
      'Unique Design ID',
      'Verification Status',
      'Fashion Creation Gallery',
      'Brand Information',
      'Lead Designer',
      'Co-Designers',
      'Textile Designer',
      'Embroidery Designer',
      'Pattern Maker',
      'Additional Creative Contributors',
      'Collection Information',
      'Materials &amp; Techniques',
      'Country of Origin',
      'Publication Date',
      'Attribution History',
      'QR Code',
      'Share Design Passport',
      'Report Attribution Issue',
    ]) {
      expect(html).toContain(heading);
    }
  });

  it('renders curated content from the passport profile data', () => {
    expect(profile).not.toBeNull();
    if (!profile) return;

    expect(html).toContain(escapeHtml(profile.piece));
    expect(html).toContain(escapeHtml(profile.description));
    expect(html).toContain(escapeHtml(profile.id));
    expect(html).toContain(escapeHtml(profile.house.name));
    expect(html).toContain(escapeHtml(profile.house.tagline));
    expect(html).toContain(escapeHtml(profile.leadDesigner.name));
    expect(html).toContain(escapeHtml(profile.leadDesigner.bio));
    expect(html).toContain(`href="${profile.leadDesigner.href}"`);

    for (const person of profile.coDesigners) {
      expect(html).toContain(escapeHtml(person.name));
      expect(html).toContain(`href="${person.href}"`);
    }
    for (const person of [
      profile.textileDesigner,
      profile.embroideryDesigner,
      profile.patternMaker,
    ]) {
      expect(html).toContain(escapeHtml(person.name));
      expect(html).toContain(escapeHtml(person.role));
      expect(html).toContain(escapeHtml(person.bio));
      expect(html).toContain(`href="${person.href}"`);
    }
    for (const contributor of profile.contributors) {
      expect(html).toContain(escapeHtml(contributor.name));
      expect(html).toContain(escapeHtml(contributor.role));
      expect(html).toContain(escapeHtml(contributor.craft));
    }

    expect(html).toContain(escapeHtml(profile.collection.name));
    expect(html).toContain(escapeHtml(profile.collection.description));
    for (const view of profile.gallery) {
      expect(html).toContain(escapeHtml(view.view));
      expect(html).toContain(escapeHtml(view.caption));
    }
    for (const material of profile.materials) {
      expect(html).toContain(escapeHtml(material.name));
      expect(html).toContain(escapeHtml(material.note));
    }
    for (const technique of profile.techniques) {
      expect(html).toContain(escapeHtml(technique.name));
      expect(html).toContain(escapeHtml(technique.description));
    }

    expect(html).toContain(escapeHtml(profile.origin.city));
    expect(html).toContain(escapeHtml(profile.origin.country));
    expect(html).toContain(escapeHtml(profile.origin.atelier));
    expect(html).toContain(escapeHtml(profile.issued));
    expect(html).toContain(escapeHtml(profile.verification.ledger));
    for (const check of profile.verification.checks) {
      expect(html).toContain(escapeHtml(check));
    }
    for (const event of profile.attributionHistory) {
      expect(html).toContain(escapeHtml(event.date));
      expect(html).toContain(escapeHtml(event.title));
      expect(html).toContain(escapeHtml(event.description));
    }

    expect(html).toContain('id="passport-identity"');
    expect(html).toContain('id="passport-share"');
    expect(html).toContain(`href="${profile.verifyHref}"`);
    expect(html).toContain(`href="${profile.reportHref}"`);
    expect(html).toContain('href="/legal/attribution"');
    expect(html).toContain(escapeHtml(profile.shareUrl));
    expect(html).toContain(escapeHtml(profile.qrPayload));
    expect(html).toContain('<svg');
    expect(html).toContain('role="img"');
    expect(html).toContain('Copy Passport Link');
    expect(html).toContain('role="status"');
    for (const link of profile.shareLinks) {
      expect(html).toContain(escapeHtml(link.href));
      expect(html).toContain(escapeHtml(link.label));
    }
    if (profile.creationHref) {
      expect(html).toContain(`href="${profile.creationHref}"`);
    }
  });

  it('renders an explicit not-found state for unknown passports', () => {
    const missingHtml = renderToStaticMarkup(
      <DesignPassportPage passportId="ADZ-2026-9999" />,
    );
    expect(missingHtml).toContain('Passport Not Found');
    expect(missingHtml).toContain('ADZ-2026-9999');
    expect(missingHtml).toContain('Verify a Design');
    expect(missingHtml).toContain('Explore Design Passports');
    expect(missingHtml).toContain('href="/verify"');
    expect(missingHtml).toContain('href="/design-passport"');
  });

  it('routes /design-passport/:id to the passport page', () => {
    const routeHtml = renderAtPath(`/design-passport/${passportId}`);
    expect(routeHtml).toContain('Digital Design Passport');
    expect(routeHtml).toContain('Unique Design ID');
    expect(routeHtml).toContain('Report Attribution Issue');
    expect(routeHtml).not.toContain('Bring your work into view.');

    const aliasHtml = renderAtPath(`/passport/${passportId}`);
    expect(aliasHtml).toContain('Unique Design ID');
    expect(aliasHtml).not.toContain('Bring your work into view.');

    const missingHtml = renderAtPath('/design-passport/ADZ-2026-9999');
    expect(missingHtml).toContain('Passport Not Found');

    const indexHtml = renderAtPath('/design-passport');
    expect(indexHtml).toContain('Bring your work into view.');
    expect(indexHtml).not.toContain('Unique Design ID');
    expect(indexHtml).not.toContain('Passport Not Found');
  });
});
