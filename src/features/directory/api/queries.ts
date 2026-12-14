import { queryOptions, useQuery } from '@tanstack/react-query';
import { directoryService } from './directory.service';
import type { QueryPublicRestaurantsParams } from './types';

export const directoryKeys = {
  all: ['directory'] as const,
  cuisines: () => [...directoryKeys.all, 'cuisines'] as const,
  restaurants: (params: QueryPublicRestaurantsParams) =>
    [...directoryKeys.all, 'restaurants', params] as const
};

export const cuisinesQueryOptions = () =>
  queryOptions({
    queryKey: directoryKeys.cuisines(),
    queryFn: () => directoryService.getCuisines(),
    staleTime: 5 * 60 * 1000
  });

export const restaurantsQueryOptions = (params: QueryPublicRestaurantsParams = {}) =>
  queryOptions({
    queryKey: directoryKeys.restaurants(params),
    queryFn: () => directoryService.getRestaurants(params),
    staleTime: 60 * 1000,
    refetchOnWindowFocus: false
  });

export function usePublicCuisinesQuery() {
  return useQuery(cuisinesQueryOptions());
}

export function usePublicRestaurantsQuery(params: QueryPublicRestaurantsParams = {}) {
  return useQuery(restaurantsQueryOptions(params));
}
