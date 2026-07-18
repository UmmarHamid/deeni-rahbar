import { useQuery } from '@tanstack/react-query';
import { qasrQueryKeys } from './index';

export interface LocationResult {
  id: string;
  name: string;
  displayName: string;
  region: string;
  lat: number;
  lon: number;
}

const searchLocations = async (query: string): Promise<LocationResult[]> => {
  if (!query || query.trim().length < 2) return [];

  // Using Nominatim API for open source geocoding
  const response = await fetch(
    `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(
      query
    )}&format=json&addressdetails=1&limit=5`,
    {
      headers: {
        'User-Agent': 'DeeniRahbarApp/1.0 (contact@deenirahbar.com)',
      },
    }
  );

  if (!response.ok) {
    throw new Error('Network response was not ok');
  }

  const data = await response.json();

  return data.map((item: any) => {
    // Attempt to extract a sensible name and region from address components
    const address = item.address || {};
    const name =
      address.city ||
      address.town ||
      address.village ||
      address.suburb ||
      address.county ||
      item.name;
    const region = address.state || address.country || '';

    return {
      id: item.place_id.toString(),
      name: name,
      displayName: item.display_name,
      region: region,
      lat: parseFloat(item.lat),
      lon: parseFloat(item.lon),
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
