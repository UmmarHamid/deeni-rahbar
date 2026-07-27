import { describe, expect, it } from 'vitest';

import { QasrEligibilityInput } from '../schemas/qasr.schema';
import { estimateQasrEligibility } from './qasr.engine';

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

  describe('Salafi School', () => {
    const baseSalafi: Omit<QasrEligibilityInput, 'intendedStayDays' | 'oneWayDistanceKm'> = {
      startingLocation: 'London',
      destination: 'Manchester',
      madhhab: 'salafi',
    };

    it('marks eligible for >= 80km and <= 4 days stay (standard)', () => {
      const result = estimateQasrEligibility({
        ...baseSalafi,
        oneWayDistanceKm: 80,
        intendedStayDays: 4,
      });

      expect(result.isLikelyTravelerCase).toBe(true);
      expect(result.reasons).toContain(
        'Journey distance meets the Specific Distance View threshold of 4 Burud (~80–85 km or 48 miles) based on Bulugh al-Maram (practice of Ibn Umar and Ibn Abbas).'
      );
      expect(result.reasons).toContain(
        'Intended stay of 4 days is within the standard 4-day fixed-stay threshold (based on the Farewell Hajj).'
      );
    });

    it('marks eligible for >= 80km and between 5 and 19 days stay (evidential variance)', () => {
      const result = estimateQasrEligibility({
        ...baseSalafi,
        oneWayDistanceKm: 80,
        intendedStayDays: 19,
      });

      expect(result.isLikelyTravelerCase).toBe(true);
      expect(result.reasons).toContain(
        "Intended stay of 19 days is within the 19-day evidential variance (based on Ibn Abbas's narration in Bulugh al-Maram during the Conquest of Makkah) if there is no intention of permanent residency."
      );
    });

    it('marks eligible for < 80km under Customary View (Urf) but notes it in reviewNotes', () => {
      const result = estimateQasrEligibility({
        ...baseSalafi,
        oneWayDistanceKm: 50,
        intendedStayDays: 3,
      });

      expect(result.isLikelyTravelerCase).toBe(true);
      expect(result.reviewNotes).toContain(
        "Journey distance is below the Specific Distance View threshold (~80 km / 48 miles). However, under the Customary View (Urf), any journey culturally recognized as Safar qualifies for Qasr once you leave the city's residential borders."
      );
    });

    it('marks ineligible if stay is 20 days or more', () => {
      const result = estimateQasrEligibility({
        ...baseSalafi,
        oneWayDistanceKm: 80,
        intendedStayDays: 20,
      });

      expect(result.isLikelyTravelerCase).toBe(false);
      expect(result.reviewNotes).toContain(
        'Intended stay of 20 days exceeds the 19-day traveler threshold. You must pray full prayers (Tamam) upon arrival unless your return date is unpredictable (indefinite stay) and you are in a constant state of transition.'
      );
    });

    it('includes Shaikh Zahoor Malik rules, congregation rules, and combination concession in reviewNotes', () => {
      const result = estimateQasrEligibility({
        ...baseSalafi,
        oneWayDistanceKm: 85,
        intendedStayDays: 2,
      });

      expect(result.reviewNotes).toContain(
        "Qasr applies only to the 4-Rak'ah prayers (Dhuhr, Asr, Isha), which are shortened to 2. Maghrib (3 Rak'ahs) and Fajr (2 Rak'ahs) never change (Shaikh Zahoor Ahmad Malik)."
      );
      expect(result.reviewNotes).toContain(
        "Congregation rules: If praying behind a local resident (Muqeem) Imam, you must pray the full 4 Rak'ahs. If leading resident prayers, pray 2 Rak'ahs, perform Salam, and let residents finish their remaining 2 Rak'ahs independently."
      );
      expect(result.reviewNotes).toContain(
        'Concession & Combination: Qasr is a charity (Sadaqah) from Allah that must be accepted. Combining prayers (Dhuhr with Asr, Maghrib with Isha) is permitted to eliminate hardship on travel days.'
      );
    });
  });
});
