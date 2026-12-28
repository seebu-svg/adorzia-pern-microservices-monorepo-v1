import {
  getCollectionProfile,
  getRelatedCollections,
} from '../data/collectionProfiles';
import {
  CollectionNotFound,
  RelatedCollectionsSection,
  ShareCollectionSection,
} from '../features/collections/components/profile/CollectionProfileConnectSections';
import {
  CollectionBrandDesignerSection,
  CollectionHero,
  CollectionIdentitySection,
  CollectionInspirationSection,
  CollectionStorySection,
} from '../features/collections/components/profile/CollectionProfileHeroSections';
import {
  CollectionBehindScenesSection,
  CollectionEditorialSection,
  CollectionFilmSection,
  CollectionPassportsSection,
} from '../features/collections/components/profile/CollectionProfileMediaSections';
import {
  CollectionCreationsSection,
  CollectionCreditsSection,
  CollectionLookbookSection,
  CollectionMaterialsSection,
} from '../features/collections/components/profile/CollectionProfileWorkSections';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { AppShell } from '../layouts/AppShell';

/** Public Collection Detail page — /collections/:slug. */
export function CollectionProfilePage({ slug }: { slug: string }) {
  const profile = getCollectionProfile(slug);

  useDocumentTitle(
    profile ? `${profile.name} — Adorzia` : 'Collection not found — Adorzia',
  );

  if (!profile) {
    return (
      <AppShell>
        <div className="-mt-5">
          <CollectionNotFound slug={slug} />
        </div>
      </AppShell>
    );
  }

  const relatedCollections = getRelatedCollections(profile);

  return (
    <AppShell>
      <div className="-mt-5">
        <CollectionHero profile={profile} />
        <CollectionIdentitySection profile={profile} />
        <CollectionBrandDesignerSection profile={profile} />
        <CollectionStorySection profile={profile} />
        <CollectionInspirationSection profile={profile} />
        <CollectionLookbookSection profile={profile} />
        <CollectionCreationsSection profile={profile} />
        <CollectionMaterialsSection profile={profile} />
        <CollectionCreditsSection profile={profile} />
        <CollectionPassportsSection profile={profile} />
        <CollectionBehindScenesSection profile={profile} />
        <CollectionFilmSection profile={profile} />
        <CollectionEditorialSection profile={profile} />
        <RelatedCollectionsSection collections={relatedCollections} />
        <ShareCollectionSection profile={profile} />
      </div>
    </AppShell>
  );
}
