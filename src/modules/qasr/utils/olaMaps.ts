export interface OlaLocation {
  lat: number;
  lng: number;
}

export interface OlaPrediction {
  place_id?: string;
  description?: string;
  structured_formatting?: {
    main_text?: string;
    secondary_text?: string;
  };
  geometry?: {
    location?: OlaLocation;
  };
}

export interface OlaAddressComponent {
  long_name?: string;
  short_name?: string;
  types?: string[];
}

export interface OlaReverseGeocodeItem {
  place_id?: string;
  name?: string;
  formatted_address?: string;
  address_components?: OlaAddressComponent[];
  geometry?: {
    location?: OlaLocation;
  };
}

export interface MappedLocationResult {
  id: string;
  name: string;
  displayName: string;
  subtitle: string;
  region: string;
  lat: number;
  lon: number;
}

export const MIN_SEARCH_QUERY_LENGTH = 3;

// Srinagar center coordinates used to bias autocomplete results toward J&K
export const JK_BIAS_COORDS = '34.0837,74.7973';

export const getOlaMapsApiKey = (): string | undefined => {
  const key = process.env.EXPO_PUBLIC_OLA_MAPS_API_KEY?.trim();
  return key ? key : undefined;
};

export const normalizeSearchQuery = (query: string): string => query.trim().toLowerCase();

export const buildOlaAutocompleteUrl = (query: string, apiKey: string): string =>
  `https://api.olamaps.io/places/v1/autocomplete?input=${encodeURIComponent(
    query
  )}&location=${JK_BIAS_COORDS}&api_key=${encodeURIComponent(apiKey)}`;

export const buildOlaReverseGeocodeUrl = (lat: number, lon: number, apiKey: string): string =>
  `https://api.olamaps.io/places/v1/reverse-geocode?latlng=${lat},${lon}&api_key=${encodeURIComponent(
    apiKey
  )}`;

const extractRegionFromSecondaryText = (secondaryText: string): string => {
  const parts = secondaryText
    .split(',')
    .map(part => part.trim())
    .filter(Boolean);

  if (parts.length >= 2 && parts[parts.length - 1].toLowerCase() === 'india') {
    return parts[parts.length - 2];
  }

  return parts[parts.length - 1] || '';
};

export const mapOlaPredictions = (predictions: OlaPrediction[] = []): MappedLocationResult[] => {
  return predictions
    .filter(item => {
      const loc = item.geometry?.location;
      return typeof loc?.lat === 'number' && typeof loc?.lng === 'number';
    })
    .map(item => {
      const { lat, lng } = item.geometry!.location!;
      const mainText =
        item.structured_formatting?.main_text?.trim() ||
        item.description?.trim() ||
        'Unknown Location';
      const secondaryText = item.structured_formatting?.secondary_text?.trim() || '';
      const displayName = item.description?.trim() || mainText;
      const region = extractRegionFromSecondaryText(secondaryText);

      return {
        id: item.place_id || `${lat.toFixed(5)},${lng.toFixed(5)}`,
        name: mainText,
        displayName,
        subtitle: secondaryText,
        region,
        lat,
        lon: lng,
      };
    });
};

const getAddressComponentByPriority = (
  components: OlaAddressComponent[] | undefined,
  typesInOrder: string[]
): string => {
  if (!components) return '';
  for (const type of typesInOrder) {
    const match = components.find(comp => comp.types?.includes(type));
    if (match?.long_name?.trim()) {
      return match.long_name.trim();
    }
  }
  return '';
};

export const mapOlaReverseGeocodeResult = (
  results: OlaReverseGeocodeItem[] | undefined,
  lat: number,
  lon: number
): MappedLocationResult | null => {
  if (!results || results.length === 0) return null;

  const first = results[0];
  const components = first.address_components;

  // Pick the most specific town/locality name first rather than matching district-level labels
  const specificPlace = getAddressComponentByPriority(components, [
    'sublocality_level_2',
    'sublocality_level_1',
    'sublocality',
    'neighborhood',
    'town',
    'village',
    'locality',
  ]);
  const tehsilOrArea = getAddressComponentByPriority(components, ['administrative_area_level_3']);
  const district = getAddressComponentByPriority(components, ['administrative_area_level_2']);
  const state = getAddressComponentByPriority(components, ['administrative_area_level_1']);
  const postalCode = getAddressComponentByPriority(components, ['postal_code']);
  const cityOrLocality = getAddressComponentByPriority(components, ['locality']);

  const name =
    specificPlace ||
    first.name?.trim() ||
    tehsilOrArea ||
    district ||
    state ||
    'Current Location';
  const region = state;

  const subtitleParts = [
    ...new Set(
      [cityOrLocality, tehsilOrArea, district, state, postalCode].filter(
        part => part && part.toLowerCase() !== name.toLowerCase()
      )
    ),
  ];
  const subtitle = subtitleParts.join(', ') || first.formatted_address?.trim() || '';

  return {
    id: 'current_location',
    name,
    displayName: `${name}${region ? `, ${region}` : ''}`,
    subtitle,
    region,
    lat,
    lon,
  };
};

export const getOlaHttpErrorMessage = (status: number): string => {
  if (status === 401 || status === 403) {
    return 'Invalid or unauthorized Ola Maps API key. Check EXPO_PUBLIC_OLA_MAPS_API_KEY.';
  }
  if (status === 429) {
    return 'Location search rate limit reached. Please try again shortly.';
  }
  return `Failed to fetch locations (HTTP ${status}).`;
};

export const shouldRetryLocationQuery = (failureCount: number, error: unknown): boolean => {
  if (error instanceof Error) {
    if (
      /not configured|unauthorized|rate limit|denied|permission/i.test(error.message) ||
      error.name === 'AbortError'
    ) {
      return false;
    }
  }
  return failureCount < 1;
};
