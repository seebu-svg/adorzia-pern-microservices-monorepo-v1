import { useState } from 'react';

import {
  DEFAULT_DESIGNER_FILTERS,
  DESIGNER_CITIES,
  DESIGNER_SORT_OPTIONS,
  DESIGNER_SPECIALISATIONS,
  filterAndSortDesigners,
  type DesignerFilters,
} from '../data/designers';
import { DesignersHero } from '../features/designers/components/DesignersHero';
import {
  AllDesignersDirectory,
  DesignerSearchControls,
} from '../features/designers/components/DesignerDiscovery';
import {
  CollaborationReadySection,
  EmergingDesignersSection,
  FeaturedDesignersShowcase,
  JoinDesignerCta,
  LocationsSection,
  SpecialisationsSection,
  TrendingDesignersSection,
  VerifiedDesignersSection,
} from '../features/designers/components/DesignerShowcases';
import { AppShell } from '../layouts/AppShell';
import { useLiveDesignerDirectory } from '../services/catalog/useLiveCatalog';

function readInitialFilters(): DesignerFilters {
  if (typeof window === 'undefined') return { ...DEFAULT_DESIGNER_FILTERS };

  const params = new URLSearchParams(window.location.search);
  const specialisationParam = params.get('specialisation');
  const locationParam = params.get('location');
  const sortParam = params.get('sort');

  return {
    query: params.get('q') ?? '',
    specialisation:
      DESIGNER_SPECIALISATIONS.find(
        (specialisation) => specialisation === specialisationParam,
      ) ?? 'All',
    location: DESIGNER_CITIES.find((city) => city === locationParam) ?? 'All',
    verifiedOnly: params.get('verified') === '1',
    availableOnly: params.get('available') === '1',
    sort:
      DESIGNER_SORT_OPTIONS.find((option) => option.value === sortParam)
        ?.value ?? 'featured',
  };
}

/** Discover Designers page: /designers. */
export function DesignersPage() {
  const [filters, setFilters] = useState<DesignerFilters>(readInitialFilters);
  const designers = useLiveDesignerDirectory();
  const visibleDesigners = filterAndSortDesigners(designers, filters);

  return (
    <AppShell>
      <div>
        <DesignersHero />
        <DesignerSearchControls
          filters={filters}
          onChange={setFilters}
          visibleCount={visibleDesigners.length}
          totalCount={designers.length}
        />
        <FeaturedDesignersShowcase />
        <TrendingDesignersSection />
        <VerifiedDesignersSection />
        <EmergingDesignersSection />
        <SpecialisationsSection />
        <LocationsSection />
        <CollaborationReadySection />
        <AllDesignersDirectory
          designers={visibleDesigners}
          totalCount={designers.length}
          onReset={() => setFilters({ ...DEFAULT_DESIGNER_FILTERS })}
        />
        <JoinDesignerCta />
      </div>
    </AppShell>
  );
}
