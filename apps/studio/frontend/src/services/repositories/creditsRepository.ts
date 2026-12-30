import { useQuery } from '@tanstack/react-query';

import type { DesignCredit } from '../../features/design-credits/data/mockCredits';
import { listCredits } from '../live/studioApi';
import { creditDtoToDesignCredit } from '../live/studioMappers';
import { hasLiveSession } from '../live/session';

export const creditsQueryKey = ['studio', 'credits', 'live'] as const;

/** GET /credits — owner creative credit records. */
export function fetchOwnerCredits(): Promise<DesignCredit[]> {
  return listCredits().then((page) =>
    page.items.map(creditDtoToDesignCredit),
  );
}

/** Live credits query; idle without an authenticated browser session. */
export function useLiveCreditsRepository() {
  return useQuery({
    queryKey: creditsQueryKey,
    queryFn: fetchOwnerCredits,
    enabled: hasLiveSession(),
    staleTime: 60_000,
  });
}
