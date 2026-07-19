import { describe, expect, it } from 'vitest';

import { estimateQasrEligibility } from './qasr.engine';

describe('qasr.engine', () => {
  describe('estimateQasrEligibility', () => {
    it('identifies a standard Hanafi traveler case', () => {
      const result = estimateQasrEligibility({
        oneWayDistanceKm: 78, // Hanafi needs 77+
        intendedStayDays: 14, // Hanafi needs < 15
        hasLeftCityBoundary: true,
        isDestinationHomeTown: false,
        madhhab: 'hanafi',
      });

      expect(result.isLikelyTravelerCase).toBe(true);
    });

    it('identifies a non-traveler Hanafi case (distance too short)', () => {
      const result = estimateQasrEligibility({
        oneWayDistanceKm: 76,
        intendedStayDays: 5,
        hasLeftCityBoundary: true,
        isDestinationHomeTown: false,
        madhhab: 'hanafi',
      });

      expect(result.isLikelyTravelerCase).toBe(false);
    });

    it('identifies a standard Shafii traveler case', () => {
      const result = estimateQasrEligibility({
        oneWayDistanceKm: 82, // Shafii needs 81+
        intendedStayDays: 3, // Shafii needs < 4
        hasLeftCityBoundary: true,
        isDestinationHomeTown: false,
        madhhab: 'shafii',
      });

      expect(result.isLikelyTravelerCase).toBe(true);
    });

    it('identifies a non-traveler Shafii case (stay too long)', () => {
      const result = estimateQasrEligibility({
        oneWayDistanceKm: 150,
        intendedStayDays: 5, // 4+ days makes Shafii a resident
        hasLeftCityBoundary: true,
        isDestinationHomeTown: false,
        madhhab: 'shafii',
      });

      expect(result.isLikelyTravelerCase).toBe(false);
    });
  });
});
