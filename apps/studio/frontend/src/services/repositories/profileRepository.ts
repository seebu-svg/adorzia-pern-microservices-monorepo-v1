import { useQuery } from '@tanstack/react-query';

import {
  ME_AVAILABILITY_OPTIONS,
  type MeAvailability,
} from '../../data/meWorkspace';
import {
  useProfileStore,
  type EditableProfile,
} from '../../stores/useProfileStore';
import { getOwnerProfile, updateOwnerProfile } from '../live/studioApi';
import {
  editableProfileToUpdatePayload,
  profileDtoToEditableProfile,
} from '../live/studioMappers';
import { hasLiveSession } from '../live/session';
import type { OwnerProfileDto } from '../live/studioDtos';

export const ownerProfileQueryKey = ['studio', 'owner-profile'] as const;

function availabilityFromServer(
  value: string | null,
): MeAvailability | undefined {
  if (!value) return undefined;
  return ME_AVAILABILITY_OPTIONS.find((option) => option.id === value)?.id;
}

/** GET /profile — owner profile for the authenticated designer. */
export function fetchOwnerProfile(): Promise<OwnerProfileDto> {
  return getOwnerProfile();
}

/** Live owner profile query; idle without an authenticated browser session. */
export function useOwnerProfileRepository() {
  return useQuery({
    queryKey: ownerProfileQueryKey,
    queryFn: fetchOwnerProfile,
    enabled: hasLiveSession(),
    staleTime: 60_000,
  });
}

/** Maps a server profile snapshot into the store, keeping seeded fallbacks. */
export function applyOwnerProfile(dto: OwnerProfileDto): EditableProfile {
  const store = useProfileStore.getState();
  const next = profileDtoToEditableProfile(dto, store.profile);
  store.hydrateProfile(next, availabilityFromServer(dto.availability));
  return next;
}

/** PATCH /profile — persists editor changes and reconciles the store. */
export async function saveOwnerProfile(
  profile: EditableProfile,
  availability?: MeAvailability,
): Promise<EditableProfile | null> {
  if (!hasLiveSession()) return null;
  const dto = await updateOwnerProfile(
    editableProfileToUpdatePayload(profile, availability),
  );
  return applyOwnerProfile(dto);
}
