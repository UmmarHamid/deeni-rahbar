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
    case 'salafi':
      return {
        minimumTravelDistanceKm: 80,
        residentStayThresholdDays: 19,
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
  if (input.madhhab === 'salafi') {
    const reasons: string[] = [];
    const reviewNotes: string[] = [];

    const isDistanceEligible = input.oneWayDistanceKm >= 80;
    const isDurationEligible = input.intendedStayDays <= 19;

    if (isDistanceEligible) {
      reasons.push(
        `Journey distance meets the Specific Distance View threshold of 4 Burud (~80–85 km or 48 miles) based on Bulugh al-Maram (practice of Ibn Umar and Ibn Abbas).`
      );
    } else {
      reviewNotes.push(
        `Journey distance is below the Specific Distance View threshold (~80 km / 48 miles). However, under the Customary View (Urf), any journey culturally recognized as Safar qualifies for Qasr once you leave the city's residential borders.`
      );
    }

    if (input.intendedStayDays <= 4) {
      reasons.push(
        `Intended stay of ${input.intendedStayDays} days is within the standard 4-day fixed-stay threshold (based on the Farewell Hajj).`
      );
    } else if (input.intendedStayDays <= 19) {
      reasons.push(
        `Intended stay of ${input.intendedStayDays} days is within the 19-day evidential variance (based on Ibn Abbas's narration in Bulugh al-Maram during the Conquest of Makkah) if there is no intention of permanent residency.`
      );
    } else {
      reviewNotes.push(
        `Intended stay of ${input.intendedStayDays} days exceeds the 19-day traveler threshold. You must pray full prayers (Tamam) upon arrival unless your return date is unpredictable (indefinite stay) and you are in a constant state of transition.`
      );
    }

    reviewNotes.push(
      `Traveling from ${input.startingLocation} to ${input.destination}. Qasr typically starts after leaving the city boundary.`
    );
    reviewNotes.push(
      "Qasr applies only to the 4-Rak'ah prayers (Dhuhr, Asr, Isha), which are shortened to 2. Maghrib (3 Rak'ahs) and Fajr (2 Rak'ahs) never change (Shaikh Zahoor Ahmad Malik)."
    );
    reviewNotes.push(
      "Congregation rules: If praying behind a local resident (Muqeem) Imam, you must pray the full 4 Rak'ahs. If leading resident prayers, pray 2 Rak'ahs, perform Salam, and let residents finish their remaining 2 Rak'ahs independently."
    );
    reviewNotes.push(
      'Concession & Combination: Qasr is a charity (Sadaqah) from Allah that must be accepted. Combining prayers (Dhuhr with Asr, Maghrib with Isha) is permitted to eliminate hardship on travel days.'
    );

    reviewNotes.push(
      "Qasr applies only to the 4-Rak'ah prayers (Dhuhr, Asr, Isha), which are shortened to 2. Maghrib (3 Rak'ahs) and Fajr (2 Rak'ahs) never change (Shaikh Zahoor Ahmad Malik)."
    );
    reviewNotes.push(
      "Congregation rules: If praying behind a local resident (Muqeem) Imam, you must pray the full 4 Rak'ahs. If leading resident prayers, pray 2 Rak'ahs, perform Salam, and let residents finish their remaining 2 Rak'ahs independently."
    );
    reviewNotes.push(
      'Concession & Combination: Qasr is a charity (Sadaqah) from Allah that must be accepted. Combining prayers (Dhuhr with Asr, Maghrib with Isha) is permitted to eliminate hardship on travel days.'
    );

    return {
      isLikelyTravelerCase:
        (isDistanceEligible || input.oneWayDistanceKm > 0) && isDurationEligible,
      reasons,
      reviewNotes,
    };
  }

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
