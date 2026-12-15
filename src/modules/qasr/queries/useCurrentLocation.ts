import { useQuery } from '@tanstack/react-query';
import * as Location from 'expo-location';
import { qasrQueryKeys } from './index';
import { LocationResult } from './useLocationSearch';
import {
  buildOlaReverseGeocodeUrl,
  getOlaMapsApiKey,
  mapOlaReverseGeocodeResult,
  shouldRetryLocationQuery,
} from '../utils/olaMaps';

const fetchCurrentLocation = async (): Promise<LocationResult | null> => {
  const { status } = await Location.requestForegroundPermissionsAsync();
  if (status !== 'granted') {
    throw new Error('Permission to access location was denied');
  }

  // Use High accuracy to prevent incorrect city matching
  const location = await Location.getCurrentPositionAsync({
    accuracy: Location.Accuracy.High,
  });

  const lat = location.coords.latitude;
  const lon = location.coords.longitude;

  // Try Ola Maps Reverse Geocoding first for parity with manual search
  const apiKey = getOlaMapsApiKey();
  if (apiKey) {
    try {
      const response = await fetch(buildOlaReverseGeocodeUrl(lat, lon, apiKey));

      if (response.ok) {
        const data = await response.json();
        const mapped = mapOlaReverseGeocodeResult(
          data.geocoding_results || data.results,
          lat,
          lon
        );
        if (mapped) {
          return mapped;
        }
      }
    } catch {
      // Ola Maps failed, silently fallback to native reverse geocoding
    }
  }

  // Fallback to Expo's native reverse geocoding
  try {
    const geocode = await Location.reverseGeocodeAsync({
      latitude: lat,
      longitude: lon,
    });

    if (geocode && geocode.length > 0) {
      const place = geocode[0];
      const name =
        place.city ||
        place.name ||
        place.district ||
        place.subregion ||
        place.region ||
        'Current Location';
      const region = place.region || '';

      const parts = [place.subregion || place.district, place.region, place.postalCode].filter(
        Boolean
      );
      const uniqueParts = [...new Set(parts)];

      const latStr = lat ? lat.toFixed(4) : '';
      const lonStr = lon ? lon.toFixed(4) : '';
      const hasTownName = !!(place.city || place.name || place.district || place.subregion);
      const coordsStr = !hasTownName && latStr && lonStr ? `${latStr}, ${lonStr}` : '';

      const subtitle = [uniqueParts.join(', '), coordsStr].filter(Boolean).join(' • ');

      return {
        id: 'current_location',
        name,
        displayName: `${name}${region ? `, ${region}` : ''}`,
        subtitle,
        region,
        lat,
        lon,
      };
    }
  } catch {
    // Native reverse geocoding often fails on Android emulators
  }

  return {
    id: 'current_location',
    name: 'Current Location',
    displayName: 'Current Location',
    subtitle: '',
    region: '',
    lat,
    lon,
  };
};

export const useCurrentLocation = (enabled: boolean = false) => {
  return useQuery({
    queryKey: [...qasrQueryKeys.all, 'currentLocation'],
    queryFn: fetchCurrentLocation,
    enabled,
    staleTime: 1000 * 60 * 15, // Cache for 15 minutes
    gcTime: 1000 * 60 * 30,
    retry: shouldRetryLocationQuery,
  });
};
