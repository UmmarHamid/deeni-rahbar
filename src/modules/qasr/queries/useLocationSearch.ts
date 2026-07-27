import { useQuery } from '@tanstack/react-query';
import { qasrQueryKeys } from './index';

export interface LocationResult {
  id: string;
  name: string;
  displayName: string;
  subtitle: string;
  region: string;
  lat: number;
  lon: number;
}

const searchLocations = async (query: string): Promise<LocationResult[]> => {
  if (!query || query.trim().length < 2) return [];

  // Using Geoapify Autocomplete API
  const response = await fetch(
    `https://api.geoapify.com/v1/geocode/autocomplete?text=${encodeURIComponent(
      query
    )}&apiKey=${process.env.EXPO_PUBLIC_GEOAPIFY_API_KEY}&limit=5&filter=countrycode:in`
  );

  if (!response.ok) {
    throw new Error('Network response was not ok');
  }

  const data = await response.json();

  return (data.features || []).map((feature: any) => {
    const props = feature.properties || {};

    const name =
      props.city ||
      props.town ||
      props.village ||
      props.suburb ||
      props.name ||
      props.address_line1 ||
      'Unknown Location';

    const region = props.state || '';

    const parts = [
      props.county_district,
      props.county,
      props.state_district,
      props.state,
      props.postcode,
      // props.country
    ].filter(Boolean);
    const uniqueParts = [...new Set(parts)];

    const latStr = props.lat ? props.lat.toFixed(4) : '';
    const lonStr = props.lon ? props.lon.toFixed(4) : '';
    const hasTownName = !!(props.city || props.town || props.village || props.suburb || props.name);
    const coordsStr = !hasTownName && latStr && lonStr ? `${latStr}, ${lonStr}` : '';

    const subtitle = [uniqueParts.join(', '), coordsStr].filter(Boolean).join(' • ');

    const displayName = props.formatted || `${name}${region ? `, ${region}` : ''}`;

    return {
      id: props.place_id || Math.random().toString(),
      name: name,
      displayName: displayName,
      subtitle: subtitle,
      region: region,
      lat: props.lat,
      lon: props.lon,
    };
  });
};

export const useLocationSearch = (query: string) => {
  return useQuery({
    queryKey: qasrQueryKeys.search(query),
    queryFn: () => searchLocations(query),
    enabled: query.trim().length >= 2,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};
