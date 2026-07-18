import { create } from 'zustand';

import { QasrEligibilityResult } from '../engine/qasr.engine';
import { QasrEligibilityInput } from '../schemas/qasr.schema';

export type QasrState = {
  lastInput: QasrEligibilityInput | null;
  lastResult: QasrEligibilityResult | null;
  setCalculation: (input: QasrEligibilityInput, result: QasrEligibilityResult) => void;
  clearCalculation: () => void;
};

export const useQasrStore = create<QasrState>(set => ({
  lastInput: null,
  lastResult: null,
  setCalculation: (input, result) => set({ lastInput: input, lastResult: result }),
  clearCalculation: () => set({ lastInput: null, lastResult: null }),
}));
