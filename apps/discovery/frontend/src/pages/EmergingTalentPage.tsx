import { useState } from 'react';

import {
  DEFAULT_EMERGING_TALENT_FILTERS,
  EMERGING_TALENTS,
  EMERGING_TALENT_CITIES,
  EMERGING_TALENT_SPECIALISATIONS,
  EMERGING_TALENT_SORT_OPTIONS,
  TALENT_TRACKS,
  filterAndSortEmergingTalent,
  type EmergingTalentFilters,
} from '../data/emergingTalent';
import { EmergingTalentDirectorySection } from '../features/designers/components/emerging/EmergingTalentDirectory';
import { EmergingTalentHero } from '../features/designers/components/emerging/EmergingTalentHero';
import {
  CreativePortfoliosSection,
  DebutCollectionsSection,
  DesignConceptsSection,
  EmergingStoriesSection,
  FashionGraduatesSection,
  FashionStudentsSection,
  FeaturedEmergingSection,
  IndependentDesignersSection,
  RisingTalentSection,
  StyleathonDiscoveriesSection,
} from '../features/designers/components/emerging/EmergingTalentShowcases';
import { JoinDesignerCta } from '../features/designers/components/DesignerShowcases';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { AppShell } from '../layouts/AppShell';

function readInitialFilters(): EmergingTalentFilters {
  if (typeof window === 'undefined') {
    return { ...DEFAULT_EMERGING_TALENT_FILTERS };
  }

  const params = new URLSearchParams(window.location.search);
  const trackParam = params.get('track');
  const specialisationParam = params.get('specialisation');
  const locationParam = params.get('location');
  const sortParam = params.get('sort');

  return {
    query: params.get('q') ?? '',
    track: TALENT_TRACKS.find((track) => track === trackParam) ?? 'All',
    specialisation:
      EMERGING_TALENT_SPECIALISATIONS.find(
        (specialisation) => specialisation === specialisationParam,
      ) ?? 'All',
    location:
      EMERGING_TALENT_CITIES.find((city) => city === locationParam) ?? 'All',
    sort:
      EMERGING_TALENT_SORT_OPTIONS.find((option) => option.value === sortParam)
        ?.value ?? 'featured',
  };
}

/** Emerging Talent page — /designers/emerging-talent. */
export function EmergingTalentPage() {
  useDocumentTitle('Emerging Talent — Adorzia');

  const [filters, setFilters] =
    useState<EmergingTalentFilters>(readInitialFilters);
  const visibleTalent = filterAndSortEmergingTalent(EMERGING_TALENTS, filters);

  return (
    <AppShell>
      <div className="-mt-5">
        <EmergingTalentHero />
        <FeaturedEmergingSection />
        <RisingTalentSection />
        <IndependentDesignersSection />
        <FashionStudentsSection />
        <FashionGraduatesSection />
        <DebutCollectionsSection />
        <DesignConceptsSection />
        <CreativePortfoliosSection />
        <StyleathonDiscoveriesSection />
        <EmergingStoriesSection />
        <EmergingTalentDirectorySection
          filters={filters}
          onChange={setFilters}
          talents={visibleTalent}
          totalCount={EMERGING_TALENTS.length}
          onReset={() => setFilters({ ...DEFAULT_EMERGING_TALENT_FILTERS })}
        />
        <JoinDesignerCta />
      </div>
    </AppShell>
  );
}
