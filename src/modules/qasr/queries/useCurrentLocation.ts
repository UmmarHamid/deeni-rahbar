import { useQuery } from '@tanstack/react-query';
import * as Location from 'expo-location';
import { qasrQueryKeys } from './index';
import { LocationResult } from './useLocationSearch';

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

  // Try Geoapify Reverse Geocoding first for better accuracy and parity with manual search
  try {
    const response = await fetch(
      `https://api.geoapify.com/v1/geocode/reverse?lat=${lat}&lon=${lon}&apiKey=${process.env.EXPO_PUBLIC_GEOAPIFY_API_KEY}`
    );

    if (response.ok) {
      const data = await response.json();
      if (data.features && data.features.length > 0) {
        const props = data.features[0].properties || {};
        const name =
          props.city ||
          props.town ||
          props.village ||
          props.suburb ||
          props.name ||
          'Current Location';
        const region = props.state || '';

        const parts = [
          props.county_district,
          props.county,
          props.state_district,
          props.state,
          props.postcode,
        ].filter(Boolean);
        const uniqueParts = [...new Set(parts)];

        const latStr = lat ? lat.toFixed(4) : '';
        const lonStr = lon ? lon.toFixed(4) : '';
        const hasTownName = !!(
          props.city ||
          props.town ||
          props.village ||
          props.suburb ||
          props.name
        );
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
    }
  } catch {
    // Geoapify failed, silently fallback to native reverse geocoding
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
    staleTime: 1000 * 60 * 5, // Cache for 5 minutes
  });
};
