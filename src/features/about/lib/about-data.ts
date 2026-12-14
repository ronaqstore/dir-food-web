import { cache } from 'react';
import { directoryService } from '@/features/directory/api/directory.service';
import type { AboutDistrictChip, AboutPageData } from '@/types/pages';

const CURATED_FALLBACK_DISTRICTS: readonly AboutDistrictChip[] = [
  { id: 'timergara', name: 'Timergara' },
  { id: 'lower-dir', name: 'Lower Dir' },
  { id: 'balambat', name: 'Balambat' },
  { id: 'chakdara', name: 'Chakdara' },
  { id: 'talash', name: 'Talash' },
  { id: 'maidan', name: 'Maidan' },
  { id: 'khall', name: 'Khall' },
  { id: 'lal-qila', name: 'Lal Qila' }
];

export const getAboutPageData = cache(async (): Promise<AboutPageData> => {
  const [citiesResult, restaurantsResult] = await Promise.allSettled([
    directoryService.getCities(),
    directoryService.getRestaurants({ page: 1, limit: 1 })
  ]);

  const rawCities = citiesResult.status === 'fulfilled' ? citiesResult.value : [];
  const rawTotal =
    restaurantsResult.status === 'fulfilled'
      ? restaurantsResult.value?.meta?.total ?? restaurantsResult.value?.data?.length ?? null
      : null;

  const cities: AboutDistrictChip[] =
    rawCities.length > 0
      ? rawCities.slice(0, 12).map((city) => ({ id: city.id, name: city.name }))
      : [...CURATED_FALLBACK_DISTRICTS];

  return {
    stats: {
      restaurantsCount: typeof rawTotal === 'number' && rawTotal > 0 ? rawTotal : null,
      citiesCount: rawCities.length > 0 ? rawCities.length : null
    },
    cities
  };
});
