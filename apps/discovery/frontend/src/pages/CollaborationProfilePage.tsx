import {
  getCollaborationProfile,
  getRelatedCollaborations,
} from '../data/collaborationProfiles';
import {
  CollaborationBehindScenesSection,
  CollaborationCreditsSection,
  CollaborationNotFound,
  CollaborationPassportsSection,
  RelatedCollaborationsSection,
} from '../features/collaborations/components/profile/CollaborationProfileConnectSections';
import {
  CollaborationBrandIdentitySection,
  CollaborationCampaignSection,
  CollaborationDesignerIdentitySection,
  CollaborationHero,
  CollaborationStorySection,
} from '../features/collaborations/components/profile/CollaborationProfileHeroSections';
import {
  CollaborationBriefSection,
  CollaborationGallerySection,
  CollaborationResponsibilitiesSection,
} from '../features/collaborations/components/profile/CollaborationProfileWorkSections';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { AppShell } from '../layouts/AppShell';

/** Public Collaboration Detail page: /collaborations/:slug. */
export function CollaborationProfilePage({ slug }: { slug: string }) {
  const profile = getCollaborationProfile(slug);

  useDocumentTitle(
    profile
      ? `${profile.title} · Adorzia`
      : 'Collaboration not found · Adorzia',
  );

  if (!profile) {
    return (
      <AppShell>
        <div>
          <CollaborationNotFound slug={slug} />
        </div>
      </AppShell>
    );
  }

  const relatedCollaborations = getRelatedCollaborations(profile);

  return (
    <AppShell>
      <div>
        <CollaborationHero profile={profile} />
        <CollaborationCampaignSection profile={profile} />
        <CollaborationBrandIdentitySection profile={profile} />
        <CollaborationDesignerIdentitySection profile={profile} />
        <CollaborationStorySection profile={profile} />
        <CollaborationBriefSection profile={profile} />
        <CollaborationResponsibilitiesSection profile={profile} />
        <CollaborationGallerySection profile={profile} />
        <CollaborationCreditsSection profile={profile} />
        <CollaborationPassportsSection profile={profile} />
        <CollaborationBehindScenesSection profile={profile} />
        <RelatedCollaborationsSection collaborations={relatedCollaborations} />
      </div>
    </AppShell>
  );
}
