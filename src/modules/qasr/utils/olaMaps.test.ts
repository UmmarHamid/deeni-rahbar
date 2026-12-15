import { describe, expect, it } from 'vitest';
import {
  buildOlaAutocompleteUrl,
  buildOlaReverseGeocodeUrl,
  getOlaHttpErrorMessage,
  JK_BIAS_COORDS,
  mapOlaPredictions,
  mapOlaReverseGeocodeResult,
  normalizeSearchQuery,
  shouldRetryLocationQuery,
} from './olaMaps';

describe('olaMaps utils', () => {
  it('normalizes search queries by trimming and lowercasing', () => {
    expect(normalizeSearchQuery('  Srinagar  ')).toBe('srinagar');
  });

  it('builds autocomplete URL with J&K location bias', () => {
    const url = buildOlaAutocompleteUrl('Anantnag', 'test-key');
    expect(url).toContain('https://api.olamaps.io/places/v1/autocomplete');
    expect(url).toContain('input=Anantnag');
    expect(url).toContain(`location=${JK_BIAS_COORDS}`);
    expect(url).toContain('api_key=test-key');
  });

  it('builds reverse geocode URL with coordinates', () => {
    const url = buildOlaReverseGeocodeUrl(34.0837, 74.7973, 'test-key');
    expect(url).toContain('https://api.olamaps.io/places/v1/reverse-geocode');
    expect(url).toContain('latlng=34.0837,74.7973');
    expect(url).toContain('api_key=test-key');
  });

  it('maps Ola autocomplete predictions and skips entries without coordinates', () => {
    const results = mapOlaPredictions([
      {
        place_id: 'ola:1',
        description: 'Anantnag, Jammu and Kashmir, India',
        structured_formatting: {
          main_text: 'Anantnag',
          secondary_text: 'Jammu and Kashmir, India',
        },
        geometry: {
          location: { lat: 33.7311, lng: 75.1487 },
        },
      },
      {
        place_id: 'ola:missing-coords',
        description: 'Incomplete Place',
      },
    ]);

    expect(results).toEqual([
      {
        id: 'ola:1',
        name: 'Anantnag',
        displayName: 'Anantnag, Jammu and Kashmir, India',
        subtitle: 'Jammu and Kashmir, India',
        region: 'Jammu and Kashmir',
        lat: 33.7311,
        lon: 75.1487,
      },
    ]);
  });

  it('maps Ola reverse geocode response into LocationResult', () => {
    const result = mapOlaReverseGeocodeResult(
      [
        {
          name: 'Lal Chowk',
          formatted_address: 'Lal Chowk, Srinagar, Jammu and Kashmir 190001, India',
          address_components: [
            { long_name: 'Srinagar', types: ['locality'] },
            { long_name: 'Srinagar', types: ['administrative_area_level_2'] },
            { long_name: 'Jammu and Kashmir', types: ['administrative_area_level_1'] },
            { long_name: '190001', types: ['postal_code'] },
          ],
        },
      ],
      34.0722,
      74.8056
    );

    expect(result).toEqual({
      id: 'current_location',
      name: 'Srinagar',
      displayName: 'Srinagar, Jammu and Kashmir',
      subtitle: 'Jammu and Kashmir, 190001',
      region: 'Jammu and Kashmir',
      lat: 34.0722,
      lon: 74.8056,
    });
  });

  it('prefers sublocality/town over district even when components appear in reverse order', () => {
    const result = mapOlaReverseGeocodeResult(
      [
        {
          name: 'Khrew',
          formatted_address: 'Khrew, Pulwama, Jammu and Kashmir 191103, India',
          address_components: [
            { long_name: 'Pulwama', types: ['administrative_area_level_2'] },
            { long_name: 'Pampore', types: ['administrative_area_level_3'] },
            { long_name: 'Khrew', types: ['sublocality_level_1'] },
            { long_name: 'Jammu and Kashmir', types: ['administrative_area_level_1'] },
            { long_name: '191103', types: ['postal_code'] },
          ],
        },
      ],
      34.0174,
      74.9963
    );

    expect(result).toEqual({
      id: 'current_location',
      name: 'Khrew',
      displayName: 'Khrew, Jammu and Kashmir',
      subtitle: 'Pampore, Pulwama, Jammu and Kashmir, 191103',
      region: 'Jammu and Kashmir',
      lat: 34.0174,
      lon: 74.9963,
    });
  });

  it('returns clear HTTP error messages', () => {
    expect(getOlaHttpErrorMessage(401)).toMatch(/unauthorized/i);
    expect(getOlaHttpErrorMessage(403)).toMatch(/unauthorized/i);
    expect(getOlaHttpErrorMessage(429)).toMatch(/rate limit/i);
    expect(getOlaHttpErrorMessage(500)).toContain('500');
  });

  it('disables retries for config, auth, rate limit, permission, and abort errors', () => {
    expect(shouldRetryLocationQuery(0, new Error('Invalid or unauthorized Ola Maps API key'))).toBe(
      false
    );
    expect(shouldRetryLocationQuery(0, new Error('Location search rate limit reached'))).toBe(
      false
    );
    expect(shouldRetryLocationQuery(0, new Error('Permission to access location was denied'))).toBe(
      false
    );
    const abortError = new Error('Aborted');
    abortError.name = 'AbortError';
    expect(shouldRetryLocationQuery(0, abortError)).toBe(false);
    expect(shouldRetryLocationQuery(0, new Error('Temporary network glitch'))).toBe(true);
    expect(shouldRetryLocationQuery(1, new Error('Temporary network glitch'))).toBe(false);
  });
});
