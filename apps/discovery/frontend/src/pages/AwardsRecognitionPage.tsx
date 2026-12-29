import {
  AwardCategoriesSection,
  AwardRecipientsSection,
  FeaturedAwardsSection,
} from '../features/spotlight/components/AwardsRecognitionShowcaseSections';
import {
  RecognitionArchiveSection,
  RecognizedCollectionsSection,
  RecognizedDesignersSection,
} from '../features/spotlight/components/AwardsRecognitionArchiveSections';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { AppShell } from '../layouts/AppShell';

/** Awards & Recognition page: /spotlight/awards. */
export function AwardsRecognitionPage() {
  useDocumentTitle('Awards & Recognition · Adorzia');

  return (
    <AppShell>
      <div>
        <FeaturedAwardsSection />
        <AwardCategoriesSection />
        <AwardRecipientsSection />
        <RecognizedCollectionsSection />
        <RecognizedDesignersSection />
        <RecognitionArchiveSection />
      </div>
    </AppShell>
  );
}
