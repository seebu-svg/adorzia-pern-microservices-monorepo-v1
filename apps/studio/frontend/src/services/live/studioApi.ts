import { apiClient } from '../api';
import { idempotencyKey } from './session';
import type {
  CreateCreditPayload,
  CreatePublicationPayload,
  DesignPayload,
  OwnerCollectionDto,
  OwnerCreditDto,
  OwnerDesignDto,
  OwnerDesignPassportDto,
  OwnerDesignerPassportDto,
  OwnerProfileDto,
  OwnerPublicationDto,
  PageDto,
  UpdateProfilePayload,
} from './studioDtos';

const idempotent = () => ({ headers: { 'Idempotency-Key': idempotencyKey() } });
const ALL_ITEMS = { pageSize: 100 };

// --- Profile ---------------------------------------------------------------

export function getOwnerProfile(): Promise<OwnerProfileDto> {
  return apiClient.get<OwnerProfileDto>('/profile');
}

export function updateOwnerProfile(
  payload: UpdateProfilePayload,
): Promise<OwnerProfileDto> {
  return apiClient.patch<OwnerProfileDto>('/profile', payload);
}

export function publishOwnerProfile(): Promise<{ published: boolean }> {
  return apiClient.post<{ published: boolean }>(
    '/profile/publish',
    undefined,
    idempotent(),
  );
}

export function unpublishOwnerProfile(): Promise<{ published: boolean }> {
  return apiClient.post<{ published: boolean }>(
    '/profile/unpublish',
    undefined,
    idempotent(),
  );
}

// --- Portfolio -------------------------------------------------------------

export function listDesigns(): Promise<PageDto<OwnerDesignDto>> {
  return apiClient.get<PageDto<OwnerDesignDto>>('/portfolio/designs', {
    query: ALL_ITEMS,
  });
}

export function createDesign(payload: DesignPayload): Promise<OwnerDesignDto> {
  return apiClient.post<OwnerDesignDto>(
    '/portfolio/designs',
    payload,
    idempotent(),
  );
}

export function updateDesign(
  id: string,
  payload: Partial<DesignPayload> & { contentVersion?: number },
): Promise<OwnerDesignDto> {
  return apiClient.patch<OwnerDesignDto>(
    `/portfolio/designs/${id}`,
    payload,
  );
}

export function deleteDesign(id: string): Promise<{ deleted: boolean }> {
  return apiClient.delete<{ deleted: boolean }>(`/portfolio/designs/${id}`);
}

export function setDesignVisibility(
  id: string,
  visibility: 'private' | 'draft' | 'public',
): Promise<OwnerDesignDto> {
  return apiClient.put<OwnerDesignDto>(`/portfolio/designs/${id}/visibility`, {
    visibility,
  });
}

export function listCollections(): Promise<PageDto<OwnerCollectionDto>> {
  return apiClient.get<PageDto<OwnerCollectionDto>>('/portfolio/collections', {
    query: ALL_ITEMS,
  });
}

// --- Publications ----------------------------------------------------------

export function listPublications(): Promise<PageDto<OwnerPublicationDto>> {
  return apiClient.get<PageDto<OwnerPublicationDto>>('/publications', {
    query: ALL_ITEMS,
  });
}

export function createPublication(
  payload: CreatePublicationPayload,
): Promise<OwnerPublicationDto> {
  return apiClient.post<OwnerPublicationDto>(
    '/publications',
    payload,
    idempotent(),
  );
}

export function submitPublication(id: string): Promise<OwnerPublicationDto> {
  return apiClient.post<OwnerPublicationDto>(
    `/publications/${id}/submit`,
    undefined,
    idempotent(),
  );
}

export function withdrawPublication(id: string): Promise<OwnerPublicationDto> {
  return apiClient.post<OwnerPublicationDto>(
    `/publications/${id}/withdraw`,
    undefined,
    idempotent(),
  );
}

export function unpublishPublication(id: string): Promise<OwnerPublicationDto> {
  return apiClient.post<OwnerPublicationDto>(
    `/publications/${id}/unpublish`,
    undefined,
    idempotent(),
  );
}

export function schedulePublication(
  id: string,
  scheduledFor: string,
): Promise<OwnerPublicationDto> {
  return apiClient.post<OwnerPublicationDto>(
    `/publications/${id}/schedule`,
    { scheduledFor },
    idempotent(),
  );
}

// --- Credits ---------------------------------------------------------------

export function listCredits(): Promise<PageDto<OwnerCreditDto>> {
  return apiClient.get<PageDto<OwnerCreditDto>>('/credits', {
    query: ALL_ITEMS,
  });
}

export function createCredit(
  payload: CreateCreditPayload,
): Promise<OwnerCreditDto> {
  return apiClient.post<OwnerCreditDto>('/credits', payload, idempotent());
}

export function submitCredit(id: string): Promise<OwnerCreditDto> {
  return apiClient.post<OwnerCreditDto>(
    `/credits/${id}/submit`,
    undefined,
    idempotent(),
  );
}

export function withdrawCredit(id: string): Promise<OwnerCreditDto> {
  return apiClient.post<OwnerCreditDto>(
    `/credits/${id}/withdraw`,
    undefined,
    idempotent(),
  );
}

export function disputeCredit(
  id: string,
  reason: string,
  note?: string,
): Promise<OwnerCreditDto> {
  return apiClient.post<OwnerCreditDto>(
    `/credits/${id}/dispute`,
    { reason, ...(note ? { note } : {}) },
    idempotent(),
  );
}

// --- Passports -------------------------------------------------------------

export function getDesignerPassport(): Promise<OwnerDesignerPassportDto> {
  return apiClient.get<OwnerDesignerPassportDto>('/passports/me');
}

export function requestDesignerPassportVerification(): Promise<OwnerDesignerPassportDto> {
  return apiClient.post<OwnerDesignerPassportDto>(
    '/passports/me/request',
    undefined,
    idempotent(),
  );
}

export function listDesignPassports(): Promise<PageDto<OwnerDesignPassportDto>> {
  return apiClient.get<PageDto<OwnerDesignPassportDto>>('/passports', {
    query: ALL_ITEMS,
  });
}

export function requestDesignPassport(
  designId: string,
): Promise<OwnerDesignPassportDto> {
  return apiClient.post<OwnerDesignPassportDto>(
    `/passports/designs/${designId}/request`,
    undefined,
    idempotent(),
  );
}
