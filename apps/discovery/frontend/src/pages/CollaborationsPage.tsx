import {
  CollaborationArchiveSection,
  OpenCollaborationOpportunitiesSection,
  PostCollaborationSection,
} from '../features/collaborations/components/CollaborationCommunity';
import { CollaborationsHero } from '../features/collaborations/components/CollaborationsHero';
import {
  CollaborationCampaignsSection,
  EmergingTalentPartnershipsSection,
  FeaturedCollaborationsSection,
  IndependentPartnershipsSection,
  LatestCollaborationsSection,
} from '../features/collaborations/components/CollaborationShowcases';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { AppShell } from '../layouts/AppShell';

/** Collaborations homepage: /collaborations. */
export function CollaborationsPage() {
  useDocumentTitle('Collaborations · Adorzia');

  return (
    <AppShell>
      <div>
        <CollaborationsHero />
        <FeaturedCollaborationsSection />
        <LatestCollaborationsSection />
        <CollaborationCampaignsSection />
        <IndependentPartnershipsSection />
        <EmergingTalentPartnershipsSection />
        <OpenCollaborationOpportunitiesSection />
        <CollaborationArchiveSection />
        <PostCollaborationSection />
      </div>
    </AppShell>
  );
}
