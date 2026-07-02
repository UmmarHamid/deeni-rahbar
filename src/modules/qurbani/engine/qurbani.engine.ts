import { QurbaniEligibilityInput } from '../schemas/qurbani.schema';

export type QurbaniEligibilityResult = {
  netEligibleAssets: number;
  isLikelyEligible: boolean;
  explanation: string;
};

export function calculateQurbaniEligibility(
  input: QurbaniEligibilityInput
): QurbaniEligibilityResult {
  const totalAssets = input.cashAndSavings + input.goldAndSilver + input.investments;
  const netEligibleAssets = Math.max(totalAssets - input.shortTermDebts, 0);
  const isLikelyEligible = netEligibleAssets >= input.nisabValue;

  return {
    netEligibleAssets,
    isLikelyEligible,
    explanation: isLikelyEligible
      ? 'Based on the entered values, this person appears to meet the selected nisab threshold. Confirm the ruling with the methodology selected for your household.'
      : 'Based on the entered values, this person does not appear to meet the selected nisab threshold.',
  };
}
