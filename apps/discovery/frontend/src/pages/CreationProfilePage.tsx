import {
  CreationCollectionInfoSection,
  CreationNotFound,
  CreationProductLinkSection,
  RelatedCreationsSection,
} from '../features/collections/components/profile/CreationProfileConnectSections';
import {
  CreationCraftSection,
  CreationCreditsSection,
  CreationSpecsSection,
} from '../features/collections/components/profile/CreationProfileDetailSections';
import {
  CreationBrandSection,
  CreationDesignerSection,
  CreationGallerySection,
  CreationHero,
  CreationNameSection,
} from '../features/collections/components/profile/CreationProfileHeroSections';
import { CreationPassportSection } from '../features/collections/components/profile/CreationProfilePassportSections';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { AppShell } from '../layouts/AppShell';
import { useLiveCreationProfile } from '../services/catalog/useLiveCatalog';

/** Public Individual Fashion Creation page: /collections/:collectionSlug/:creationSlug. */
export function CreationProfilePage({
  collectionSlug,
  creationSlug,
}: {
  collectionSlug: string;
  creationSlug: string;
}) {
  const profile = useLiveCreationProfile(collectionSlug, creationSlug);

  useDocumentTitle(
    profile ? `${profile.name} · Adorzia` : 'Creation not found · Adorzia',
  );

  if (!profile) {
    return (
      <AppShell>
        <div>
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
      <div>
        <CreationHero profile={profile} />
        <CreationGallerySection profile={profile} />
        <CreationNameSection profile={profile} />
        <CreationCollectionInfoSection profile={profile} />
        <CreationBrandSection profile={profile} />
        <CreationDesignerSection profile={profile} />
        <CreationCreditsSection profile={profile} />
        <CreationSpecsSection profile={profile} />
        <CreationCraftSection profile={profile} />
        <CreationPassportSection profile={profile} />
        <RelatedCreationsSection creations={profile.related} />
        <CreationProductLinkSection profile={profile} />
      </div>
    </AppShell>
  );
}
