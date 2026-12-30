import { useQuery } from '@tanstack/react-query';

import { getDesignerPassport } from '../live/studioApi';
import { hasLiveSession } from '../live/session';
import type { OwnerDesignerPassportDto } from '../live/studioDtos';

export const designerPassportQueryKey = ['studio', 'passport', 'me'] as const;

/** GET /passports/me — the designer's Digital Design Passport record. */
export function fetchDesignerPassport(): Promise<OwnerDesignerPassportDto> {
  return getDesignerPassport();
}

/** Live designer passport query; idle without an authenticated session. */
export function useDesignerPassportRepository() {
  return useQuery({
    queryKey: designerPassportQueryKey,
    queryFn: fetchDesignerPassport,
    enabled: hasLiveSession(),
    staleTime: 60_000,
  });
}
