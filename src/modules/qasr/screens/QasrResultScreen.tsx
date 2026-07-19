import { useState, useRef } from 'react';
import { BottomSheetModal } from '@gorhom/bottom-sheet';

import { useRouter } from 'expo-router';
import {
  BookOpen,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronLeft,
  Home,
  Info,
  MapPin,
  Moon,
  Sun,
  Sunrise,
  Sunset,
  X,
} from 'lucide-react-native';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { MadhhabSelectorSheet, MADHHAB_OPTIONS } from '../components/MadhhabSelectorSheet';
import { PrayerAdjustmentRow } from '../components/PrayerAdjustmentRow';
import { estimateQasrEligibility } from '../engine/qasr.engine';
import { useQasrStore } from '../state/qasr.store';
import { tokens } from '@/theme';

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

        {/* School of Thought Selector */}
        <Pressable
          onPress={() => madhhabSheetRef.current?.present()}
          className={`flex-row items-center rounded-full border px-4 py-2 active:opacity-80 ${statusBorder}`}
        >
          <BookOpen size={18} className={statusTextColor} />
          <Text className="mx-2 text-small font-semibold text-content-primary dark:text-dark-content-primary">
            {madhhabLabel}
          </Text>
          <ChevronDown size={16} className="text-content-secondary" />
        </Pressable>
      </View>

      <ScrollView contentContainerClassName="flex-grow px-5 pt-4 pb-12 gap-6" className="flex-1">
        {/* Status Card */}
        <View className="bg-surface rounded-xl p-lg border border-line shadow-1 dark:bg-dark-surface dark:border-dark-line">
          <View className="flex-row items-start gap-4">
            {/* Status Icon */}
            <View
              className={`w-12 h-12 rounded-full ${statusColor} items-center justify-center shrink-0`}
            >
              {isEligible ? (
                <Check size={28} color="white" strokeWidth={3} />
              ) : (
                <X size={28} color="white" strokeWidth={3} />
              )}
            </View>

            {/* Content */}
            <View className="flex-1 gap-2 pt-1">
              <Text className="text-h2 font-bold text-content-primary leading-tight dark:text-dark-content-primary">
                {isEligible
                  ? 'You are eligible for Qasr Prayer'
                  : 'You are NOT eligible for Qasr Prayer'}
              </Text>

              <Text className="text-small text-content-secondary leading-relaxed">
                Based on your travel distance of {lastInput.oneWayDistanceKm}km and{' '}
                {lastInput.intendedStayDays}-day stay.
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

            <View className="items-center flex-1">
              <Pressable
                onPress={() => madhhabSheetRef.current?.present()}
                className={`items-center w-full rounded-xl border border-dashed pt-3 pb-3 -mt-3 -mb-3 ${statusBorder}`}
                hitSlop={8}
              >
                {/* Icon */}
                <View
                  className={`w-10 h-10 ${statusColor} rounded-full items-center justify-center mb-2`}
                >
                  <BookOpen size={20} color="white" />
                </View>
                {/* Label */}
                <Text className="text-[10px] uppercase font-semibold tracking-wider text-content-secondary">
                  Madhhab
                </Text>

                {/* Value */}
                <Text className="text-small font-bold text-content-primary mt-1 dark:text-dark-content-primary">
                  {madhhabLabel}
                </Text>

                {/* Action Text */}
                <Text className={`text-[12px] font-semibold mt-1 ${statusTextColor}`}>Change</Text>
              </Pressable>
            </View>
          </View>

          {/* Disclaimer Text */}
          <View className="flex-row gap-3 bg-surface-variant rounded-lg border border-line p-3 mt-6 dark:bg-dark-surface-variant dark:border-dark-line">
            <Info size={16} className="text-content-secondary mt-0.5" />
            <Text className="text-[11px] text-content-secondary leading-normal flex-1">
              This estimate is guidance only. Please consult a qualified scholar for complex cases.
            </Text>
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

        {/* Explanation Card */}
        <View className="bg-surface rounded-xl shadow-1 border border-line overflow-hidden dark:bg-dark-surface dark:border-dark-line">
          <Pressable
            className="flex-row gap-2 items-start p-4"
            onPress={() => setShowExplanation(!showExplanation)}
          >
            {/* Info Icon */}
            <View className="w-10 h-10 bg-surface-variant rounded-full items-center justify-center mr-4 shrink-0 dark:bg-dark-surface-variant">
              <Info size={24} className="text-content-secondary" />
            </View>

            {/* Content */}
            <View className="flex-1">
              <View className="flex-row items-center justify-between mb-1">
                <Text className="font-bold text-content-primary dark:text-dark-content-primary">
                  Why this result?
                </Text>
                <ChevronDown
                  size={20}
                  className="text-content-secondary"
                  style={{ transform: [{ rotate: showExplanation ? '0deg' : '-90deg' }] }}
                />
              </View>
              {!showExplanation && (
                <Text className="text-[12px] text-content-secondary leading-relaxed">
                  Tap to see the detailed rules and reasons.
                </Text>
              )}
            </View>
          </Pressable>

          {showExplanation && (
            <View className="px-4 pb-4 pt-2 border-t border-line ml-16 dark:border-dark-line">
              {isEligible ? (
                <>
                  <Text className="font-semibold text-semantic-success mb-2 text-sm">Reasons:</Text>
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
            </View>
          )}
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
