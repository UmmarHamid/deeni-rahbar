import { useState } from 'react';

import { useRouter } from 'expo-router';
import {
  Book,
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
} from 'lucide-react-native';
import { Pressable, ScrollView, Text, View } from 'react-native';

import { MadhhabSelectorSheet } from '../components/MadhhabSelectorSheet';
import { SafeAreaView } from 'react-native-safe-area-context';

export function QasrResultScreen() {
  const router = useRouter();
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedSchool, setSelectedSchool] = useState("Shafi'i");

  return (
    <SafeAreaView className="flex-1 bg-main" edges={['top', 'left', 'right']}>
      {/* Header */}
      <View className="flex-row items-center justify-between bg-surface px-5 py-4 z-50">
        <View className="flex-row items-center gap-4">
          <Pressable onPress={() => router.back()} className="p-2 -ml-2" testID="qasr-result-back">
            <ChevronLeft size={24} className="text-content-primary" />
          </Pressable>
          <Text className="text-h3 font-bold text-content-primary">Eligibility Result</Text>
        </View>

        {/* School of Thought Selector */}
        <Pressable
          onPress={() => {
            setModalVisible(true);
          }}
          className="flex-row items-center rounded-full border border-semantic-success/20 bg-semantic-success/5 px-4 py-2 active:opacity-80"
        >
          <Book size={18} className="text-semantic-success" />

          <Text className="mx-2 text-small font-semibold text-content-primary">
            {selectedSchool}
          </Text>

          <ChevronDown size={16} className="text-content-secondary" />
        </Pressable>
      </View>

      <ScrollView contentContainerClassName="flex-grow px-5 pt-4 pb-12 gap-6" className="flex-1">
        {/* Success Card */}
        <View className="bg-surface rounded-xl p-lg border border-line shadow-1">
          <View className="flex-row items-start gap-4">
            {/* Success Icon */}
            <View className="w-12 h-12 rounded-full bg-semantic-success items-center justify-center shrink-0">
              <Check size={28} color="white" strokeWidth={3} />
            </View>

            {/* Content */}
            <View className="flex-1 gap-2 pt-1">
              <Text className="text-h2 font-bold text-content-primary leading-tight">
                You are eligible for Qasr Prayer
              </Text>

              <Text className="text-small text-content-secondary leading-relaxed">
                Based on your travel distance of 85km and 3-day stay, you qualify as a Musafir.
              </Text>
            </View>
          </View>
          {/* Metrics Grid */}
          <View className="flex-row justify-between mt-8 pt-6 border-t border-line">
            <View className="items-center gap-2 flex-1">
              <View className="w-10 h-10 bg-semantic-success/10 rounded-full items-center justify-center">
                <MapPin size={20} className="text-semantic-success" />
              </View>
              <View className="items-center">
                <Text className="text-[10px] uppercase font-semibold text-content-secondary tracking-wider">
                  Distance
                </Text>
                <Text className="text-small font-bold text-content-primary">85 km</Text>
              </View>
            </View>

            <View className="items-center gap-2 flex-1">
              <View className="w-10 h-10 bg-semantic-success/10 rounded-full items-center justify-center">
                <CalendarDays size={20} className="text-semantic-success" />
              </View>
              <View className="items-center">
                <Text className="text-[10px] uppercase font-semibold text-content-secondary tracking-wider">
                  Stay Duration
                </Text>
                <Text className="text-small font-bold text-content-primary">3 Days</Text>
              </View>
            </View>

            <View className="items-center flex-1">
              <Pressable
                onPress={() => {
                  setModalVisible(true);
                }}
                className="items-center w-full rounded-xl border border-dashed border-semantic-success/60 bg-semantic-success/5 pt-3 pb-3 -mt-3 -mb-3"
                hitSlop={8}
              >
                {/* Icon */}
                <View className="w-10 h-10 bg-semantic-success/10 rounded-full items-center justify-center mb-2">
                  <Book size={20} className="text-semantic-success" />
                </View>
                {/* Label */}
                <Text className="text-[10px] uppercase font-semibold tracking-wider text-content-secondary">
                  Madhhab
                </Text>

                {/* Value */}
                <Text className="text-small font-bold text-content-primary mt-1">
                  {selectedSchool}
                </Text>

                {/* Action Text */}
                <Text className="text-[12px] font-semibold text-semantic-success mt-1">Change</Text>
              </Pressable>
            </View>
          </View>

          {/* Disclaimer Text */}
          <View className="flex-row gap-3 bg-surface-variant rounded-lg border border-line p-3 mt-6">
            <Info size={16} className="text-content-secondary mt-0.5" />
            <Text className="text-[11px] text-content-secondary leading-normal flex-1">
              This estimate is guidance only. Please consult a qualified scholar for complex cases.
            </Text>
          </View>
        </View>

        {/* Prayer Adjustments */}
        <View className="gap-4">
          <Text className="text-h3 font-bold text-primary-deep-teal">Prayer Adjustments</Text>
          <View className="bg-surface rounded-xl shadow-1 border border-line overflow-hidden">
            {/* Fajr */}
            <View className="flex-row items-center justify-between p-4 border-b border-surface-variant">
              <View className="flex-row items-center gap-3">
                <Sunrise size={20} color="#FB923C" />
                <Text className="font-bold text-content-primary">Fajr</Text>
              </View>
              <View className="flex-row items-center gap-4">
                <Text className="text-small font-medium text-content-secondary">2 Rak'ah</Text>
                <View className="bg-surface-variant px-2 py-0.5 rounded-full">
                  <Text className="text-[12px] font-medium text-content-secondary">No change</Text>
                </View>
              </View>
            </View>

            {/* Dhuhr */}
            <View className="flex-row items-center justify-between p-4 border-b border-surface-variant">
              <View className="flex-row items-center gap-3">
                <Sun size={20} color="#EAB308" />
                <Text className="font-bold text-content-primary">Dhuhr</Text>
              </View>
              <View className="flex-row items-center gap-4">
                <Text className="text-small font-medium text-content-secondary">2 Rak'ah</Text>
                <View className="bg-semantic-success/20 px-2 py-0.5 rounded-full">
                  <Text className="text-[12px] font-medium text-semantic-success">Shortened</Text>
                </View>
              </View>
            </View>

            {/* Asr */}
            <View className="flex-row items-center justify-between p-4 border-b border-surface-variant">
              <View className="flex-row items-center gap-3">
                <Sun size={20} color="#CA8A04" />
                <Text className="font-bold text-content-primary">Asr</Text>
              </View>
              <View className="flex-row items-center gap-4">
                <Text className="text-small font-medium text-content-secondary">2 Rak'ah</Text>
                <View className="bg-semantic-success/20 px-2 py-0.5 rounded-full">
                  <Text className="text-[12px] font-medium text-semantic-success">Shortened</Text>
                </View>
              </View>
            </View>

            {/* Maghrib */}
            <View className="flex-row items-center justify-between p-4 border-b border-surface-variant">
              <View className="flex-row items-center gap-3">
                <Sunset size={20} color="#F97316" />
                <Text className="font-bold text-content-primary">Maghrib</Text>
              </View>
              <View className="flex-row items-center gap-4">
                <Text className="text-small font-medium text-content-secondary">3 Rak'ah</Text>
                <View className="bg-surface-variant px-2 py-0.5 rounded-full">
                  <Text className="text-[12px] font-medium text-content-secondary">No change</Text>
                </View>
              </View>
            </View>

            {/* Isha */}
            <View className="flex-row items-center justify-between p-4">
              <View className="flex-row items-center gap-3">
                <Moon size={20} color="#818CF8" />
                <Text className="font-bold text-content-primary">Isha</Text>
              </View>
              <View className="flex-row items-center gap-4">
                <Text className="text-small font-medium text-content-secondary">2 Rak'ah</Text>
                <View className="bg-semantic-success/20 px-2 py-0.5 rounded-full">
                  <Text className="text-[12px] font-medium text-semantic-success">Shortened</Text>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* Explanation Card */}
        <Pressable className="flex-row gap-2 items-start bg-surface p-4 rounded-xl shadow-1 border border-line">
          {/* Info Icon */}
          <View className="w-10 h-10 bg-surface-variant rounded-full items-center justify-center mr-4 shrink-0">
            <Info size={24} className="text-content-secondary" />
          </View>

          {/* Content */}
          <View className="flex-1">
            {/* Title + Chevron */}
            <View className="flex-row items-center justify-between mb-1">
              <Text className="font-bold text-content-primary">Why this result?</Text>

              <ChevronDown size={20} className="text-content-secondary -rotate-90" />
            </View>

            {/* Description */}
            <Text className="text-[12px] text-content-secondary leading-relaxed">
              Your journey exceeds the minimum travel distance and your intended stay is within the
              allowed limit according to the {selectedSchool} school of thought.
            </Text>
          </View>
        </Pressable>

        {/* Primary Actions */}
        <View className="gap-3 pt-4">
          <Pressable
            className="flex-row items-center justify-center gap-2 py-4 bg-primary-deep-teal rounded-xl shadow-2"
            onPress={() => router.navigate('/(tabs)')}
          >
            <Home size={20} color="white" />
            <Text className="font-bold text-white">Back to Home</Text>
          </Pressable>
        </View>
      </ScrollView>

      <MadhhabSelectorSheet
        visible={modalVisible}
        selectedMadhhab={selectedSchool}
        onSelect={madhhab => setSelectedSchool(madhhab)}
        onClose={() => setModalVisible(false)}
        title="Change School of Thought"
        description="Select a different School of Thought to recalculate your Qasr result."
        actionLabel="Recalculate"
        showActions={true}
      />
    </SafeAreaView>
  );
}
