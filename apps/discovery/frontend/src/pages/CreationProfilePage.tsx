import { getCreationProfile } from '../data/creationProfiles';
import {
  CreationNotFound,
  ExploreCollectionSection,
  RelatedCreationsSection,
  ShareCreationSection,
} from '../features/collections/components/profile/CreationProfileConnectSections';
import {
  CreationCraftSection,
  CreationCreditsSection,
  CreationSpecsSection,
  CreationStorySection,
} from '../features/collections/components/profile/CreationProfileDetailSections';
import {
  CreationBrandSection,
  CreationDesignerSection,
  CreationHero,
  CreationIdentitySection,
} from '../features/collections/components/profile/CreationProfileHeroSections';
import {
  CreationBehindSection,
  CreationPassportSection,
} from '../features/collections/components/profile/CreationProfilePassportSections';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { AppShell } from '../layouts/AppShell';

/** Public Individual Fashion Creation page — /collections/:collectionSlug/:creationSlug. */
export function CreationProfilePage({
  collectionSlug,
  creationSlug,
}: {
  collectionSlug: string;
  creationSlug: string;
}) {
  const profile = getCreationProfile(collectionSlug, creationSlug);

  useDocumentTitle(
    profile ? `${profile.name} — Adorzia` : 'Creation not found — Adorzia',
  );

  if (!profile) {
    return (
      <AppShell>
        <div className="-mt-5">
          <CreationNotFound
            collectionSlug={collectionSlug}
            creationSlug={creationSlug}
          />
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="-mt-5">
        <CreationHero profile={profile} />
        <CreationIdentitySection profile={profile} />
        <CreationBrandSection profile={profile} />
        <CreationDesignerSection profile={profile} />
        <CreationCreditsSection profile={profile} />
        <CreationStorySection profile={profile} />
        <CreationSpecsSection profile={profile} />
        <CreationCraftSection profile={profile} />
        <CreationPassportSection profile={profile} />
        <CreationBehindSection profile={profile} />
        <RelatedCreationsSection creations={profile.related} />
        <ExploreCollectionSection profile={profile} />
        <ShareCreationSection profile={profile} />
      </div>
    </AppShell>
  );
}
