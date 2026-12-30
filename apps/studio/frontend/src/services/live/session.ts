import { isAuthenticated } from '../auth';

/**
 * True when a live OIDC session exists in the browser. Static rendering and
 * unit tests have no session, so callers fall back to seeded fixtures.
 */
export function hasLiveSession(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return isAuthenticated();
  } catch {
    return false;
  }
}

/** Generates an Idempotency-Key for mutating POST requests. */
export function idempotencyKey(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `idem-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}
