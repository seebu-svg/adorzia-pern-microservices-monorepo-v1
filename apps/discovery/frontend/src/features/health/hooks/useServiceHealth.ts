import { useQuery } from '@tanstack/react-query';

import { fetchServiceStatus } from '../api';

/** Polls the domain backend liveness endpoint for the landing-page status card. */
export function useServiceHealth() {
  return useQuery({
    queryKey: ['service-health'],
    queryFn: ({ signal }) => fetchServiceStatus({ signal }),
    refetchInterval: 30_000,
    staleTime: 10_000,
    retry: false,
  });
}
