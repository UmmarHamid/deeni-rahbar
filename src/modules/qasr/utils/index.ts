export function formatQasrStatus(isLikelyTravelerCase: boolean) {
  return isLikelyTravelerCase ? 'Likely traveler case' : 'Needs review';
}
