import {
  CreativeJourneySection,
  DesignerBiographySection,
  DesignerPortraitSection,
} from '../features/spotlight/components/DesignerMonthHeroSections';
import {
  CreativeAchievementsSection,
  FeaturedCollectionsSection,
  SignatureCreationsSection,
} from '../features/spotlight/components/DesignerMonthWorkSections';
import {
  ExclusiveInterviewSection,
  PreviousFeaturedDesignersSection,
  ViewDesignerProfileSection,
} from '../features/spotlight/components/DesignerMonthClosingSections';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { AppShell } from '../layouts/AppShell';

/** Designer of the Month page: /spotlight/designer-of-the-month. */
export function DesignerOfTheMonthPage() {
  useDocumentTitle('Designer of the Month · Adorzia');

  return (
    <AppShell>
      <div>
        <DesignerPortraitSection />
        <DesignerBiographySection />
        <CreativeJourneySection />
        <SignatureCreationsSection />
        <FeaturedCollectionsSection />
        <CreativeAchievementsSection />
        <ExclusiveInterviewSection />
        <ViewDesignerProfileSection />
        <PreviousFeaturedDesignersSection />
      </div>
    </AppShell>
  );
}
