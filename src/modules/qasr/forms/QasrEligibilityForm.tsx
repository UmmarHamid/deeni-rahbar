import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { Pressable, Switch, Text, TextInput, View } from 'react-native';

import { estimateQasrEligibility } from '../engine/qasr.engine';
import {
  QasrEligibilityFormValues,
  QasrEligibilityInput,
  qasrEligibilitySchema,
} from '../schemas/qasr.schema';

const defaultValues: QasrEligibilityFormValues = {
  oneWayDistanceKm: 0,
  intendedStayDays: 0,
  hasLeftCityBoundary: false,
  isDestinationHomeTown: false,
};

export function QasrEligibilityForm() {
  const router = useRouter();
  const {
    control,
    formState: { errors },
    handleSubmit,
  } = useForm<QasrEligibilityFormValues, unknown, QasrEligibilityInput>({
    defaultValues,
    resolver: zodResolver(qasrEligibilitySchema),
  });

  return (
    <View className="gap-4">
      <View className="gap-2">
        <Text className="text-small font-semibold text-content-primary">
          One-way distance in km
        </Text>
        <Controller
          control={control}
          name="oneWayDistanceKm"
          render={({ field: { onBlur, onChange, value } }) => (
            <TextInput
              className="min-h-12 rounded-sm border border-line bg-surface px-md py-sm text-body text-content-primary"
              inputMode="decimal"
              onBlur={onBlur}
              onChangeText={onChange}
              placeholder="0"
              testID="qasr-distance-input"
              value={String(value)}
            />
          )}
        />
      </View>

      <View className="gap-2">
        <Text className="text-small font-semibold text-content-primary">Intended stay in days</Text>
        <Controller
          control={control}
          name="intendedStayDays"
          render={({ field: { onBlur, onChange, value } }) => (
            <TextInput
              className="min-h-12 rounded-sm border border-line bg-surface px-md py-sm text-body text-content-primary"
              inputMode="numeric"
              onBlur={onBlur}
              onChangeText={onChange}
              placeholder="0"
              testID="qasr-stay-days-input"
              value={String(value)}
            />
          )}
        />
      </View>

      <Controller
        control={control}
        name="hasLeftCityBoundary"
        render={({ field: { onChange, value } }) => (
          <View className="min-h-12 flex-row items-center justify-between rounded-lg border border-line bg-surface p-lg">
            <Text className="flex-1 text-body font-semibold text-content-primary">
              I have left the city boundary
            </Text>
            <Switch onValueChange={onChange} testID="qasr-left-boundary-switch" value={value} />
          </View>
        )}
      />

      <Controller
        control={control}
        name="isDestinationHomeTown"
        render={({ field: { onChange, value } }) => (
          <View className="min-h-12 flex-row items-center justify-between rounded-lg border border-line bg-surface p-lg">
            <Text className="flex-1 text-body font-semibold text-content-primary">
              Destination is my home town
            </Text>
            <Switch onValueChange={onChange} testID="qasr-home-town-switch" value={value} />
          </View>
        )}
      />

      <Pressable
        className="min-h-12 items-center justify-center rounded-lg bg-primary-deep-teal px-md py-sm"
        onPress={() => router.push('/qasr/result')}
        testID="qasr-submit"
      >
        <Text className="font-semibold text-white">Estimate Qasr case</Text>
      </Pressable>
    </View>
  );
}
