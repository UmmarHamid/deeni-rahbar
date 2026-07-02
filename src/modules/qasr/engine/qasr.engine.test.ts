import { describe, expect, it } from 'vitest';

import { estimateQasrEligibility } from './qasr.engine';

describe('estimateQasrEligibility', () => {
  it('marks a long journey with short stay after leaving the city as a likely traveler case', () => {
    const result = estimateQasrEligibility({
      oneWayDistanceKm: 120,
      intendedStayDays: 5,
      hasLeftCityBoundary: true,
      isDestinationHomeTown: false,
    });

    expect(result.isLikelyTravelerCase).toBe(true);
    expect(result.reasons).toHaveLength(3);
  });

  it('does not mark a home-town destination as a simple likely case', () => {
    const result = estimateQasrEligibility({
      oneWayDistanceKm: 120,
      intendedStayDays: 5,
      hasLeftCityBoundary: true,
      isDestinationHomeTown: true,
    });

    expect(result.isLikelyTravelerCase).toBe(false);
    expect(result.reviewNotes).toContain(
      'Home-town destination cases need separate scholarly review.'
    );
  });
});
