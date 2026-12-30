import { useEffect, useState, type Dispatch, type SetStateAction } from 'react';

import { readStoredValue, writeStoredValue } from '../stores/persistence';

/**
 * `useState` that mirrors its value into local storage under `key`. Reads are
 * SSR-safe (falls back to the initial value without `window`) and parsing
 * failures are ignored.
 */
export function usePersistedState<T>(
  key: string,
  initialValue: T | (() => T),
): [T, Dispatch<SetStateAction<T>>] {
  const [value, setValue] = useState<T>(() => {
    const fallback =
      typeof initialValue === 'function'
        ? (initialValue as () => T)()
        : initialValue;
    return readStoredValue<T>(key, fallback);
  });

  useEffect(() => {
    writeStoredValue(key, value);
  }, [key, value]);

  return [value, setValue];
}
