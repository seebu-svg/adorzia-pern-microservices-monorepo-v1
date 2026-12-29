import { useState } from 'react';

import {
  DEFAULT_OPPORTUNITY_FILTERS,
  OPPORTUNITY_CITIES,
  OPPORTUNITY_DIRECTORY,
  OPPORTUNITY_SORT_OPTIONS,
  OPPORTUNITY_TYPES,
  OPPORTUNITY_WORK_MODES,
  filterAndSortOpportunities,
  type OpportunityFilters,
} from '../data/opportunities';
import { OpportunitiesHero } from '../features/opportunities/components/OpportunitiesHero';
import { OpportunityFiltersSection } from '../features/opportunities/components/OpportunityDiscovery';
import { OpportunitySearchSection } from '../features/opportunities/components/OpportunitySearch';
import {
  DesignCommissionsSection,
  FeaturedOpportunitiesSection,
  FreelanceOpportunitiesSection,
  FullTimePositionsSection,
  InternshipsSection,
  PaidDesignProjectsSection,
  RemoteOpportunitiesSection,
} from '../features/opportunities/components/OpportunityShowcases';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { AppShell } from '../layouts/AppShell';

function readInitialFilters(): OpportunityFilters {
  if (typeof window === 'undefined') {
    return { ...DEFAULT_OPPORTUNITY_FILTERS };
  }

  const params = new URLSearchParams(window.location.search);
  const typeParam = params.get('type');
  const modeParam = params.get('mode');
  const cityParam = params.get('city') ?? params.get('location');
  const sortParam = params.get('sort');

  return {
    query: params.get('q') ?? '',
    type: OPPORTUNITY_TYPES.find((type) => type === typeParam) ?? 'All',
    workMode:
      OPPORTUNITY_WORK_MODES.find((mode) => mode === modeParam) ?? 'All',
    city: OPPORTUNITY_CITIES.find((city) => city === cityParam) ?? 'All',
    remoteOnly: params.get('remote') === '1',
    closingSoonOnly: params.get('closing') === '1',
    verifiedOnly: params.get('verified') === '1',
    sort:
      OPPORTUNITY_SORT_OPTIONS.find((option) => option.value === sortParam)
        ?.value ?? 'featured',
  };
}

/** Open Collaboration Opportunities: /opportunities. */
export function OpportunitiesPage() {
  useDocumentTitle('Open Opportunities · Adorzia');

  const [filters, setFilters] =
    useState<OpportunityFilters>(readInitialFilters);
  const visibleOpportunities = filterAndSortOpportunities(
    OPPORTUNITY_DIRECTORY,
    filters,
  );

  return (
    <AppShell>
      <div>
        <OpportunitiesHero />
        <OpportunitySearchSection
          filters={filters}
          onChange={setFilters}
          visibleCount={visibleOpportunities.length}
        />
        <FeaturedOpportunitiesSection />
        <PaidDesignProjectsSection />
        <FreelanceOpportunitiesSection />
        <FullTimePositionsSection />
        <InternshipsSection />
        <DesignCommissionsSection />
        <RemoteOpportunitiesSection />
        <OpportunityFiltersSection
          filters={filters}
          onChange={setFilters}
          opportunities={visibleOpportunities}
          totalCount={OPPORTUNITY_DIRECTORY.length}
          onReset={() => setFilters({ ...DEFAULT_OPPORTUNITY_FILTERS })}
        />
      </div>
    </AppShell>
  );
}
