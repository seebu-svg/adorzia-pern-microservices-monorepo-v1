import { create } from 'zustand';

import { readStoredValue, writeStoredValue } from './persistence';

/** Browser-storage key for persisted workspace transactions. */
export const EARNINGS_STORAGE_KEY = 'adorzia.studio.earnings';

interface StoredEarnings {
  payoutRequested: boolean;
}

function isStoredEarnings(value: unknown): value is StoredEarnings {
  return (
    typeof value === 'object' &&
    value !== null &&
    'payoutRequested' in value &&
    typeof (value as StoredEarnings).payoutRequested === 'boolean'
  );
}

interface EarningsState {
  payoutRequested: boolean;
  requestPayout: () => void;
  resetEarnings: () => void;
}

const initialEarnings = readStoredValue<StoredEarnings>(
  EARNINGS_STORAGE_KEY,
  { payoutRequested: false },
  isStoredEarnings,
);

/**
 * Persisted earnings state so a submitted payout request is not lost when the
 * designer navigates away from the Earnings page.
 */
export const useEarningsStore = create<EarningsState>()((set) => ({
  payoutRequested: initialEarnings.payoutRequested,
  requestPayout: () => {
    writeStoredValue(EARNINGS_STORAGE_KEY, { payoutRequested: true });
    set({ payoutRequested: true });
  },
  resetEarnings: () => {
    writeStoredValue(EARNINGS_STORAGE_KEY, { payoutRequested: false });
    set({ payoutRequested: false });
  },
}));

/** Restores the default earnings snapshot (used by tests). */
export function resetEarningsStore(): void {
  useEarningsStore.setState({ payoutRequested: false });
}
