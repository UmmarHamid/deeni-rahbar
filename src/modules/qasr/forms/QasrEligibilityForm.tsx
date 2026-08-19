import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { zodResolver } from '@hookform/resolvers/zod';
import { distance } from '@turf/distance';
import { point } from '@turf/helpers';
import { useRouter } from 'expo-router';
import { BookOpen, Calendar, MapPin } from 'lucide-react-native';
import { useEffect, useRef, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { Text, View } from 'react-native';

import { Input } from '@/components/Input';
import { StepperInput } from '@/components/StepperInput';
import { Select } from '@/components/Select';
import { Button } from '@/components/Button';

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
  const [locationDetails, setLocationDetails] = useState<{
    startingLocation?: string;
    destination?: string;
  }>({});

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

  const handleLocationSelect = async (location: LocationResult) => {
    if (activeLocationField) {
      const currentActiveField = activeLocationField;
      const valueName = location.name;
      const coords = { lat: location.lat, lon: location.lon };

      setValue(currentActiveField, valueName, { shouldValidate: true });
      setLocationDetails(prev => ({
        ...prev,
        [currentActiveField]: location.subtitle,
      }));

      if (currentActiveField === 'startingLocation') {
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
          <Controller
            control={control}
            name="startingLocation"
            render={({ field: { value } }) => (
              <Input
                label="Starting Location"
                value={value as string}
                placeholder="e.g., Srinagar"
                subtext={
                  value && locationDetails.startingLocation
                    ? locationDetails.startingLocation
                    : undefined
                }
                rightIcon={<MapPin color={tokens.colors.light.textSecondary} size={20} />}
                onPress={() => {
                  setActiveLocationField('startingLocation');
                  bottomSheetModalRef.current?.present();
                }}
                testID="qasr-start"
              />
            )}
          />

          <Controller
            control={control}
            name="destination"
            render={({ field: { value } }) => (
              <Input
                label="Destination"
                value={value as string}
                placeholder="e.g., Khrew"
                subtext={
                  value && locationDetails.destination ? locationDetails.destination : undefined
                }
                rightIcon={<MapPin color={tokens.colors.light.textSecondary} size={20} />}
                onPress={() => {
                  setActiveLocationField('destination');
                  bottomSheetModalRef.current?.present();
                }}
                testID="qasr-dest"
              />
            )}
          />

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
                    <Input
                      rootClassName="w-24"
                      inputClassName={`h-12 min-h-0 py-1 rounded-lg border bg-main px-2 dark:bg-dark-main ${
                        errors.oneWayDistanceKm
                          ? 'border-semantic-error'
                          : 'border-line focus:border-primary-deep-teal dark:border-dark-line'
                      }`}
                      inputMode="numeric"
                      onBlur={onBlur}
                      onChangeText={onChange}
                      placeholder="0"
                      value={value as number}
                      textAlign="right"
                      style={{ fontWeight: '600' }}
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
      <Controller
        control={control}
        name="intendedStayDays"
        render={({ field: { onChange, value } }) => (
          <StepperInput
            label="Duration of Stay"
            description="Excluding days of travel"
            icon={<Calendar color={tokens.colors.primary.deepTeal} size={20} />}
            value={value as number}
            suffix="Days"
            onChange={onChange}
            error={errors.intendedStayDays?.message}
            testID="qasr-duration-input"
          />
        )}
      />

      {/* Madhhab Selection */}
      {/* Madhhab Selection */}
      <Select
        label="Select Madhhab"
        value={madhhabLabel}
        placeholder="Select your Madhhab"
        leftIcon={<BookOpen color={tokens.colors.primary.deepTeal} size={20} />}
        onPress={() => madhhabSheetRef.current?.present()}
      />

      {/* CTA */}
      <Button
        className="mt-4"
        label="Calculate Qasr Eligibility"
        onPress={handleSubmit(onSubmit)}
        testID="qasr-submit"
      />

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
