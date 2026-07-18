import { describe, expect, it } from 'vitest';

import { estimateQasrEligibility } from './qasr.engine';
import { QasrEligibilityInput } from '../schemas/qasr.schema';

describe('estimateQasrEligibility', () => {
  describe('Hanafi School', () => {
    const baseHanafi: Omit<QasrEligibilityInput, 'intendedStayDays' | 'oneWayDistanceKm'> = {
      startingLocation: 'London',
      destination: 'Manchester',
      madhhab: 'hanafi',
    };

    it('marks eligible for 77km distance and 14 days stay', () => {
      const result = estimateQasrEligibility({
        ...baseHanafi,
        oneWayDistanceKm: 77,
        intendedStayDays: 14,
      });

      expect(result.isLikelyTravelerCase).toBe(true);
      expect(result.reasons).toContain(
        "Journey distance meets the Hanafi school's 77 km threshold."
      );
      expect(result.reasons).toContain('Intended stay is less than the 15-day threshold.');
    });

    it('marks ineligible if stay is 15 days or more', () => {
      const result = estimateQasrEligibility({
        ...baseHanafi,
        oneWayDistanceKm: 77,
        intendedStayDays: 15,
      });

      expect(result.isLikelyTravelerCase).toBe(false);
      expect(result.reviewNotes).toContain(
        'Intended stay makes the person a resident according to the Hanafi school.'
      );
    });

    it('marks ineligible if distance is less than 77km', () => {
      const result = estimateQasrEligibility({
        ...baseHanafi,
        oneWayDistanceKm: 76,
        intendedStayDays: 5,
      });

      expect(result.isLikelyTravelerCase).toBe(false);
      expect(result.reviewNotes).toContain(
        "Journey distance is below the Hanafi school's travel threshold."
      );
    });
  });

  describe('Shafii / Maliki / Hanbali Schools', () => {
    const baseMajority: Omit<QasrEligibilityInput, 'intendedStayDays' | 'oneWayDistanceKm'> = {
      startingLocation: 'London',
      destination: 'Manchester',
      madhhab: 'shafii', // Using Shafii to test the majority rule
    };

    it('marks eligible for 81km distance and 3 days stay', () => {
      const result = estimateQasrEligibility({
        ...baseMajority,
        oneWayDistanceKm: 81,
        intendedStayDays: 3,
      });

      expect(result.isLikelyTravelerCase).toBe(true);
      expect(result.reasons).toContain(
        "Journey distance meets the Shafii school's 81 km threshold."
      );
      expect(result.reasons).toContain('Intended stay is less than the 4-day threshold.');
    });

    it('marks ineligible if stay is 4 days or more', () => {
      const result = estimateQasrEligibility({
        ...baseMajority,
        oneWayDistanceKm: 81,
        intendedStayDays: 4,
      });

      expect(result.isLikelyTravelerCase).toBe(false);
      expect(result.reviewNotes).toContain(
        'Intended stay makes the person a resident according to the Shafii school.'
      );
    });

    it('marks ineligible if distance is less than 81km', () => {
      const result = estimateQasrEligibility({
        ...baseMajority,
        oneWayDistanceKm: 80,
        intendedStayDays: 3,
      });

      expect(result.isLikelyTravelerCase).toBe(false);
      expect(result.reviewNotes).toContain(
        "Journey distance is below the Shafii school's travel threshold."
      );
    });

    it('applies the same rules for Maliki and Hanbali', () => {
      const malikiResult = estimateQasrEligibility({
        ...baseMajority,
        madhhab: 'maliki',
        oneWayDistanceKm: 80,
        intendedStayDays: 3,
      });
      expect(malikiResult.isLikelyTravelerCase).toBe(true);
      expect(malikiResult.reasons).toContain(
        "Journey distance meets the Maliki school's 80 km threshold."
      );

      const hanbaliResult = estimateQasrEligibility({
        ...baseMajority,
        madhhab: 'hanbali',
        oneWayDistanceKm: 80,
        intendedStayDays: 4, // 4 days makes resident
      });
      expect(hanbaliResult.isLikelyTravelerCase).toBe(false);
      expect(hanbaliResult.reviewNotes).toContain(
        'Intended stay makes the person a resident according to the Hanbali school.'
      );
    });
  });
});
