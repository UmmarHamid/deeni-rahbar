import { zodResolver } from '@hookform/resolvers/zod';
import { BookOpen, Calendar, Check, ChevronDown, MapPin, Minus, Plus } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { Alert, Modal, Pressable, Switch, Text, TextInput, View } from 'react-native';

import { estimateQasrEligibility } from '../engine/qasr.engine';
import {
  QasrEligibilityFormValues,
  QasrEligibilityInput,
  qasrEligibilitySchema,
} from '../schemas/qasr.schema';

const defaultValues: QasrEligibilityFormValues = {
  startLocation: '',
  destination: '',
  madhhab: 'hanafi',
  oneWayDistanceKm: 0,
  intendedStayDays: 4,
  hasLeftCityBoundary: false,
  isDestinationHomeTown: false,
};

type QasrEligibilityResult = ReturnType<typeof estimateQasrEligibility>;

const MADHHAB_OPTIONS = [
  { label: 'Hanafi', value: 'hanafi' },
  { label: "Shafi'i", value: 'shafii' },
  { label: 'Maliki', value: 'maliki' },
  { label: 'Hanbali', value: 'hanbali' },
] as const;

// Mock function to simulate distance calculation
const calculateMockDistance = (start: string, end: string) => {
  if (!start || !end) return 0;
  // A simple deterministic hash to generate a distance based on the strings
  const combined = start.toLowerCase() + end.toLowerCase();
  let hash = 0;
  for (let i = 0; i < combined.length; i++) {
    hash = combined.charCodeAt(i) + ((hash << 5) - hash);
  }
  return Math.abs(hash % 200) + 5; // Distance between 5 and 204 km
};

export function QasrEligibilityForm() {
  const [result, setResult] = useState<QasrEligibilityResult | null>(null);
  const [isMadhhabModalVisible, setIsMadhhabModalVisible] = useState(false);
  const [isStartSearching, setIsStartSearching] = useState(false);
  const [isDestSearching, setIsDestSearching] = useState(false);

  const {
    control,
    formState: { errors },
    handleSubmit,
    setValue,
    watch,
  } = useForm<QasrEligibilityFormValues, unknown, QasrEligibilityInput>({
    defaultValues,
    resolver: zodResolver(qasrEligibilitySchema),
  });

  const startLocation = watch('startLocation');
  const destination = watch('destination');
  const selectedMadhhab = watch('madhhab');

  // Auto-calculate distance when both locations are set
  useEffect(() => {
    if (startLocation && destination) {
      const distance = calculateMockDistance(startLocation, destination);
      setValue('oneWayDistanceKm', distance);
    }
  }, [startLocation, destination, setValue]);

  const handleMapIconPress = () => {
    Alert.alert(
      'Location Picker',
      'In a production environment, this would open a Map view to drop a pin and select a precise coordinate.',
      [{ text: 'OK' }]
    );
  };

  const handleLocationSelect = (field: 'startLocation' | 'destination', value: string) => {
    setValue(field, value);
    if (field === 'startLocation') setIsStartSearching(false);
    if (field === 'destination') setIsDestSearching(false);
  };

  const mockLocations = ['London', 'Manchester', 'Birmingham', 'Bradford', 'Mecca', 'Medina'];

  return (
    <View className="flex gap-6">
      {/* Current Journey Card */}
      <View className="bg-surface-container-lowest rounded-card p-card-padding shadow-[0px_4px_20px_rgba(0,0,0,0.04)] border border-outline-variant/30">
        <View className="mb-6">
          <Text className="font-title-sm text-title-sm text-on-surface mb-1">
            Calculate Eligibility
          </Text>
          <Text className="font-caption text-caption text-on-surface-variant">
            Enter your travel details to determine if you are eligible to shorten your Prayers(Qasr)
          </Text>
        </View>

        <View className="space-y-4">
          <View className="z-20">
            <Text className="block font-caption text-caption text-on-surface-variant mb-1">
              Starting Location
            </Text>
            <Controller
              control={control}
              name="startLocation"
              render={({ field: { onBlur, onChange, value } }) => (
                <View className="relative">
                  <TextInput
                    className="w-full h-14 pr-12 pl-4 rounded-lg bg-background border border-outline-variant/50 focus:border-primary-container focus:border-2 transition-colors outline-none text-on-surface"
                    placeholder="e.g. London"
                    onBlur={() => {
                      onBlur();
                      setTimeout(() => setIsStartSearching(false), 200);
                    }}
                    onChangeText={val => {
                      onChange(val);
                      setIsStartSearching(val.length > 0);
                    }}
                    value={value}
                  />
                  <Pressable className="absolute right-4 top-4" onPress={handleMapIconPress}>
                    <MapPin size={24} color="#6e7977" />
                  </Pressable>

                  {/* Mock Autocomplete Suggestions */}
                  {isStartSearching && (
                    <View className="absolute top-16 left-0 right-0 bg-surface-container-lowest rounded-lg border border-outline-variant/30 shadow-1 z-30">
                      {mockLocations
                        .filter(l => l.toLowerCase().includes(value?.toLowerCase() || ''))
                        .map(loc => (
                          <Pressable
                            key={loc}
                            className="px-4 py-3 border-b border-outline-variant/20 active:bg-surface-container-low"
                            onPress={() => handleLocationSelect('startLocation', loc)}
                          >
                            <Text className="text-on-surface">{loc}</Text>
                          </Pressable>
                        ))}
                    </View>
                  )}
                </View>
              )}
            />
          </View>

          <View className="z-10">
            <Text className="block font-caption text-caption text-on-surface-variant mb-1">
              Destination
            </Text>
            <Controller
              control={control}
              name="destination"
              render={({ field: { onBlur, onChange, value } }) => (
                <View className="relative">
                  <TextInput
                    className="w-full h-14 pr-12 pl-4 rounded-lg bg-background border border-outline-variant/50 focus:border-primary-container focus:border-2 transition-colors outline-none text-on-surface"
                    placeholder="e.g. Manchester"
                    onBlur={() => {
                      onBlur();
                      setTimeout(() => setIsDestSearching(false), 200);
                    }}
                    onChangeText={val => {
                      onChange(val);
                      setIsDestSearching(val.length > 0);
                    }}
                    value={value}
                  />
                  <Pressable className="absolute right-4 top-4" onPress={handleMapIconPress}>
                    <MapPin size={24} color="#6e7977" />
                  </Pressable>

                  {/* Mock Autocomplete Suggestions */}
                  {isDestSearching && (
                    <View className="absolute top-16 left-0 right-0 bg-surface-container-lowest rounded-lg border border-outline-variant/30 shadow-1 z-30">
                      {mockLocations
                        .filter(l => l.toLowerCase().includes(value?.toLowerCase() || ''))
                        .map(loc => (
                          <Pressable
                            key={loc}
                            className="px-4 py-3 border-b border-outline-variant/20 active:bg-surface-container-low"
                            onPress={() => handleLocationSelect('destination', loc)}
                          >
                            <Text className="text-on-surface">{loc}</Text>
                          </Pressable>
                        ))}
                    </View>
                  )}
                </View>
              )}
            />
          </View>

          <View className="pt-4 border-t border-outline-variant/30 flex-row items-center justify-between">
            <Text className="font-caption text-caption text-on-surface-variant">
              Estimated Distance
            </Text>
            <Controller
              control={control}
              name="oneWayDistanceKm"
              render={({ field: { onBlur, onChange, value } }) => (
                <View className="flex-row items-center gap-2">
                  <TextInput
                    className="w-24 h-10 text-right px-2 rounded-lg bg-background border border-outline-variant/50 focus:border-primary-container focus:border-2 transition-colors outline-none text-on-surface font-medium"
                    inputMode="numeric"
                    onBlur={onBlur}
                    onChangeText={onChange}
                    placeholder="0"
                    testID="qasr-distance-input"
                    value={String(value)}
                  />
                  <Text className="text-on-surface-variant font-medium">KM</Text>
                </View>
              )}
            />
          </View>
          {errors.oneWayDistanceKm?.message && (
            <Text className="text-[12px] text-error">{errors.oneWayDistanceKm.message}</Text>
          )}
        </View>
      </View>

      {/* Duration of Stay Card */}
      <View className="bg-surface-container-lowest rounded-card p-card-padding shadow-[0px_4px_20px_rgba(0,0,0,0.04)] border border-outline-variant/30">
        <View className="flex-row items-center gap-2 mb-2">
          <Calendar size={24} color="#0f766e" />
          <Text className="font-title-sm text-title-sm text-on-surface">Duration of Stay</Text>
        </View>
        <Text className="font-caption text-caption text-on-surface-variant mb-6">
          Excluding days of travel
        </Text>

        <Controller
          control={control}
          name="intendedStayDays"
          render={({ field: { onChange, value } }) => (
            <View className="flex-row items-center justify-between bg-background rounded-lg border border-outline-variant/50 p-2 h-16">
              <Pressable
                className="w-12 h-12 rounded-lg bg-surface-container-low flex items-center justify-center active:bg-surface-container-high transition-colors"
                onPress={() => onChange(Math.max(0, Number(value) - 1))}
              >
                <Minus size={24} color="#3e4947" />
              </Pressable>
              <View className="items-center">
                <Text
                  testID="qasr-stay-days-input"
                  className="font-headline-md text-headline-md text-on-surface font-bold"
                >
                  {String(value)}
                </Text>
                <Text className="font-caption text-[12px] text-on-surface-variant leading-none">
                  Days
                </Text>
              </View>
              <Pressable
                className="w-12 h-12 rounded-lg bg-surface-container-low flex items-center justify-center active:bg-surface-container-high transition-colors"
                onPress={() => onChange(Number(value) + 1)}
              >
                <Plus size={24} color="#3e4947" />
              </Pressable>
            </View>
          )}
        />
        {errors.intendedStayDays?.message && (
          <Text className="text-[12px] text-error mt-2">{errors.intendedStayDays.message}</Text>
        )}
      </View>

      {/* Select Madhhab */}
      <View className="bg-surface-container-lowest rounded-card p-card-padding shadow-[0px_4px_20px_rgba(0,0,0,0.04)] border border-outline-variant/30">
        <View className="flex-row items-center gap-2 mb-4">
          <BookOpen size={24} color="#0f766e" />
          <Text className="font-title-sm text-title-sm text-on-surface">Select Madhhab</Text>
        </View>

        <Pressable
          className="relative w-full h-14 px-4 rounded-xl bg-surface-container-lowest border border-outline-variant/40 shadow-[0px_4px_20px_rgba(0,0,0,0.04)] flex-row items-center justify-between"
          onPress={() => setIsMadhhabModalVisible(true)}
        >
          <Text className="text-on-surface font-button-text">
            {selectedMadhhab
              ? MADHHAB_OPTIONS.find(o => o.value === selectedMadhhab)?.label
              : 'Select your Madhhab'}
          </Text>
          <ChevronDown size={20} color="#6e7977" />
        </Pressable>
        {errors.madhhab?.message && (
          <Text className="text-[12px] text-error mt-1">{errors.madhhab.message}</Text>
        )}
      </View>

      {/* Madhhab Selection Modal */}
      <Modal
        visible={isMadhhabModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setIsMadhhabModalVisible(false)}
      >
        <Pressable
          className="flex-1 bg-black/50 justify-end"
          onPress={() => setIsMadhhabModalVisible(false)}
        >
          <Pressable className="bg-surface-container-lowest rounded-t-[24px] p-6 pb-12 w-full">
            <Text className="font-title-sm text-title-sm text-on-surface mb-4">
              Select Your Madhhab
            </Text>
            <View className="space-y-2">
              {MADHHAB_OPTIONS.map(option => (
                <Pressable
                  key={option.value}
                  className="flex-row items-center justify-between p-4 rounded-lg active:bg-surface-container-low"
                  onPress={() => {
                    setValue('madhhab', option.value);
                    setIsMadhhabModalVisible(false);
                  }}
                >
                  <Text className="text-on-surface font-body-md">{option.label}</Text>
                  {selectedMadhhab === option.value && <Check size={20} color="#0f766e" />}
                </Pressable>
              ))}
            </View>
          </Pressable>
        </Pressable>
      </Modal>

      {/* Hidden engine requirement fields for calculation */}
      <View className="hidden">
        <Controller
          control={control}
          name="hasLeftCityBoundary"
          render={({ field: { onChange, value } }) => (
            <Switch testID="qasr-left-boundary-switch" onValueChange={onChange} value={value} />
          )}
        />
        <Controller
          control={control}
          name="isDestinationHomeTown"
          render={({ field: { onChange, value } }) => (
            <Switch testID="qasr-home-town-switch" onValueChange={onChange} value={value} />
          )}
        />
      </View>

      {/* CTA Button */}
      <View className="pt-4 pb-8">
        <Pressable
          testID="qasr-submit"
          className="w-full h-14 rounded-full bg-primary-container items-center justify-center shadow-[0px_4px_20px_rgba(0,0,0,0.04)] active:scale-[0.98] transition-transform"
          onPress={handleSubmit(values => {
            // Assume user has left boundary and isn't going home if they use this basic calculator UI.
            // A more advanced engine would determine these via Google Maps API.
            const fullValues = {
              ...values,
              hasLeftCityBoundary: true,
              isDestinationHomeTown: false,
            };
            setResult(estimateQasrEligibility(fullValues));
          })}
        >
          <Text className="text-on-primary font-button-text text-button-text font-medium">
            Calculate Qasr Eligibility
          </Text>
        </Pressable>
      </View>

      {/* Result Display */}
      {result && (
        <View
          testID="qasr-result"
          className="gap-3 rounded-card border border-outline-variant/30 bg-surface-container-lowest p-card-padding shadow-[0px_4px_20px_rgba(0,0,0,0.04)] mt-2"
        >
          <Text className="text-caption font-semibold text-on-surface-variant">
            Estimated Result
          </Text>
          <Text className="text-headline-md font-bold text-on-surface">
            {result.isLikelyTravelerCase ? 'Likely traveler case' : 'Needs review'}
          </Text>
          {result.reasons.map(reason => (
            <Text key={reason} className="text-caption text-on-surface-variant">
              {reason}
            </Text>
          ))}
          {result.reviewNotes.map(note => (
            <Text key={note} className="text-caption text-error">
              {note}
            </Text>
          ))}
        </View>
      )}
    </View>
  );
}
