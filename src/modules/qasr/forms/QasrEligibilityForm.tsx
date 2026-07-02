import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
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

type QasrEligibilityResult = ReturnType<typeof estimateQasrEligibility>;

export function QasrEligibilityForm() {
  const [result, setResult] = useState<QasrEligibilityResult | null>(null);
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
        {errors.oneWayDistanceKm?.message ? (
          <Text className="text-small text-semantic-error">{errors.oneWayDistanceKm.message}</Text>
        ) : null}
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
        {errors.intendedStayDays?.message ? (
          <Text className="text-small text-semantic-error">{errors.intendedStayDays.message}</Text>
        ) : null}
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
        onPress={handleSubmit(values => setResult(estimateQasrEligibility(values)))}
        testID="qasr-submit"
      >
        <Text className="font-semibold text-white">Estimate Qasr case</Text>
      </Pressable>

      {result ? (
        <View className="gap-3 rounded-xl border border-line bg-surface p-lg" testID="qasr-result">
          <Text className="text-small font-semibold text-content-secondary">Estimated result</Text>
          <Text className="text-h3 font-bold text-content-primary">
            {result.isLikelyTravelerCase ? 'Likely traveler case' : 'Needs review'}
          </Text>
          {result.reasons.map(reason => (
            <Text key={reason} className="text-small text-content-secondary">
              {reason}
            </Text>
          ))}
          {result.reviewNotes.map(note => (
            <Text key={note} className="text-small text-accent-copper-rose">
              {note}
            </Text>
          ))}
        </View>
      ) : null}
    </View>
  );
}
