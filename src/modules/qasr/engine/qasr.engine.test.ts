import { describe, expect, it } from 'vitest';

import { estimateQasrEligibility } from './qasr.engine';

describe('estimateQasrEligibility', () => {
  it('marks a long journey with short stay as a likely traveler case', () => {
    const result = estimateQasrEligibility({
      startingLocation: 'London',
      destination: 'Manchester',
      oneWayDistanceKm: 120,
      intendedStayDays: 5,
      madhhab: 'hanafi',
    });

    expect(result.isLikelyTravelerCase).toBe(true);
    expect(result.reasons).toHaveLength(2);
  });

  it('does not mark as traveler if stay is too long', () => {
    const result = estimateQasrEligibility({
      startingLocation: 'London',
      destination: 'Manchester',
      oneWayDistanceKm: 120,
      intendedStayDays: 20,
      madhhab: 'hanafi',
    });

    expect(result.isLikelyTravelerCase).toBe(false);
    expect(result.reviewNotes).toContain(
      'Intended stay may make the person resident for this methodology.'
    );
  });
});
