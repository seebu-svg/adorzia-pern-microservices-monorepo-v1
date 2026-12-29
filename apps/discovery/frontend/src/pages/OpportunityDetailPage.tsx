import { getOpportunityProfile } from '../data/opportunityProfiles';
import {
  OpportunityApplySection,
  OpportunityNotFound,
  OpportunitySimilarSection,
} from '../features/opportunities/components/detail/OpportunityDetailConnectSections';
import {
  OpportunityBrandInfoSection,
  OpportunityCreativeBriefSection,
  OpportunityDetailHero,
} from '../features/opportunities/components/detail/OpportunityDetailHeroSections';
import {
  OpportunityAttributionSection,
  OpportunityDeadlineSection,
  OpportunityIpTermsSection,
  OpportunityTimelineSection,
} from '../features/opportunities/components/detail/OpportunityDetailTermsSections';
import {
  OpportunityCompensationSection,
  OpportunityContractTypeSection,
  OpportunityDeliverablesSection,
  OpportunityEligibilitySection,
  OpportunitySpecializationSection,
} from '../features/opportunities/components/detail/OpportunityDetailWorkSections';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { AppShell } from '../layouts/AppShell';

/** Public Opportunity Detail page: /opportunities/:slug. */
export function OpportunityDetailPage({ slug }: { slug: string }) {
  const profile = getOpportunityProfile(slug);

  useDocumentTitle(
    profile ? `${profile.title} · Adorzia` : 'Opportunity not found · Adorzia',
  );

  if (!profile) {
    return (
      <AppShell>
        <div>
          <OpportunityNotFound slug={slug} />
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div>
        <OpportunityDetailHero profile={profile} />
        <OpportunityBrandInfoSection profile={profile} />
        <OpportunityCreativeBriefSection profile={profile} />
        <OpportunitySpecializationSection profile={profile} />
        <OpportunityEligibilitySection profile={profile} />
        <OpportunityDeliverablesSection profile={profile} />
        <OpportunityCompensationSection profile={profile} />
        <OpportunityContractTypeSection profile={profile} />
        <OpportunityTimelineSection profile={profile} />
        <OpportunityDeadlineSection profile={profile} />
        <OpportunityAttributionSection profile={profile} />
        <OpportunityIpTermsSection profile={profile} />
        <OpportunityApplySection profile={profile} />
        <OpportunitySimilarSection profile={profile} />
      </div>
    </AppShell>
  );
}
