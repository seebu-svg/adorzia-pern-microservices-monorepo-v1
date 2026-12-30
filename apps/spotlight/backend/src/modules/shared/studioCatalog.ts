import { ServiceRequestError, fetchStudioInternal } from '../../infrastructure/serviceClient.js';
import { HttpError } from '../../utils/http.js';

export interface StudioCatalogEntity {
  entityType: string;
  entityId: string;
  snapshot: Record<string, unknown>;
}

async function fetchCatalogSnapshot(
  entity: 'publications' | 'designers',
  id: string,
): Promise<Record<string, unknown>> {
  try {
    const result = await fetchStudioInternal<StudioCatalogEntity>(
      `/internal/v1/catalog/${entity}/${encodeURIComponent(id)}`,
    );
    return result.snapshot;
  } catch (error) {
    if (error instanceof ServiceRequestError) {
      if (error.status === 404) {
        throw new HttpError(
          422,
          `STUDIO_${entity.toUpperCase()}_NOT_PUBLIC`,
          `Referenced Studio ${entity} entity is not publicly available`,
        );
      }
      throw new HttpError(502, 'STUDIO_UNAVAILABLE', 'Studio catalog is unavailable');
    }
    throw error;
  }
}

export interface PublicPublicationSnapshot {
  id?: string;
  slug?: string;
  profileId?: string;
  designerName?: string;
  title?: string;
}

export interface PublicDesignerSnapshot {
  id?: string;
  slug?: string;
  displayName?: string;
}

/** Confirms the referenced publication is publicly visible in Studio before curation. */
export async function requirePublicPublication(id: string): Promise<PublicPublicationSnapshot> {
  const snapshot = await fetchCatalogSnapshot('publications', id);
  return snapshot as PublicPublicationSnapshot;
}

/** Confirms the referenced designer profile is publicly visible in Studio before curation. */
export async function requirePublicDesigner(id: string): Promise<PublicDesignerSnapshot> {
  const snapshot = await fetchCatalogSnapshot('designers', id);
  return snapshot as PublicDesignerSnapshot;
}
