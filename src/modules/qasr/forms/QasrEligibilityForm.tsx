import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'expo-router';
import { BookOpen, Calendar, MapPin, Minus, Plus } from 'lucide-react-native';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { Pressable, Text, TextInput, View } from 'react-native';

import { tokens } from '@/theme';
import { MadhhabSelectorSheet, MADHHAB_OPTIONS } from '../components/MadhhabSelectorSheet';

import {
  QasrEligibilityFormValues,
  QasrEligibilityInput,
  qasrEligibilitySchema,
} from '../schemas/qasr.schema';

const defaultValues: QasrEligibilityFormValues = {
  startingLocation: '',
  destination: '',
  oneWayDistanceKm: 0,
  intendedStayDays: 0,
  madhhab: 'hanafi', // default placeholder
};

export function QasrEligibilityForm() {
  const router = useRouter();
  const [isMadhhabModalOpen, setIsMadhhabModalOpen] = useState(false);

  const { control, handleSubmit, watch, setValue } = useForm<
    QasrEligibilityFormValues,
    unknown,
    QasrEligibilityInput
  >({
    defaultValues,
    resolver: zodResolver(qasrEligibilitySchema),
  });

  const onSubmit = (_data: QasrEligibilityInput) => {
    // In a real flow, we'd pass this to state or a query param
    router.push('/qasr/result');
  };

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
            <View className="relative justify-center">
              <Controller
                control={control}
                name="startingLocation"
                render={({ field: { onBlur, onChange, value } }) => (
                  <TextInput
                    className="h-14 rounded-lg border border-line bg-main px-4 pr-12 text-body text-content-primary focus:border-primary-deep-teal dark:border-dark-line dark:bg-dark-main dark:text-dark-content-primary"
                    onBlur={onBlur}
                    onChangeText={onChange}
                    placeholder="e.g. London"
                    placeholderTextColor={tokens.colors.light.textSecondary}
                    value={value}
                    testID="qasr-start"
                  />
                )}
              />
              <View className="absolute right-4">
                <MapPin color={tokens.colors.light.textSecondary} size={20} />
              </View>
            </View>
          </View>

          <View>
            <Text className="mb-1 text-caption text-content-secondary dark:text-dark-content-secondary">
              Destination
            </Text>
            <View className="relative justify-center">
              <Controller
                control={control}
                name="destination"
                render={({ field: { onBlur, onChange, value } }) => (
                  <TextInput
                    className="h-14 rounded-lg border border-line bg-main px-4 pr-12 text-body text-content-primary focus:border-primary-deep-teal dark:border-dark-line dark:bg-dark-main dark:text-dark-content-primary"
                    onBlur={onBlur}
                    onChangeText={onChange}
                    placeholder="e.g. Manchester"
                    placeholderTextColor={tokens.colors.light.textSecondary}
                    value={value}
                    testID="qasr-dest"
                  />
                )}
              />
              <View className="absolute right-4">
                <MapPin color={tokens.colors.light.textSecondary} size={20} />
              </View>
            </View>
          </View>

          <View className="mt-2 flex-row items-center justify-between border-t border-line pt-4 dark:border-dark-line">
            <Text className="text-caption text-content-secondary dark:text-dark-content-secondary">
              Estimated Distance
            </Text>
            <View className="flex-row items-center gap-2">
              <Controller
                control={control}
                name="oneWayDistanceKm"
                render={({ field: { onBlur, onChange, value } }) => (
                  <TextInput
                    className="h-10 w-24 rounded-lg border border-line bg-main px-2 text-right font-semibold text-content-primary focus:border-primary-deep-teal dark:border-dark-line dark:bg-dark-main dark:text-dark-content-primary"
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

              <View className="items-center">
                <Text className="text-display font-bold text-content-primary dark:text-dark-content-primary">
                  {String(value || 0)}
                </Text>
                <Text className="text-caption leading-none text-content-secondary dark:text-dark-content-secondary">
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
      </View>

      {/* Madhhab Selection */}
      <View>
        <View className="mb-4 flex-row items-center gap-2">
          <BookOpen color={tokens.colors.primary.deepTeal} size={20} />
          <Text className="text-h3 font-semibold text-content-primary dark:text-dark-content-primary">
            Select Madhhab
          </Text>
        </View>

        <Pressable
          className="h-14 w-full flex-row items-center justify-between rounded-xl border border-line bg-surface px-4 shadow-sm active:opacity-80 dark:border-dark-line dark:bg-dark-surface"
          onPress={() => setIsMadhhabModalOpen(true)}
        >
          <Text className="font-semibold text-content-primary dark:text-dark-content-primary">
            {madhhabLabel}
          </Text>
          <Plus
            color={tokens.colors.light.textSecondary}
            size={20}
            style={{ transform: [{ rotate: '45deg' }] }}
          />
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
        visible={isMadhhabModalOpen}
        selectedMadhhab={selectedMadhhab}
        onSelect={madhhab => setValue('madhhab', madhhab as any)}
        onClose={() => setIsMadhhabModalOpen(false)}
        title="Select your Madhhab"
      />
    </View>
  );
}
