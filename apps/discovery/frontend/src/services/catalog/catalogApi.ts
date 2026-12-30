import { apiClient } from '../api';
import type {
  CatalogCollectionCreationDto,
  CatalogCollectionDetailDto,
  CatalogCollectionSummaryDto,
  CatalogDesignerDetailDto,
  CatalogDesignerSummaryDto,
  CatalogDesignSnapshotDto,
  CatalogLeaderboardItemDto,
  CatalogPageDto,
  CatalogPassportSnapshotDto,
  CatalogPublicationDetailDto,
  CatalogSearchItemDto,
  CatalogVerifyDto,
} from './catalogDtos';

const ALL_ITEMS = { pageSize: 100 };

export function listCatalogDesigners(
  params: { country?: string; q?: string } = {},
): Promise<CatalogPageDto<CatalogDesignerSummaryDto>> {
  return apiClient.get<CatalogPageDto<CatalogDesignerSummaryDto>>(
    '/designers',
    {
      query: { ...ALL_ITEMS, ...params },
    },
  );
}

export function getCatalogDesigner(
  slug: string,
): Promise<CatalogDesignerDetailDto> {
  return apiClient.get<CatalogDesignerDetailDto>(
    `/designers/${encodeURIComponent(slug)}`,
  );
}

export function listCatalogCollections(): Promise<
  CatalogPageDto<CatalogCollectionSummaryDto>
> {
  return apiClient.get<CatalogPageDto<CatalogCollectionSummaryDto>>(
    '/collections',
    { query: ALL_ITEMS },
  );
}

export function getCatalogCollection(
  slug: string,
): Promise<CatalogCollectionDetailDto> {
  return apiClient.get<CatalogCollectionDetailDto>(
    `/collections/${encodeURIComponent(slug)}`,
  );
}

export function getCatalogCollectionCreation(
  collectionSlug: string,
  creationSlug: string,
): Promise<CatalogCollectionCreationDto> {
  return apiClient.get<CatalogCollectionCreationDto>(
    `/collections/${encodeURIComponent(collectionSlug)}/creations/${encodeURIComponent(creationSlug)}`,
  );
}

export function getCatalogDesign(
  idOrSlug: string,
): Promise<CatalogDesignSnapshotDto> {
  return apiClient.get<CatalogDesignSnapshotDto>(
    `/designs/${encodeURIComponent(idOrSlug)}`,
  );
}

export function getCatalogPublication(
  slug: string,
): Promise<CatalogPublicationDetailDto> {
  return apiClient.get<CatalogPublicationDetailDto>(
    `/publications/${encodeURIComponent(slug)}`,
  );
}

export function getCatalogPassport(
  code: string,
): Promise<CatalogPassportSnapshotDto> {
  return apiClient.get<CatalogPassportSnapshotDto>(
    `/passports/${encodeURIComponent(code)}`,
  );
}

export function verifyCatalogPassport(code: string): Promise<CatalogVerifyDto> {
  return apiClient.get<CatalogVerifyDto>('/verify', { query: { code } });
}

export function getCatalogLeaderboard(): Promise<
  CatalogPageDto<CatalogLeaderboardItemDto>
> {
  return apiClient.get<CatalogPageDto<CatalogLeaderboardItemDto>>(
    '/leaderboard',
    { query: ALL_ITEMS },
  );
}

export function searchCatalog(
  params: { q?: string; type?: string } = {},
): Promise<CatalogPageDto<CatalogSearchItemDto>> {
  const query: Record<string, string | number> = { ...ALL_ITEMS };
  if (params.q && params.q.trim().length > 0) query.q = params.q.trim();
  if (params.type) query.type = params.type;
  return apiClient.get<CatalogPageDto<CatalogSearchItemDto>>('/search', {
    query,
  });
}
