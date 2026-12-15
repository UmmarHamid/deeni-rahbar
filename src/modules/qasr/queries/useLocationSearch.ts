import { useQuery } from '@tanstack/react-query';
import { qasrQueryKeys } from './index';
import {
  buildOlaAutocompleteUrl,
  getOlaHttpErrorMessage,
  getOlaMapsApiKey,
  mapOlaPredictions,
  MIN_SEARCH_QUERY_LENGTH,
  normalizeSearchQuery,
  shouldRetryLocationQuery,
} from '../utils/olaMaps';

export interface LocationResult {
  id: string;
  name: string;
  displayName: string;
  subtitle: string;
  region: string;
  lat: number;
  lon: number;
}

const searchLocations = async (query: string, signal?: AbortSignal): Promise<LocationResult[]> => {
  const normalized = normalizeSearchQuery(query);
  if (normalized.length < MIN_SEARCH_QUERY_LENGTH) return [];

  const apiKey = getOlaMapsApiKey();
  if (!apiKey) {
    throw new Error(
      'Location search is not configured. Add EXPO_PUBLIC_OLA_MAPS_API_KEY to .env.local (and CI/CD secrets) and restart Expo.'
    );
  }

  const response = await fetch(buildOlaAutocompleteUrl(normalized, apiKey), { signal });

  if (!response.ok) {
    throw new Error(getOlaHttpErrorMessage(response.status));
  }

  const data = await response.json();
  return mapOlaPredictions(data.predictions);
};

export const useLocationSearch = (query: string) => {
  const normalized = normalizeSearchQuery(query);

  return useQuery({
    queryKey: qasrQueryKeys.search(normalized),
    queryFn: ({ signal }) => searchLocations(normalized, signal),
    enabled: normalized.length >= MIN_SEARCH_QUERY_LENGTH,
    staleTime: 1000 * 60 * 30, // 30 minutes - places rarely change
    gcTime: 1000 * 60 * 60, // Keep cached for 1 hour
    retry: shouldRetryLocationQuery,
  });
};
