import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { zodResolver } from '@hookform/resolvers/zod';
import { distance } from '@turf/distance';
import { point } from '@turf/helpers';
import * as Location from 'expo-location';
import { useRouter } from 'expo-router';
import { BookOpen, Calendar, ChevronDown, MapPin, Minus, Plus } from 'lucide-react-native';
import { useEffect, useRef, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { Alert, Pressable, Text, TextInput, View } from 'react-native';

import { tokens } from '@/theme';
import { LocationSelector } from '../components/LocationSelector';
import { MADHHAB_OPTIONS, MadhhabSelectorSheet } from '../components/MadhhabSelectorSheet';
import { LocationResult } from '../queries/useLocationSearch';

import { estimateQasrEligibility } from '../engine/qasr.engine';
import {
  QasrEligibilityFormValues,
  QasrEligibilityInput,
  qasrEligibilitySchema,
} from '../schemas/qasr.schema';
import { useQasrStore } from '../state/qasr.store';

const defaultValues: QasrEligibilityFormValues = {
  startingLocation: '',
  destination: '',
  oneWayDistanceKm: 0,
  intendedStayDays: 0,
  madhhab: 'hanafi', // default placeholder
};

export const QasrEligibilityForm = () => {
  const router = useRouter();
  const bottomSheetModalRef = useRef<BottomSheetModal>(null);
  const madhhabSheetRef = useRef<BottomSheetModal>(null);
  const [activeLocationField, setActiveLocationField] = useState<
    'startingLocation' | 'destination' | null
  >(null);

  const [startCoords, setStartCoords] = useState<{ lat: number; lon: number } | null>(null);
  const [destCoords, setDestCoords] = useState<{ lat: number; lon: number } | null>(null);

  const {
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<QasrEligibilityFormValues, unknown, QasrEligibilityInput>({
    defaultValues,
    resolver: zodResolver(qasrEligibilitySchema),
  });

  const setCalculation = useQasrStore(state => state.setCalculation);

  const onSubmit = (data: QasrEligibilityInput) => {
    const result = estimateQasrEligibility(data);
    setCalculation(data, result);
    router.push('/qasr/result');
  };

  useEffect(() => {
    if (startCoords && destCoords) {
      const from = point([startCoords.lon, startCoords.lat]);
      const to = point([destCoords.lon, destCoords.lat]);
      const dist = distance(from, to, { units: 'kilometers' });
      setValue('oneWayDistanceKm', Math.round(dist), { shouldValidate: true });
    }
  }, [startCoords, destCoords, setValue]);

  const handleLocationSelect = async (location: LocationResult | { type: 'current_location' }) => {
    if (activeLocationField) {
      let valueName = '';
      let coords = null;

      if ('type' in location && location.type === 'current_location') {
        valueName = 'Current Location';
        try {
          const { status } = await Location.requestForegroundPermissionsAsync();
          if (status !== 'granted') {
            Alert.alert('Permission Denied', 'Allow location access to use your current location.');
            return;
          }
          const currentLocation = await Location.getCurrentPositionAsync({});
          coords = { lat: currentLocation.coords.latitude, lon: currentLocation.coords.longitude };

          try {
            const geocode = await Location.reverseGeocodeAsync({
              latitude: coords.lat,
              longitude: coords.lon,
            });
            if (geocode && geocode.length > 0) {
              const place = geocode[0];
              valueName =
                place.city || place.subregion || place.region || place.name || 'Current Location';
            }
          } catch {
            // Silently fall back to 'Current Location' - Android emulators often fail here
          }
        } catch {
          Alert.alert(
            'Location Error',
            'Unable to fetch your current location. Please try searching instead.'
          );
          return;
        }
      } else {
        const locResult = location as LocationResult;
        valueName = locResult.name;
        coords = { lat: locResult.lat, lon: locResult.lon };
      }

      setValue(activeLocationField, valueName, { shouldValidate: true });

      if (activeLocationField === 'startingLocation') {
        setStartCoords(coords);
      } else {
        setDestCoords(coords);
      }
    }
  };

  // eslint-disable-next-line react-hooks/incompatible-library
  const selectedMadhhab = watch('madhhab');
  const madhhabLabel =
    MADHHAB_OPTIONS.find(o => o.value === selectedMadhhab)?.label || 'Select your Madhhab';

  return (
    <View className="gap-6 pb-8">
      {/* Location Details Card */}
      <View className="rounded-xl border border-line bg-surface p-5 shadow-sm dark:border-dark-line dark:bg-dark-surface">
        <View className="mb-6">
          <Text className="text-h3 font-semibold text-content-primary dark:text-dark-content-primary">
            Calculate Eligibility
          </Text>
          <Text className="mt-1 text-small text-content-secondary dark:text-dark-content-secondary">
            Enter your travel details to determine if you are eligible to shorten your Prayers
            (Qasr)
          </Text>
        </View>

        <View className="gap-4">
          <View>
            <Text className="mb-1 text-caption text-content-secondary dark:text-dark-content-secondary">
              Starting Location
            </Text>
            <Pressable
              className="relative justify-center"
              testID="qasr-start"
              onPress={() => {
                setActiveLocationField('startingLocation');
                bottomSheetModalRef.current?.present();
              }}
            >
              <Controller
                control={control}
                name="startingLocation"
                render={({ field: { value } }) => (
                  <View className="h-14 justify-center rounded-lg border border-line bg-main px-4 pr-12 dark:border-dark-line dark:bg-dark-main">
                    <Text
                      className={`text-body ${
                        value
                          ? 'text-content-primary dark:text-dark-content-primary'
                          : 'text-content-secondary dark:text-dark-content-secondary'
                      }`}
                    >
                      {value || 'e.g., Srinagar'}
                    </Text>
                  </View>
                )}
              />
              <View className="absolute right-4" pointerEvents="none">
                <MapPin color={tokens.colors.light.textSecondary} size={20} />
              </View>
            </Pressable>
          </View>

          <View>
            <Text className="mb-1 text-caption text-content-secondary dark:text-dark-content-secondary">
              Destination
            </Text>
            <Pressable
              className="relative justify-center"
              testID="qasr-dest"
              onPress={() => {
                setActiveLocationField('destination');
                bottomSheetModalRef.current?.present();
              }}
            >
              <Controller
                control={control}
                name="destination"
                render={({ field: { value } }) => (
                  <View className="h-14 justify-center rounded-lg border border-line bg-main px-4 pr-12 dark:border-dark-line dark:bg-dark-main">
                    <Text
                      className={`text-body ${
                        value
                          ? 'text-content-primary dark:text-dark-content-primary'
                          : 'text-content-secondary dark:text-dark-content-secondary'
                      }`}
                    >
                      {value || 'e.g., Islamabad'}
                    </Text>
                  </View>
                )}
              />
              <View className="absolute right-4" pointerEvents="none">
                <MapPin color={tokens.colors.light.textSecondary} size={20} />
              </View>
            </Pressable>
          </View>

          <View className="mt-2">
            <View className="flex-row items-center justify-between border-t border-line pt-4 dark:border-dark-line">
              <Text className="text-caption text-content-secondary dark:text-dark-content-secondary">
                Estimated Distance
              </Text>
              <View className="flex-row items-center gap-2">
                <Controller
                  control={control}
                  name="oneWayDistanceKm"
                  render={({ field: { onBlur, onChange, value } }) => (
                    <TextInput
                      className={`h-12 w-24 py-1 rounded-lg border bg-main px-2 text-right font-semibold text-content-primary focus:border-primary-deep-teal dark:bg-dark-main dark:text-dark-content-primary ${
                        errors.oneWayDistanceKm
                          ? 'border-semantic-error'
                          : 'border-line dark:border-dark-line'
                      }`}
                      inputMode="numeric"
                      onBlur={onBlur}
                      onChangeText={onChange}
                      placeholder="0"
                      placeholderTextColor={tokens.colors.light.textSecondary}
                      value={value ? String(value) : ''}
                      testID="qasr-distance"
                    />
                  )}
                />
                <Text className="font-semibold text-content-secondary dark:text-dark-content-secondary">
                  KM
                </Text>
              </View>
            </View>
            {errors.oneWayDistanceKm && (
              <Text className="text-[12px] text-semantic-error mt-1 text-right">
                {errors.oneWayDistanceKm.message}
              </Text>
            )}
          </View>
        </View>
      </View>

      {/* Duration of Stay Card */}
      <View className="rounded-xl border border-line bg-surface p-5 shadow-sm dark:border-dark-line dark:bg-dark-surface">
        <View className="mb-2 flex-row items-center gap-2">
          <Calendar color={tokens.colors.primary.deepTeal} size={20} />
          <Text className="text-h3 font-semibold text-content-primary dark:text-dark-content-primary">
            Duration of Stay
          </Text>
        </View>
        <Text className="mb-6 text-caption text-content-secondary dark:text-dark-content-secondary">
          Excluding days of travel
        </Text>

        <Controller
          control={control}
          name="intendedStayDays"
          render={({ field: { onChange, value } }) => (
            <View className="flex-row items-center justify-between rounded-lg border border-line bg-main p-2 dark:border-dark-line dark:bg-dark-main">
              <Pressable
                className="h-12 w-12 items-center justify-center rounded-lg bg-surface-variant active:scale-95 dark:bg-dark-surface-variant"
                onPress={() => onChange(Math.max(0, (Number(value) || 0) - 1))}
              >
                <Minus color={tokens.colors.light.textSecondary} size={24} />
              </Pressable>

              <View className="flex-1 items-center justify-center px-4">
                <TextInput
                  className="w-full text-center text-h1 font-bold text-content-primary dark:text-dark-content-primary p-0 m-0"
                  keyboardType="number-pad"
                  value={value !== undefined && value !== null ? String(value) : ''}
                  onChangeText={val => {
                    if (val === '') {
                      onChange(0);
                    } else {
                      const parsed = parseInt(val, 10);
                      if (!isNaN(parsed)) {
                        onChange(Math.max(0, parsed));
                      }
                    }
                  }}
                  placeholder="0"
                  placeholderTextColor={tokens.colors.light.textSecondary}
                  selectTextOnFocus
                  maxLength={3}
                  testID="qasr-duration-input"
                />
                <Text className="text-caption text-content-secondary dark:text-dark-content-secondary -mt-1">
                  Days
                </Text>
              </View>

              <Pressable
                className="h-12 w-12 items-center justify-center rounded-lg bg-surface-variant active:scale-95 dark:bg-dark-surface-variant"
                onPress={() => onChange((Number(value) || 0) + 1)}
              >
                <Plus color={tokens.colors.light.textSecondary} size={24} />
              </Pressable>
            </View>
          )}
        />
        {errors.intendedStayDays && (
          <Text className="text-[12px] text-semantic-error mt-2">
            {errors.intendedStayDays.message}
          </Text>
        )}
      </View>

      {/* Madhhab Selection */}
      <View className="rounded-xl border border-line bg-surface p-5 shadow-sm dark:border-dark-line dark:bg-dark-surface">
        <View className="mb-4 flex-row items-center gap-2">
          <BookOpen color={tokens.colors.primary.deepTeal} size={20} />
          <Text className="text-h3 font-semibold text-content-primary dark:text-dark-content-primary">
            Select Madhhab
          </Text>
        </View>

        <Pressable
          className="h-14 w-full flex-row items-center justify-between rounded-xl border border-line bg-main px-4 shadow-sm active:opacity-80 dark:border-dark-line dark:bg-dark-main"
          onPress={() => madhhabSheetRef.current?.present()}
        >
          <Text className="font-semibold text-content-primary dark:text-dark-content-primary">
            {madhhabLabel}
          </Text>
          <ChevronDown color={tokens.colors.light.textSecondary} size={20} />
        </Pressable>
      </View>

      {/* CTA */}
      <Pressable
        className="mt-4 h-14 w-full items-center justify-center rounded-full bg-primary-deep-teal shadow-md active:scale-95"
        onPress={handleSubmit(onSubmit)}
        testID="qasr-submit"
      >
        <Text className="font-semibold text-white">Calculate Qasr Eligibility</Text>
      </Pressable>

      <MadhhabSelectorSheet
        ref={madhhabSheetRef}
        selectedMadhhab={selectedMadhhab}
        onSelect={madhhab => {
          setValue('madhhab', madhhab as 'hanafi' | 'shafii' | 'maliki' | 'hanbali' | 'salafi');
        }}
      />

      <LocationSelector
        bottomSheetModalRef={bottomSheetModalRef}
        onLocationSelect={handleLocationSelect}
        activeField={activeLocationField}
      />
    </View>
  );
};
