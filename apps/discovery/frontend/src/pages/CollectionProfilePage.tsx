import { getRelatedCollections } from '../data/collectionProfiles';
import {
  CollectionNotFound,
  CollectionOfficialWebsiteSection,
  RelatedCollectionsSection,
} from '../features/collections/components/profile/CollectionProfileConnectSections';
import {
  CollectionBrandIdentitySection,
  CollectionCampaignPhotographySection,
  CollectionHero,
  CollectionInspirationSection,
  CollectionLeadDesignerSection,
  CollectionNameSection,
  CollectionSeasonYearSection,
  CollectionStorySection,
} from '../features/collections/components/profile/CollectionProfileHeroSections';
import {
  CollectionBehindScenesSection,
  CollectionFilmSection,
} from '../features/collections/components/profile/CollectionProfileMediaSections';
import {
  CollectionCreationsSection,
  CollectionCreditsSection,
  CollectionLookbookSection,
} from '../features/collections/components/profile/CollectionProfileWorkSections';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { AppShell } from '../layouts/AppShell';
import { useLiveCollectionProfile } from '../services/catalog/useLiveCatalog';

/** Public Collection Detail page: /collections/:slug. */
export function CollectionProfilePage({ slug }: { slug: string }) {
  const profile = useLiveCollectionProfile(slug);

  useDocumentTitle(
    profile ? `${profile.name} · Adorzia` : 'Collection not found · Adorzia',
  );

  if (!profile) {
    return (
      <AppShell>
        <div>
          <CollectionNotFound slug={slug} />
        </div>
      </AppShell>
    );
  }

  const relatedCollections = getRelatedCollections(profile);

  return (
    <AppShell>
      <div>
        <CollectionHero profile={profile} />
        <CollectionCampaignPhotographySection profile={profile} />
        <CollectionNameSection profile={profile} />
        <CollectionSeasonYearSection profile={profile} />
        <CollectionBrandIdentitySection profile={profile} />
        <CollectionLeadDesignerSection profile={profile} />
        <CollectionStorySection profile={profile} />
        <CollectionInspirationSection profile={profile} />
        <CollectionLookbookSection profile={profile} />
        <CollectionCreationsSection profile={profile} />
        <CollectionCreditsSection profile={profile} />
        <CollectionBehindScenesSection profile={profile} />
        <CollectionFilmSection profile={profile} />
        <RelatedCollectionsSection collections={relatedCollections} />
        <CollectionOfficialWebsiteSection profile={profile} />
      </div>
    </AppShell>
  );
}
