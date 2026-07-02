import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

type Madhhab = 'hanafi' | 'shafii' | 'maliki' | 'hanbali' | 'not_set';

type PreferencesState = {
  countryCode: string;
  currencyCode: string;
  madhhab: Madhhab;
  setCountryCode: (countryCode: string) => void;
  setCurrencyCode: (currencyCode: string) => void;
  setMadhhab: (madhhab: Madhhab) => void;
};

export const usePreferencesStore = create<PreferencesState>()(
  persist(
    set => ({
      countryCode: 'IN',
      currencyCode: 'INR',
      madhhab: 'not_set',
      setCountryCode: countryCode => set({ countryCode }),
      setCurrencyCode: currencyCode => set({ currencyCode }),
      setMadhhab: madhhab => set({ madhhab }),
    }),
    {
      name: 'deeni-rahbar-preferences',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
