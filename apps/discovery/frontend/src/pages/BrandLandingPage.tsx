import {
  BrandFaqsSection,
  BrandHowItWorksSection,
  BrandSignInSection,
  JoinAsBrandSection,
} from '../features/join/components/BrandLandingClosingSections';
import {
  BrandPlansPricingSection,
  CollectionAttributionSection,
  CreativeProjectManagementSection,
  DigitalDesignPassportServicesSection,
  QrLabelIntegrationSection,
} from '../features/join/components/BrandLandingBenefitSections';
import {
  BrandBenefitsSection,
  BrandLandingHeroSection,
  CommercialStyleBoxesSection,
  DesignerDiscoverySection,
  TalentRecruitmentSection,
} from '../features/join/components/BrandLandingHeroSections';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { AppShell } from '../layouts/AppShell';

/** Brand Partnership landing page: /join/brand. */
export function BrandLandingPage() {
  useDocumentTitle('Join as Brand · Adorzia');

  return (
    <AppShell>
      <div>
        <BrandLandingHeroSection />
        <BrandBenefitsSection />
        <DesignerDiscoverySection />
        <TalentRecruitmentSection />
        <CommercialStyleBoxesSection />
        <CreativeProjectManagementSection />
        <CollectionAttributionSection />
        <DigitalDesignPassportServicesSection />
        <QrLabelIntegrationSection />
        <BrandPlansPricingSection />
        <BrandHowItWorksSection />
        <BrandFaqsSection />
        <JoinAsBrandSection />
        <BrandSignInSection />
      </div>
    </AppShell>
  );
}
