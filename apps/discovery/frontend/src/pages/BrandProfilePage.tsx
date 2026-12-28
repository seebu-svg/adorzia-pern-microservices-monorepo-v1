import { getBrandProfile, getSimilarBrands } from '../data/brandProfiles';
import {
  BrandContactSection,
  BrandFilmsSection,
  BrandNotFound,
  EditorialFeaturesSection,
  FollowBrandSection,
  OpenOpportunitiesSection,
  SimilarBrandsSection,
} from '../features/brands/components/profile/BrandProfileConnectSections';
import {
  BrandHero,
  BrandOverviewSection,
} from '../features/brands/components/profile/BrandProfileHeroSections';
import {
  BrandStorySection,
  CreativeDirectorSection,
  CurrentDesignTeamSection,
  PreviousDesignersSection,
} from '../features/brands/components/profile/BrandProfileStorySections';
import {
  BrandCollaborationsSection,
  BrandPassportsSection,
  CollectionArchiveSection,
  CreativeContributorsSection,
  LatestCollectionsSection,
} from '../features/brands/components/profile/BrandProfileWorkSections';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { AppShell } from '../layouts/AppShell';

/** Public Brand Profile page — /brands/:slug. */
export function BrandProfilePage({ slug }: { slug: string }) {
  const profile = getBrandProfile(slug);

  useDocumentTitle(
    profile ? `${profile.name} — Adorzia` : 'Brand not found — Adorzia',
  );

  if (!profile) {
    return (
      <AppShell>
        <div className="-mt-5">
          <BrandNotFound slug={slug} />
        </div>
      </AppShell>
    );
  }

  const similarBrands = getSimilarBrands(profile);

  return (
    <AppShell>
      <div className="-mt-5">
        <BrandHero profile={profile} />
        <BrandOverviewSection profile={profile} />
        <BrandStorySection profile={profile} />
        <CreativeDirectorSection profile={profile} />
        <CurrentDesignTeamSection profile={profile} />
        <PreviousDesignersSection profile={profile} />
        <LatestCollectionsSection profile={profile} />
        <CollectionArchiveSection profile={profile} />
        <BrandCollaborationsSection profile={profile} />
        <CreativeContributorsSection profile={profile} />
        <BrandPassportsSection profile={profile} />
        <OpenOpportunitiesSection profile={profile} />
        <EditorialFeaturesSection profile={profile} />
        <BrandFilmsSection profile={profile} />
        <BrandContactSection profile={profile} />
        <FollowBrandSection profile={profile} />
        <SimilarBrandsSection brands={similarBrands} />
      </div>
    </AppShell>
  );
}
