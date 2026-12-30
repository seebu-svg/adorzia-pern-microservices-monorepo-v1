import type { PassportPublicKeyJwk } from '@adorzia/event-contracts';

import { ServiceRequestError, fetchStudioInternal } from '../../../infrastructure/serviceClient.js';

export type CatalogEntityType =
  | 'designer'
  | 'design'
  | 'collection'
  | 'publication'
  | 'passport'
  | 'credit'
  | 'rank'
  | 'achievement';

export const CATALOG_ENTITY_PLURAL: Record<CatalogEntityType, string> = {
  designer: 'designers',
  design: 'designs',
  collection: 'collections',
  publication: 'publications',
  passport: 'passports',
  credit: 'credits',
  rank: 'ranks',
  achievement: 'achievements',
};

export function isCatalogEntityType(value: string): value is CatalogEntityType {
  return Object.prototype.hasOwnProperty.call(CATALOG_ENTITY_PLURAL, value);
}

/** Raised when Studio's internal API cannot be reached or responds unexpectedly. */
export class StudioUnavailableError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'StudioUnavailableError';
  }
}

interface CatalogSnapshotResponse {
  entityType: string;
  entityId: string;
  snapshot: Record<string, unknown>;
}

/**
 * Pulls the allowlisted public snapshot for one entity from Studio's internal catalog API.
 * Returns `null` when Studio reports the entity is not publicly visible.
 */
export async function fetchCatalogSnapshot(
  entityType: CatalogEntityType,
  entityId: string,
): Promise<Record<string, unknown> | null> {
  const plural = CATALOG_ENTITY_PLURAL[entityType];
  try {
    const response = await fetchStudioInternal<CatalogSnapshotResponse>(
      `/internal/v1/catalog/${plural}/${encodeURIComponent(entityId)}`,
    );
    return response.snapshot;
  } catch (error) {
    if (error instanceof ServiceRequestError && error.status === 404) return null;
    throw new StudioUnavailableError(
      error instanceof Error ? error.message : 'Studio catalog API request failed',
    );
  }
}

export interface PassportAttestationRecord {
  payloadVersion: number;
  payloadHash: string;
  signature: string;
  keyId: string;
  algorithm: string;
  issuedAt: string;
}

export interface PassportVerificationRecord {
  found: true;
  scope: 'design' | 'designer';
  passportCode: string;
  status: string;
  snapshot: Record<string, unknown>;
  attestation: PassportAttestationRecord | null;
}

/** Live verification record for a passport code. Returns `null` when Studio does not know it. */
export async function fetchPassportAttestation(
  code: string,
): Promise<PassportVerificationRecord | null> {
  try {
    return await fetchStudioInternal<PassportVerificationRecord>(
      `/internal/v1/passports/${encodeURIComponent(code)}/attestation`,
    );
  } catch (error) {
    if (error instanceof ServiceRequestError && error.status === 404) return null;
    throw new StudioUnavailableError(
      error instanceof Error ? error.message : 'Studio passport attestation request failed',
    );
  }
}

export async function fetchPassportKeys(): Promise<PassportPublicKeyJwk[]> {
  try {
    const response = await fetchStudioInternal<{ keys: PassportPublicKeyJwk[] }>(
      '/internal/v1/passport-keys',
    );
    return response.keys ?? [];
  } catch (error) {
    throw new StudioUnavailableError(
      error instanceof Error ? error.message : 'Studio passport key request failed',
    );
  }
}

export interface StudioCatalogChange {
  seq: number;
  entityType: string;
  entityId: string;
  state: string;
  sourceVersion: number;
  occurredAt: string;
}

export async function fetchCatalogChanges(
  cursor: string | undefined,
  limit = 100,
): Promise<{ changes: StudioCatalogChange[]; nextCursor: string | null }> {
  const query = new URLSearchParams({ limit: String(limit) });
  if (cursor) query.set('cursor', cursor);
  try {
    return await fetchStudioInternal<{ changes: StudioCatalogChange[]; nextCursor: string | null }>(
      `/internal/v1/catalog/changes?${query.toString()}`,
    );
  } catch (error) {
    throw new StudioUnavailableError(
      error instanceof Error ? error.message : 'Studio catalog change feed request failed',
    );
  }
}
