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

export function getMadhhabConfig(madhhab: string): QasrMethodologyConfig {
  switch (madhhab) {
    case 'hanafi':
      return {
        minimumTravelDistanceKm: 77,
        residentStayThresholdDays: 15,
      };
    case 'shafii':
      return {
        minimumTravelDistanceKm: 81,
        residentStayThresholdDays: 4,
      };
    case 'maliki':
    case 'hanbali':
    default:
      return {
        minimumTravelDistanceKm: 80,
        residentStayThresholdDays: 4,
      };
  }
}

export function estimateQasrEligibility(input: QasrEligibilityInput): QasrEligibilityResult {
  const config = getMadhhabConfig(input.madhhab);
  const reasons: string[] = [];
  const reviewNotes: string[] = [];

  const formattedMadhhab = input.madhhab.charAt(0).toUpperCase() + input.madhhab.slice(1);

  if (input.oneWayDistanceKm >= config.minimumTravelDistanceKm) {
    reasons.push(
      `Journey distance meets the ${formattedMadhhab} school's ${config.minimumTravelDistanceKm} km threshold.`
    );
  } else {
    reviewNotes.push(
      `Journey distance is below the ${formattedMadhhab} school's travel threshold.`
    );
  }

  if (input.intendedStayDays < config.residentStayThresholdDays) {
    reasons.push(
      `Intended stay is less than the ${config.residentStayThresholdDays}-day threshold.`
    );
  } else {
    reviewNotes.push(
      `Intended stay makes the person a resident according to the ${formattedMadhhab} school.`
    );
  }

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
