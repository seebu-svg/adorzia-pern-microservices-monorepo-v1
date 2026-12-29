import {
  AwardsRecognitionSection,
  DesignerFaqsSection,
  DesignerSignInSection,
  HowItWorksSection,
  JoinAsDesignerSection,
} from '../features/join/components/DesignerLandingClosingSections';
import {
  DigitalDesignPassportSection,
  PaidCollaborationOpportunitiesSection,
  StyleathonParticipationSection,
  StyleBoxIntroSection,
  VerifiedDesignCreditsSection,
} from '../features/join/components/DesignerLandingBenefitSections';
import {
  DesignerBenefitsSection,
  DesignerLandingHeroSection,
  FreeProfessionalIdentitySection,
  PermanentCreativeProfileSection,
  PortfolioShowcaseSection,
} from '../features/join/components/DesignerLandingHeroSections';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { AppShell } from '../layouts/AppShell';

/** Join as Designer landing page: /join/designer. */
export function DesignerLandingPage() {
  useDocumentTitle('Join as Designer · Adorzia');

  return (
    <AppShell>
      <div>
        <DesignerLandingHeroSection />
        <DesignerBenefitsSection />
        <FreeProfessionalIdentitySection />
        <PermanentCreativeProfileSection />
        <PortfolioShowcaseSection />
        <VerifiedDesignCreditsSection />
        <DigitalDesignPassportSection />
        <StyleBoxIntroSection />
        <PaidCollaborationOpportunitiesSection />
        <StyleathonParticipationSection />
        <AwardsRecognitionSection />
        <HowItWorksSection />
        <DesignerFaqsSection />
        <JoinAsDesignerSection />
        <DesignerSignInSection />
      </div>
    </AppShell>
  );
}
