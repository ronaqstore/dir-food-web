import { apiClient } from '@/lib/api/client';
import type {
  PaginatedAreasResponse,
  PaginatedCitiesResponse,
  PublicCity,
  PublicArea,
  PublicCuisine,
  PublicRestaurantsResponse,
  QueryPublicAreasParams,
  QueryPublicLookupParams,
  QueryPublicRestaurantsParams
} from './types';

function buildLookupQuery(params: QueryPublicLookupParams): URLSearchParams {
  const searchParams = new URLSearchParams();
  searchParams.set('page', String(params.page ?? 1));
  searchParams.set('limit', String(params.limit ?? 20));
  if (params.q && params.q.trim().length > 0) {
    searchParams.set('q', params.q.trim());
  }
  return searchParams;
}

export const directoryService = {
  async getCities(): Promise<PublicCity[]> {
    return apiClient<PublicCity[]>('/public/cities');
  },

  async getCitiesPage(
    params: QueryPublicLookupParams = {}
  ): Promise<PaginatedCitiesResponse> {
    const searchParams = buildLookupQuery(params);
    return apiClient<PaginatedCitiesResponse>(
      `/public/cities?${searchParams.toString()}`
    );
  },

  async getAreas(cityId?: string): Promise<PublicArea[]> {
    return apiClient<PublicArea[]>(
      `/public/areas${cityId ? `?cityId=${encodeURIComponent(cityId)}` : ''}`
    );
  },

  async getAreasPage(
    params: QueryPublicAreasParams = {}
  ): Promise<PaginatedAreasResponse> {
    const searchParams = buildLookupQuery(params);
    if (params.cityId) {
      searchParams.set('cityId', params.cityId);
    }
    return apiClient<PaginatedAreasResponse>(
      `/public/areas?${searchParams.toString()}`
    );
  },

  async getCuisines(): Promise<PublicCuisine[]> {
    return apiClient<PublicCuisine[]>('/public/cuisines');
  },

  async getRestaurants(
    params: QueryPublicRestaurantsParams = {}
  ): Promise<PublicRestaurantsResponse> {
    const searchParams = new URLSearchParams();

    if (params.cityId) searchParams.set('cityId', params.cityId);
    if (params.areaId) searchParams.set('areaId', params.areaId);
    if (params.cuisine) searchParams.set('cuisine', params.cuisine);
    if (params.q && params.q.trim().length >= 1) searchParams.set('q', params.q.trim());
    if (params.openNow !== undefined) searchParams.set('openNow', String(params.openNow));
    if (params.hasDeals !== undefined) searchParams.set('hasDeals', String(params.hasDeals));
    if (params.sortBy) searchParams.set('sortBy', params.sortBy);
    if (params.page) searchParams.set('page', String(params.page));
    if (params.limit) searchParams.set('limit', String(params.limit));

    const queryString = searchParams.toString();
    const endpoint = `/public/restaurants${queryString ? `?${queryString}` : ''}`;
    return apiClient<PublicRestaurantsResponse>(endpoint);
  }
};
