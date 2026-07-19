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

export const madhhabConfigs: Record<string, QasrMethodologyConfig> = {
  hanafi: {
    minimumTravelDistanceKm: 77, // approx 48 miles depending on scholar, standard Hanafi
    residentStayThresholdDays: 15,
  },
  shafii: {
    minimumTravelDistanceKm: 81, // approx 81km for Shafi'i
    residentStayThresholdDays: 4, // 4 full days excluding travel
  },
  maliki: {
    minimumTravelDistanceKm: 81,
    residentStayThresholdDays: 4,
  },
  hanbali: {
    minimumTravelDistanceKm: 81,
    residentStayThresholdDays: 4,
  },
};

export function estimateQasrEligibility(
  input: QasrEligibilityInput,
  config?: QasrMethodologyConfig
): QasrEligibilityResult {
  const reasons: string[] = [];
  const reviewNotes: string[] = [];

  const activeConfig =
    config || (input.madhhab ? madhhabConfigs[input.madhhab] : defaultQasrMethodology);

  if (input.oneWayDistanceKm >= activeConfig.minimumTravelDistanceKm) {
    reasons.push(
      `Journey distance meets the ${activeConfig.minimumTravelDistanceKm} km threshold.`
    );
  } else {
    reviewNotes.push('Journey distance is below the configured travel threshold.');
  }

  if (input.intendedStayDays < activeConfig.residentStayThresholdDays) {
    reasons.push(`Intended stay is less than ${activeConfig.residentStayThresholdDays} days.`);
  } else {
    reviewNotes.push('Intended stay may make the person resident for this methodology.');
  }

  if (input.hasLeftCityBoundary) {
    reasons.push('The traveler has left the city boundary.');
  } else {
    reviewNotes.push('Qasr typically starts after leaving the city boundary.');
  }

  if (input.isDestinationHomeTown) {
    reviewNotes.push('Home-town destination cases need separate scholarly review.');
  }

  return {
    isLikelyTravelerCase:
      input.oneWayDistanceKm >= activeConfig.minimumTravelDistanceKm &&
      input.intendedStayDays < activeConfig.residentStayThresholdDays &&
      input.hasLeftCityBoundary &&
      !input.isDestinationHomeTown,
    reasons,
    reviewNotes,
  };
}
