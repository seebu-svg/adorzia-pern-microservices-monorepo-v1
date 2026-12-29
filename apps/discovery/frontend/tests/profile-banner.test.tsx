import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { ProfileBanner } from '../src/components/profile/ProfileBanner';
import { getCollectionProfile } from '../src/data/collectionProfiles';
import { getCreationProfile } from '../src/data/creationProfiles';
import { BrandProfilePage } from '../src/pages/BrandProfilePage';
import { CollaborationProfilePage } from '../src/pages/CollaborationProfilePage';
import { CollectionProfilePage } from '../src/pages/CollectionProfilePage';
import { CreationProfilePage } from '../src/pages/CreationProfilePage';
import { DesignPassportPage } from '../src/pages/DesignPassportPage';
import { DesignerProfilePage } from '../src/pages/DesignerProfilePage';
import { OpportunityDetailPage } from '../src/pages/OpportunityDetailPage';

const bannerHtml = renderToStaticMarkup(
  <ProfileBanner
    tone="from-stone-700 to-stone-500"
    marks={[{ character: 'A', className: 'right-4 top-0' }]}
    backHref="/designers"
    backLabel="All Designers"
    meta="Designer · Lahore"
    identity={<h1>Banner title</h1>}
    actions={<a href="#follow">Follow</a>}
  >
    <p>Banner body</p>
  </ProfileBanner>,
);

const collectionSlug = 'the-quiet-form';
const collection = getCollectionProfile(collectionSlug);
const creationSlug = collection?.creations[0]?.slug ?? '';
const creationProfile = getCreationProfile(collectionSlug, creationSlug);
const passportId = creationProfile?.passport.id ?? '';

const PROFILE_PAGES = [
  ['designer profile', <DesignerProfilePage username="amara-okafor" />],
  ['brand profile', <BrandProfilePage slug="vela-studio" />],
  ['collection profile', <CollectionProfilePage slug="the-quiet-form" />],
  [
    'collaboration profile',
    <CollaborationProfilePage slug="vela-studio-amara-okafor" />,
  ],
  [
    'opportunity detail',
    <OpportunityDetailPage slug="vela-studio-ready-to-wear-capsule-design-project" />,
  ],
  [
    'creation profile',
    <CreationProfilePage
      collectionSlug={collectionSlug}
      creationSlug={creationSlug}
    />,
  ],
  ['design passport', <DesignPassportPage passportId={passportId} />],
] as const;

describe('Shared profile banner', () => {
  it('isolates and clips the cover above a positively spaced content layer', () => {
    expect(bannerHtml).toContain('relative isolate overflow-hidden');
    expect(bannerHtml).toContain(
      'relative z-0 overflow-hidden bg-gradient-to-br',
    );
    expect(bannerHtml).toContain('relative z-10 bg-white px-6 pb-8 sm:px-10');
    expect(bannerHtml).toContain(
      'flex flex-col gap-6 pt-7 lg:flex-row lg:items-end lg:justify-between',
    );
    expect(bannerHtml).not.toMatch(/(?:[\s"'])-mt-\d/);
    expect(bannerHtml.indexOf('relative z-0 overflow-hidden')).toBeLessThan(
      bannerHtml.indexOf('relative z-10 bg-white'),
    );
  });

  it.each(PROFILE_PAGES)(
    'renders %s with the shared layered banner',
    (_label, element) => {
      const html = renderToStaticMarkup(element);
      expect(html).toContain('relative isolate overflow-hidden');
      expect(html).toContain('relative z-0 overflow-hidden bg-gradient-to-br');
      expect(html).toContain('relative z-10 bg-white px-6 pb-8 sm:px-10');
      expect(html).not.toMatch(/(?:[\s"'])-mt-\d/);
    },
  );
});
