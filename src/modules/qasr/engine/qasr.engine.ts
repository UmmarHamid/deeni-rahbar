import { QasrEligibilityInput } from '../schemas/qasr.schema';

export type QasrMethodologyConfig = {
  minimumTravelDistanceKm: number;
  residentStayThresholdDays: number;
};

export type QasrEligibilityResult = {
  isLikelyTravelerCase: boolean;
  reasons: string[];
  reviewNotes: string[];
};

export const defaultQasrMethodology: QasrMethodologyConfig = {
  minimumTravelDistanceKm: 77,
  residentStayThresholdDays: 15,
};

export function estimateQasrEligibility(
  input: QasrEligibilityInput,
  config: QasrMethodologyConfig = defaultQasrMethodology
): QasrEligibilityResult {
  const reasons: string[] = [];
  const reviewNotes: string[] = [];

  if (input.oneWayDistanceKm >= config.minimumTravelDistanceKm) {
    reasons.push(`Journey distance meets the ${config.minimumTravelDistanceKm} km threshold.`);
  } else {
    reviewNotes.push('Journey distance is below the configured travel threshold.');
  }

  if (input.intendedStayDays < config.residentStayThresholdDays) {
    reasons.push(`Intended stay is less than ${config.residentStayThresholdDays} days.`);
  } else {
    reviewNotes.push('Intended stay may make the person resident for this methodology.');
  }

  reviewNotes.push(`Madhhab selected: ${input.madhhab}. Methodology rules may vary by madhhab.`);
  reviewNotes.push(
    `Traveling from ${input.startingLocation} to ${input.destination}. Qasr typically starts after leaving the city boundary.`
  );

  return {
    isLikelyTravelerCase:
      input.oneWayDistanceKm >= config.minimumTravelDistanceKm &&
      input.intendedStayDays < config.residentStayThresholdDays,
    reasons,
    reviewNotes,
  };
}
