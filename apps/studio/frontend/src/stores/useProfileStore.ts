import { create } from 'zustand';

import { DESIGNER } from '../components/navigation/data';
import {
  DESIGNER_BIOGRAPHY,
  PROFILE_SOCIAL_LINKS,
  PROFILE_SPECIALIZATIONS,
} from '../data/designerProfile';
import {
  ME_AVAILABILITY_OPTIONS,
  type MeAvailability,
} from '../data/meWorkspace';
import { readStoredValue, writeStoredValue } from './persistence';

/** Browser-storage key for the persisted designer profile preferences. */
export const PROFILE_STORAGE_KEY = 'adorzia.studio.profile';

export interface EditableSocialLinks {
  website: string;
  instagram: string;
  linkedin: string;
  behance: string;
}

export interface EditableProfile {
  name: string;
  professionalTitle: string;
  studio: string;
  location: string;
  handle: string;
  headline: string;
  biography: string;
  specializations: string[];
  socialLinks: EditableSocialLinks;
}

function socialUrl(id: string): string {
  return PROFILE_SOCIAL_LINKS.find((link) => link.id === id)?.url ?? '';
}

/** Fresh copy of the seeded professional profile used by the editor and reset. */
export function createDefaultProfileDetails(): EditableProfile {
  return {
    name: DESIGNER.name,
    professionalTitle: DESIGNER.role,
    studio: DESIGNER.studio,
    location: DESIGNER.location,
    handle: DESIGNER.handle,
    headline: DESIGNER_BIOGRAPHY.headline,
    biography: DESIGNER_BIOGRAPHY.paragraphs.join('\n\n'),
    specializations: PROFILE_SPECIALIZATIONS.map(
      (specialization) => specialization.name,
    ),
    socialLinks: {
      website: socialUrl('social-website'),
      instagram: socialUrl('social-instagram'),
      linkedin: socialUrl('social-linkedin'),
      behance: socialUrl('social-behance'),
    },
  };
}

function normalizeString(value: unknown, fallback: string): string {
  return typeof value === 'string' && value.trim().length > 0
    ? value.trim()
    : fallback;
}

function normalizeProfileDetails(value: unknown): EditableProfile {
  const defaults = createDefaultProfileDetails();
  if (typeof value !== 'object' || value === null) return defaults;
  const candidate = value as Partial<EditableProfile>;
  const socialCandidate: Partial<EditableSocialLinks> =
    typeof candidate.socialLinks === 'object' && candidate.socialLinks !== null
      ? candidate.socialLinks
      : {};
  const specializations = Array.isArray(candidate.specializations)
    ? candidate.specializations
        .filter(
          (item): item is string =>
            typeof item === 'string' && item.trim().length > 0,
        )
        .map((item) => item.trim())
    : defaults.specializations;

  return {
    name: normalizeString(candidate.name, defaults.name),
    professionalTitle: normalizeString(
      candidate.professionalTitle,
      defaults.professionalTitle,
    ),
    studio: normalizeString(candidate.studio, defaults.studio),
    location: normalizeString(candidate.location, defaults.location),
    handle: normalizeString(candidate.handle, defaults.handle),
    headline: normalizeString(candidate.headline, defaults.headline),
    biography: normalizeString(candidate.biography, defaults.biography),
    specializations:
      specializations.length > 0 ? specializations : defaults.specializations,
    socialLinks: {
      website:
        typeof socialCandidate.website === 'string'
          ? socialCandidate.website
          : defaults.socialLinks.website,
      instagram:
        typeof socialCandidate.instagram === 'string'
          ? socialCandidate.instagram
          : defaults.socialLinks.instagram,
      linkedin:
        typeof socialCandidate.linkedin === 'string'
          ? socialCandidate.linkedin
          : defaults.socialLinks.linkedin,
      behance:
        typeof socialCandidate.behance === 'string'
          ? socialCandidate.behance
          : defaults.socialLinks.behance,
    },
  };
}

interface StoredProfile {
  availability: MeAvailability;
  profile?: EditableProfile;
}

function isStoredProfile(value: unknown): value is StoredProfile {
  return (
    typeof value === 'object' &&
    value !== null &&
    'availability' in value &&
    ME_AVAILABILITY_OPTIONS.some(
      (option) => option.id === (value as StoredProfile).availability,
    )
  );
}

function isAvailability(value: unknown): value is MeAvailability {
  return ME_AVAILABILITY_OPTIONS.some((option) => option.id === value);
}

export interface AvailabilityMeta {
  id: MeAvailability;
  label: string;
  availabilityLabel: string;
}

/** Resolves the display labels for an availability option. */
export function availabilityMeta(id: MeAvailability): AvailabilityMeta {
  const option =
    ME_AVAILABILITY_OPTIONS.find((item) => item.id === id) ??
    ME_AVAILABILITY_OPTIONS[0]!;
  return {
    id: option.id,
    label: option.label,
    availabilityLabel: option.availabilityLabel,
  };
}

interface ProfileState {
  availability: MeAvailability;
  profile: EditableProfile;
  setAvailability: (availability: MeAvailability) => void;
  updateProfile: (profile: EditableProfile) => void;
  /** Applies a server profile snapshot fetched from the live Studio API. */
  hydrateProfile: (
    profile: EditableProfile,
    availability?: MeAvailability,
  ) => void;
  resetProfile: () => void;
}

const initialProfile: StoredProfile = readStoredValue<StoredProfile>(
  PROFILE_STORAGE_KEY,
  { availability: 'available' },
  isStoredProfile,
);
const initialDetails = normalizeProfileDetails(initialProfile.profile);

/**
 * Shared designer profile details and availability preferences used by the
 * Profile page, account menu, Me workspace and Settings page.
 */
export const useProfileStore = create<ProfileState>()((set) => ({
  availability: initialProfile.availability,
  profile: initialDetails,
  setAvailability: (availability) => {
    if (!isAvailability(availability)) return;
    set((state) => {
      writeStoredValue(PROFILE_STORAGE_KEY, {
        availability,
        profile: state.profile,
      });
      return { availability };
    });
  },
  updateProfile: (profile) => {
    const normalized = normalizeProfileDetails(profile);
    set((state) => {
      writeStoredValue(PROFILE_STORAGE_KEY, {
        availability: state.availability,
        profile: normalized,
      });
      return { profile: normalized };
    });
  },
  hydrateProfile: (profile, availability) => {
    const normalized = normalizeProfileDetails(profile);
    set((state) => {
      const nextAvailability =
        availability && isAvailability(availability)
          ? availability
          : state.availability;
      writeStoredValue(PROFILE_STORAGE_KEY, {
        availability: nextAvailability,
        profile: normalized,
      });
      return { profile: normalized, availability: nextAvailability };
    });
  },
  resetProfile: () => {
    const profile = createDefaultProfileDetails();
    writeStoredValue(PROFILE_STORAGE_KEY, {
      availability: 'available',
      profile,
    });
    set({ availability: 'available', profile });
  },
}));

/** Restores the default profile snapshot (used by tests). */
export function resetProfileStore(): void {
  useProfileStore.setState({
    availability: 'available',
    profile: createDefaultProfileDetails(),
  });
}
