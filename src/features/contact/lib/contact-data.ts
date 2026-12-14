import { cache } from 'react';
import { directoryService } from '@/features/directory/api/directory.service';

const FALLBACK_CITIES: readonly string[] = [
  'Lower Dir',
  'Timergara',
  'Balambat',
  'Chakdara',
  'Talash',
  'Maidan',
  'Khall',
  'Lal Qila',
  'Upper Dir',
  'Swat'
];

export const getContactCities = cache(async (): Promise<string[]> => {
  try {
    const response = await directoryService.getCitiesPage({ page: 1, limit: 20 });
    if (Array.isArray(response?.data) && response.data.length > 0) {
      return response.data.map((c) => c.name);
    }
    return [...FALLBACK_CITIES];
  } catch {
    return [...FALLBACK_CITIES];
  }
});
