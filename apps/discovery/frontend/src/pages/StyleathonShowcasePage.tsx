import {
  FeaturedChallengesSection,
  FeaturedParticipantsSection,
  UpcomingChallengesSection,
} from '../features/spotlight/components/StyleathonChallengeSections';
import {
  EnterCompetitionSection,
  PreviousEditionsSection,
  VisitStyleathonSection,
} from '../features/spotlight/components/StyleathonClosingSections';
import {
  FinalistShowcaseSection,
  WinnerProfilesSection,
  WinningCreationsSection,
} from '../features/spotlight/components/StyleathonShowcaseSections';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { AppShell } from '../layouts/AppShell';

/** Styleathon Showcase page: /spotlight/styleathon. */
export function StyleathonShowcasePage() {
  useDocumentTitle('Styleathon Showcase · Adorzia');

  return (
    <AppShell>
      <div>
        <FeaturedChallengesSection />
        <UpcomingChallengesSection />
        <FeaturedParticipantsSection />
        <FinalistShowcaseSection />
        <WinningCreationsSection />
        <WinnerProfilesSection />
        <PreviousEditionsSection />
        <VisitStyleathonSection />
        <EnterCompetitionSection />
      </div>
    </AppShell>
  );
}
