/**
 * Local-storage helpers for persisted Studio workspace state. All reads and
 * writes are best-effort and SSR-safe (no storage access without `window`).
 */

export interface StudioStorage {
  getItem: (key: string) => string | null;
  setItem: (key: string, value: string) => void;
  removeItem?: (key: string) => void;
}

export type StoredValueGuard<T> = (value: unknown) => value is T;

function resolveStorage(storage?: StudioStorage): StudioStorage | undefined {
  if (storage) return storage;
  if (typeof window === 'undefined') return undefined;
  try {
    return window.localStorage;
  } catch {
    return undefined;
  }
}

export function readStoredValue<T>(
  key: string,
  fallback: T,
  guard?: StoredValueGuard<T>,
  storage?: StudioStorage,
): T {
  const target = resolveStorage(storage);
  if (!target) return fallback;
  try {
    const raw = target.getItem(key);
    if (!raw) return fallback;
    const parsed: unknown = JSON.parse(raw);
    if (guard && !guard(parsed)) return fallback;
    return (parsed as T) ?? fallback;
  } catch {
    return fallback;
  }
}

export function writeStoredValue<T>(
  key: string,
  value: T,
  storage?: StudioStorage,
): void {
  const target = resolveStorage(storage);
  if (!target) return;
  try {
    target.setItem(key, JSON.stringify(value));
  } catch {
    // Persistence is best-effort (private mode, quota, disabled storage).
  }
}

export function removeStoredValue(key: string, storage?: StudioStorage): void {
  const target = resolveStorage(storage);
  if (!target?.removeItem) return;
  try {
    target.removeItem(key);
  } catch {
    // Ignore storage failures.
  }
}

export function isRecordArray(value: unknown): value is readonly unknown[] {
  return Array.isArray(value);
}
