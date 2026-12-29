import type { PassportProfile } from '../../data/passportProfiles';

export type VerifyLookupState =
  | { status: 'idle' }
  | { status: 'missing'; id: string }
  | { status: 'found'; id: string; profile: PassportProfile };
