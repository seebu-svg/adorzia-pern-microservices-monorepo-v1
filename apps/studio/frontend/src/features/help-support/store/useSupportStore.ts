import { create } from 'zustand';

import { readStoredValue, writeStoredValue } from '../../../stores/persistence';
import {
  buildSupportRequest,
  type NewSupportRequestDraft,
  type SupportRequest,
} from '../data/help';

/** Browser-storage key for persisted support requests. */
export const SUPPORT_REQUESTS_STORAGE_KEY = 'adorzia.studio.support-requests';

function isRequestList(value: unknown): value is SupportRequest[] {
  return (
    Array.isArray(value) &&
    value.every(
      (item) =>
        typeof item === 'object' &&
        item !== null &&
        'id' in item &&
        'reference' in item &&
        'subject' in item,
    )
  );
}

interface SupportState {
  requests: SupportRequest[];
  submitRequest: (draft: NewSupportRequestDraft) => SupportRequest;
  resetSupport: () => void;
}

function persist(requests: SupportRequest[]): void {
  writeStoredValue(SUPPORT_REQUESTS_STORAGE_KEY, requests);
}

/** Help & Support request state persisted in localStorage. */
export const useSupportStore = create<SupportState>()((set, get) => ({
  requests: readStoredValue(
    SUPPORT_REQUESTS_STORAGE_KEY,
    [] as SupportRequest[],
    isRequestList,
  ),
  submitRequest: (draft) => {
    const request = buildSupportRequest(draft, get().requests);
    set((state) => {
      const requests = [request, ...state.requests];
      persist(requests);
      return { requests };
    });
    return request;
  },
  resetSupport: () =>
    set(() => {
      persist([]);
      return { requests: [] };
    }),
}));

/** Clears stored support requests (used by tests and reset actions). */
export function resetSupportStore(): void {
  useSupportStore.setState({ requests: [] });
}
