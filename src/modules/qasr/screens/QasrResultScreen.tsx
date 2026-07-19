import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useRef, useState } from 'react';

import { useRouter } from 'expo-router';
import {
  BookOpen,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronUp,
  Home,
  Info,
  MapPin,
  Moon,
  Pencil,
  Sun,
  Sunrise,
  Sunset,
  X,
} from 'lucide-react-native';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { tokens } from '@/theme';
import { MADHHAB_OPTIONS, MadhhabSelectorSheet } from '../components/MadhhabSelectorSheet';
import { PrayerAdjustmentRow } from '../components/PrayerAdjustmentRow';
import { estimateQasrEligibility } from '../engine/qasr.engine';
import { useQasrStore } from '../state/qasr.store';

export const QasrResultScreen = () => {
  const router = useRouter();
  const { lastInput, lastResult, setCalculation } = useQasrStore();
  const madhhabSheetRef = useRef<BottomSheetModal>(null);
  const [showExplanation, setShowExplanation] = useState(false);

  // If no state exists (e.g., deep linked or refreshed), return back or show error
  if (!lastInput || !lastResult) {
    return (
      <SafeAreaView className="flex-1 bg-main dark:bg-dark-main items-center justify-center">
        <Text className="text-content-primary dark:text-dark-content-primary mb-4 font-semibold">
          No calculation data found.
        </Text>
        <Pressable
          onPress={() => router.replace('/qasr')}
          className="bg-primary-deep-teal px-6 py-3 rounded-full"
        >
          <Text className="text-white font-bold">Go to Form</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  const isEligible = lastResult.isLikelyTravelerCase;

  // Derive dynamic labels
  const madhhabLabel =
    MADHHAB_OPTIONS.find(o => o.value === lastInput.madhhab)?.label || lastInput.madhhab;
  const statusColor = isEligible ? 'bg-semantic-success' : 'bg-semantic-error';
  const statusTextColor = isEligible ? 'text-semantic-success' : 'text-semantic-error';
  const statusBorder = isEligible
    ? 'border-semantic-success/60 bg-semantic-success/5'
    : 'border-semantic-error/60 bg-semantic-error/5';

  const handleMadhhabChange = (newMadhhab: string) => {
    const updatedInput = { ...lastInput, madhhab: newMadhhab as typeof lastInput.madhhab };
    const updatedResult = estimateQasrEligibility(updatedInput);
    setCalculation(updatedInput, updatedResult);
  };

  return (
    <SafeAreaView className="flex-1 bg-main dark:bg-dark-main" edges={['top', 'left', 'right']}>
      {/* Header */}
      <View className="flex-row items-center justify-between bg-surface px-5 py-4 z-50 dark:bg-dark-surface">
        <View className="flex-row items-center gap-4">
          <Pressable onPress={() => router.back()} className="p-2 -ml-2" testID="qasr-result-back">
            <ChevronLeft
              size={24}
              className="text-content-primary dark:text-dark-content-primary"
            />
          </Pressable>
          <Text className="text-h3 font-bold text-content-primary dark:text-dark-content-primary">
            Eligibility Result
          </Text>
        </View>
      </View>

      <ScrollView contentContainerClassName="flex-grow px-5 pt-4 pb-12 gap-6" className="flex-1">
        {/* Status Card */}
        <View className="bg-surface rounded-xl p-lg border border-line shadow-1 dark:bg-dark-surface dark:border-dark-line">
          <View className="flex-row items-center gap-4">
            {/* Status Icon */}
            <View
              className={`w-10 h-10 rounded-full ${statusColor} items-center justify-center shrink-0`}
            >
              {isEligible ? (
                <Check size={24} color="white" strokeWidth={3} />
              ) : (
                <X size={24} color="white" strokeWidth={3} />
              )}
            </View>

            {/* Content */}
            <View className="flex-1">
              <Text className="text-h3 font-bold text-content-primary leading-tight dark:text-dark-content-primary">
                {isEligible
                  ? 'You are eligible for Qasr Prayer'
                  : 'You are NOT eligible for Qasr Prayer'}
              </Text>
            </View>
          </View>
          {/* Metrics Grid */}
          <View className="flex-row justify-between mt-8 pt-6 border-t border-line dark:border-dark-line">
            <View className="items-center gap-2 flex-1">
              <View className={`w-10 h-10 ${statusColor} rounded-full items-center justify-center`}>
                <MapPin size={20} color="white" />
              </View>
              <View className="items-center">
                <Text className="text-[10px] uppercase font-semibold text-content-secondary tracking-wider">
                  Distance
                </Text>
                <Text className="text-small font-bold text-content-primary dark:text-dark-content-primary">
                  {lastInput.oneWayDistanceKm} km
                </Text>
              </View>
            </View>

            <View className="items-center gap-2 flex-1">
              <View className={`w-10 h-10 ${statusColor} rounded-full items-center justify-center`}>
                <CalendarDays size={20} color="white" />
              </View>
              <View className="items-center">
                <Text className="text-[10px] uppercase font-semibold text-content-secondary tracking-wider">
                  Stay Duration
                </Text>
                <Text className="text-small font-bold text-content-primary dark:text-dark-content-primary">
                  {lastInput.intendedStayDays} Days
                </Text>
              </View>
            </View>

            <View className="items-center gap-2 flex-1">
              <Pressable
                onPress={() => madhhabSheetRef.current?.present()}
                className="items-center w-full"
                hitSlop={8}
              >
                {/* Icon with Edit Badge */}
                <View className="relative">
                  <View
                    className={`w-10 h-10 ${statusColor} rounded-full items-center justify-center`}
                  >
                    <BookOpen size={20} color="white" />
                  </View>
                  <View className="absolute -top-5 -right-5 bg-surface dark:bg-dark-surface rounded-full p-[2px]">
                    <View
                      className={`rounded-full p-1 ${statusBorder} flex-1 flex-row items-center gap-1`}
                    >
                      <Pencil size={10} className={statusTextColor} />
                      <Text className="text-xs">edit</Text>
                    </View>
                  </View>
                </View>

                {/* Content */}
                <View className="items-center mt-2">
                  <Text className="text-[10px] uppercase font-semibold tracking-wider text-content-secondary">
                    Madhhab
                  </Text>
                  <Text className="text-small font-bold text-content-primary dark:text-dark-content-primary">
                    {madhhabLabel}
                  </Text>
                </View>
              </Pressable>
            </View>
          </View>

          {/* Why this result? Accordion */}
          <View className="mt-6 pt-4 border-t border-line dark:border-dark-line">
            <Pressable
              className="flex-row items-center justify-between"
              onPress={() => setShowExplanation(!showExplanation)}
            >
              <View className="flex-row items-center gap-2">
                <Info size={18} className="text-content-secondary" />
                <Text className="font-semibold text-content-primary dark:text-dark-content-primary">
                  Why this result?
                </Text>
              </View>
              {showExplanation ? (
                <ChevronUp size={20} className="text-content-secondary" />
              ) : (
                <ChevronDown size={20} className="text-content-secondary" />
              )}
            </Pressable>

            {showExplanation && (
              <View className="pt-4">
                {isEligible ? (
                  <>
                    <Text className="font-semibold text-semantic-success mb-2 text-sm">
                      Reasons:
                    </Text>
                    {lastResult.reasons.map((r, i) => (
                      <Text
                        key={i}
                        className="text-[12px] text-content-secondary leading-relaxed mb-1"
                      >
                        • {r}
                      </Text>
                    ))}
                  </>
                ) : (
                  <>
                    <Text className="font-semibold text-semantic-error mb-2 text-sm">
                      Review Notes:
                    </Text>
                    {lastResult.reviewNotes.map((r, i) => (
                      <Text
                        key={i}
                        className="text-[12px] text-content-secondary leading-relaxed mb-1"
                      >
                        • {r}
                      </Text>
                    ))}
                  </>
                )}
                <Text className="text-[11px] text-content-secondary leading-normal mt-3 italic">
                  This estimate is guidance only. Please consult a qualified scholar for complex
                  cases.
                </Text>
              </View>
            )}
          </View>
        </View>

        {/* Prayer Adjustments */}
        <View className="gap-4">
          <Text className="text-h3 font-bold text-primary-deep-teal">Prayer Adjustments</Text>
          <View className="bg-surface rounded-xl shadow-1 border border-line overflow-hidden dark:bg-dark-surface dark:border-dark-line">
            <PrayerAdjustmentRow
              prayerName="Fajr"
              icon={Sunrise}
              iconColor={tokens.colors.semantic.warning}
              rakat="2 Rak'ah"
              isShortened={false}
            />
            <PrayerAdjustmentRow
              prayerName="Dhuhr"
              icon={Sun}
              iconColor={tokens.colors.accent.saffronGold}
              rakat={isEligible ? "2 Rak'ah" : "4 Rak'ah"}
              isShortened={isEligible}
            />
            <PrayerAdjustmentRow
              prayerName="Asr"
              icon={Sun}
              iconColor={tokens.colors.accent.saffronGold}
              rakat={isEligible ? "2 Rak'ah" : "4 Rak'ah"}
              isShortened={isEligible}
            />
            <PrayerAdjustmentRow
              prayerName="Maghrib"
              icon={Sunset}
              iconColor={tokens.colors.accent.copperRose}
              rakat="3 Rak'ah"
              isShortened={false}
            />
            <PrayerAdjustmentRow
              prayerName="Isha"
              icon={Moon}
              iconColor={tokens.colors.accent.softIndigo}
              rakat={isEligible ? "2 Rak'ah" : "4 Rak'ah"}
              isShortened={isEligible}
              hasBorder={false}
            />
          </View>
        </View>

        {/* Primary Actions */}
        <View className="gap-3 pt-4">
          <Pressable
            className="flex-row items-center justify-center gap-2 py-4 bg-primary-deep-teal rounded-xl shadow-2 active:opacity-80"
            onPress={() => router.navigate('/(tabs)')}
          >
            <Home size={20} color="white" />
            <Text className="font-bold text-white">Back to Home</Text>
          </Pressable>
        </View>
      </ScrollView>

      <MadhhabSelectorSheet
        ref={madhhabSheetRef}
        selectedMadhhab={lastInput.madhhab}
        onSelect={handleMadhhabChange}
        title="Change School of Thought"
        description="Adjust your school of thought to see different eligibility criteria."
        actionLabel="Apply Changes"
        showActions={true}
      />
    </SafeAreaView>
  );
};
