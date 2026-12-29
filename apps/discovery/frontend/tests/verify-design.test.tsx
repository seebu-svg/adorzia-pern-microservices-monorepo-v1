import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { App } from '../src/app/App';
import { getBrandProfile } from '../src/data/brandProfiles';
import { BRAND_DIRECTORY } from '../src/data/brands';
import { getCollectionProfile } from '../src/data/collectionProfiles';
import { getCreationProfile } from '../src/data/creationProfiles';
import {
  getPassportProfile,
  getSamplePassportId,
} from '../src/data/passportProfiles';
import { VerifyDesignPage } from '../src/pages/VerifyDesignPage';

const collectionSlug = 'the-quiet-form';
const collection = getCollectionProfile(collectionSlug);
const creationSlug = collection?.creations[0]?.slug ?? '';
const creationProfile = getCreationProfile(collectionSlug, creationSlug);
const passportId = creationProfile?.passport.id ?? '';
const profile = getPassportProfile(passportId);

const sampleId = getSamplePassportId() ?? '';
const sampleProfile = sampleId ? getPassportProfile(sampleId) : null;

const unverifiedBrand = BRAND_DIRECTORY.find((brand) => !brand.verified);
const unverifiedBrandProfile = unverifiedBrand
  ? getBrandProfile(unverifiedBrand.slug)
  : null;
const unverifiedPassportId = unverifiedBrandProfile?.passports[0]?.id ?? '';
const unverifiedProfile = unverifiedPassportId
  ? getPassportProfile(unverifiedPassportId)
  : null;

const SECTION_IDS = [
  'verify-qr-heading',
  'verify-search-heading',
  'verify-result-heading',
  'verify-credits-heading',
  'verify-passport-heading',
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

describe('Verify Design Passport page', () => {
  it('exposes a resolvable sample passport for the verification flow', () => {
    expect(sampleId).toMatch(/^ADZ-\d{4}-\d{4}$/);
    expect(sampleProfile).not.toBeNull();
    if (!sampleProfile) return;

    expect(sampleProfile.id).toBe(sampleId);
    expect(sampleProfile.piece.length).toBeGreaterThan(0);
    expect(sampleProfile.verified).toBe(true);
  });

  it('renders the five verify sections in order with idle state', () => {
    const html = renderToStaticMarkup(<VerifyDesignPage />);

    let previousIndex = -1;
    for (const id of SECTION_IDS) {
      const index = html.indexOf(`id="${id}"`);
      expect(index, id).toBeGreaterThan(-1);
      expect(index, id).toBeGreaterThan(previousIndex);
      previousIndex = index;
    }

    for (const heading of [
      'Verify a Design Passport',
      'QR Code Scanner',
      'Design ID Search',
      'Verification Result',
      'Verified Creative Credits',
      'View Full Design Passport',
    ]) {
      expect(html).toContain(heading);
    }

    expect(html).toContain('Awaiting Lookup');
    expect(html).toContain('id="verify-qr"');
    expect(html).toContain('id="verify-search"');
    expect(html).toContain('id="verify-result"');
    expect(html).toContain('id="verify-credits"');
    expect(html).toContain('id="verify-passport"');
    expect(html).toContain('id="verify-design-id"');
    expect(html).toContain('id="verify-qr-link"');
    expect(html).toContain('role="status"');
    expect(html).toContain('Credits appear once a passport is found');
    expect(html).not.toContain('Verified Record');
    if (sampleId) expect(html).toContain(escapeHtml(sampleId));
  });

  it('shows the verification result and verified credits for a found passport', () => {
    expect(profile).not.toBeNull();
    if (!profile) return;

    const html = renderAtPath('/verify', `?passport=${passportId}`);

    expect(html).toContain('Verification Result');
    expect(html).toContain('Verified Record');
    expect(html).toContain(`Passport ${profile.id} is verified.`);
    expect(html).toContain(escapeHtml(profile.piece));
    expect(html).toContain(escapeHtml(profile.house.name));
    expect(html).toContain(escapeHtml(profile.id));
    expect(html).toContain(escapeHtml(profile.verification.ledger));
    for (const check of profile.verification.checks) {
      expect(html).toContain(escapeHtml(check));
    }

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
      expect(html).toContain(`href="${person.href}"`);
    }
    for (const contributor of profile.contributors) {
      expect(html).toContain(escapeHtml(contributor.name));
      expect(html).toContain(escapeHtml(contributor.role));
    }

    expect(html).toContain(`href="/design-passport/${profile.id}"`);
    expect(html).toContain('View Full Design Passport');
    expect(html).toContain(`href="${profile.verifyHref}"`);
    expect(html).toContain(`href="${profile.reportHref}"`);
    if (profile.creationHref) {
      expect(html).toContain(`href="${profile.creationHref}"`);
    }
    expect(html).not.toContain('No passport found');
    expect(html).not.toContain('Bring your work into view.');

    const lowercaseHtml = renderAtPath(
      '/verify',
      `?passport=${passportId.toLowerCase()}`,
    );
    expect(lowercaseHtml).toContain('Verified Record');
  });

  it('shows a not-found result when the Design ID is unknown', () => {
    const missingId = 'ADZ-2026-9999';
    const html = renderAtPath('/verify', `?passport=${missingId}`);

    expect(html).toContain('No Match Found');
    expect(html).toContain(`No passport found for ${missingId}.`);
    expect(html).toContain('Try another Design ID');
    expect(html).toContain('Explore Design Passports');
    expect(html).toContain(`href="/report-attribution?passport=${missingId}"`);
    expect(html).toContain(`No credits matched ${missingId}`);
    expect(html).toContain('Explore other published passports');
    expect(html).toContain(`value="${missingId}"`);
    expect(html).not.toContain('Verified Record');
  });

  it('renders an in-review state for an unverified passport', () => {
    expect(unverifiedProfile).not.toBeNull();
    if (!unverifiedProfile) return;

    expect(unverifiedProfile.verified).toBe(false);
    const html = renderAtPath('/verify', `?passport=${unverifiedPassportId}`);

    expect(html).toContain('Review In Progress');
    expect(html).toContain(`Passport ${unverifiedProfile.id} is in review.`);
    expect(html).toContain(
      `These credits are recorded on passport ${unverifiedProfile.id}`,
    );
    expect(html).toContain('verification is still in progress');
    expect(html).not.toContain('Verified Record');
  });

  it('routes /verify and /verify-design to the verification page', () => {
    const routeHtml = renderAtPath('/verify');
    expect(routeHtml).toContain('QR Code Scanner');
    expect(routeHtml).toContain('Design ID Search');
    expect(routeHtml).toContain('Verification Result');
    expect(routeHtml).toContain('Verified Creative Credits');
    expect(routeHtml).toContain('View Full Design Passport');
    expect(routeHtml).not.toContain('Bring your work into view.');

    const designHtml = renderAtPath('/verify-design');
    expect(designHtml).toContain('QR Code Scanner');
    expect(designHtml).not.toContain('Bring your work into view.');

    const queriedHtml = renderAtPath('/verify', `?passport=${passportId}`);
    expect(queriedHtml).toContain('Verified Record');
    expect(queriedHtml).toContain(`href="/design-passport/${passportId}"`);
  });
});
