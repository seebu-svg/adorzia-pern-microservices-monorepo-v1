import { AppShell } from '../layouts/AppShell';
import {
  CollectionsSection,
  FeaturedBrandsSection,
  FeaturedDesignersSection,
} from '../features/landing/components/DiscoverySections';
import {
  CollaborationsSection,
  EmergingTalentSection,
  OpportunitiesSection,
  StyleathonSection,
} from '../features/landing/components/CollaborationSections';
import {
  DesignPassportSection,
  SpotlightSection,
} from '../features/landing/components/IdentitySections';
import {
  DesignerStoriesSection,
  EditorialSection,
  FashionFilmsSection,
} from '../features/landing/components/StorySections';
import {
  CommunitySection,
  EcosystemSection,
  NewsletterSection,
} from '../features/landing/components/EcosystemSections';
import { HeroCarousel } from '../features/landing/components/HeroCarousel';

/** Adorzia.com homepage — 17 editorial sections between header and footer. */
export function LandingPage() {
  return (
    <AppShell>
      <div className="-mt-5">
        <HeroCarousel />
        <FeaturedDesignersSection />
        <CollectionsSection />
        <CollaborationsSection />
        <EmergingTalentSection />
        <FeaturedBrandsSection />
        <DesignPassportSection />
        <DesignerStoriesSection />
        <OpportunitiesSection />
        <SpotlightSection />
        <StyleathonSection />
        <FashionFilmsSection />
        <EditorialSection />
        <EcosystemSection />
        <CommunitySection />
        <NewsletterSection />
      </div>
    </AppShell>
  );
}
