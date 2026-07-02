import { describe, expect, it } from 'vitest';

import { calculateQurbaniEligibility } from './qurbani.engine';

describe('calculateQurbaniEligibility', () => {
  it('marks the user likely eligible when net assets meet nisab', () => {
    const result = calculateQurbaniEligibility({
      cashAndSavings: 1200,
      goldAndSilver: 300,
      investments: 0,
      shortTermDebts: 250,
      nisabValue: 1000,
    });

    expect(result.netEligibleAssets).toBe(1250);
    expect(result.isLikelyEligible).toBe(true);
  });

  it('marks the user likely ineligible when short-term debts reduce assets below nisab', () => {
    const result = calculateQurbaniEligibility({
      cashAndSavings: 800,
      goldAndSilver: 100,
      investments: 100,
      shortTermDebts: 250,
      nisabValue: 1000,
    });

    expect(result.netEligibleAssets).toBe(750);
    expect(result.isLikelyEligible).toBe(false);
  });
});
