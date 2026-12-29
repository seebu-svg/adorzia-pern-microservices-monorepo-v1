import {
  ExploreStyleathonSection,
  SponsorsPartnersSection,
  UpcomingFashionEventsSection,
} from '../features/spotlight/components/SpotlightCommunitySections';
import {
  CompetitionWinnersSection,
  FeaturedStyleathonChallengesSection,
} from '../features/spotlight/components/SpotlightCompetitionSections';
import { SpotlightHero } from '../features/spotlight/components/SpotlightHero';
import {
  FeaturedCreativeAchievementsSection,
  IndustryRecognitionSection,
  OutstandingCollectionsSection,
} from '../features/spotlight/components/SpotlightShowcaseSections';
import {
  DesignerOfTheMonthSection,
  RisingStarsSection,
} from '../features/spotlight/components/SpotlightTalentSections';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { AppShell } from '../layouts/AppShell';

/** Adorzia Spotlight page: /spotlight. */
export function SpotlightPage() {
  useDocumentTitle('Adorzia Spotlight · Adorzia');

  return (
    <AppShell>
      <div>
        <SpotlightHero />
        <DesignerOfTheMonthSection />
        <RisingStarsSection />
        <FeaturedCreativeAchievementsSection />
        <OutstandingCollectionsSection />
        <IndustryRecognitionSection />
        <FeaturedStyleathonChallengesSection />
        <CompetitionWinnersSection />
        <UpcomingFashionEventsSection />
        <SponsorsPartnersSection />
        <ExploreStyleathonSection />
      </div>
    </AppShell>
  );
}
