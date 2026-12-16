import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { Pressable, Text, TextInput, View } from 'react-native';

import { calculateQurbaniEligibility } from '../engine/qurbani.engine';
import {
  QurbaniEligibilityFormValues,
  QurbaniEligibilityInput,
  qurbaniEligibilitySchema,
} from '../schemas/qurbani.schema';

const defaultValues: QurbaniEligibilityFormValues = {
  cashAndSavings: 0,
  goldAndSilver: 0,
  investments: 0,
  shortTermDebts: 0,
  nisabValue: 0,
};

type FieldName = keyof QurbaniEligibilityInput;
type QurbaniEligibilityResult = ReturnType<typeof calculateQurbaniEligibility>;

const fields: { name: FieldName; label: string }[] = [
  { name: 'cashAndSavings', label: 'Cash and savings' },
  { name: 'goldAndSilver', label: 'Gold and silver value' },
  { name: 'investments', label: 'Investments' },
  { name: 'shortTermDebts', label: 'Short-term debts' },
  { name: 'nisabValue', label: 'Selected nisab value' },
];

export const QurbaniEligibilityForm = () => {
  const [result, setResult] = useState<QurbaniEligibilityResult | null>(null);
  const {
    control,
    formState: { errors },
    handleSubmit,
  } = useForm<QurbaniEligibilityFormValues, unknown, QurbaniEligibilityInput>({
    defaultValues,
    resolver: zodResolver(qurbaniEligibilitySchema),
  });

  return (
    <View className="gap-4">
      {fields.map(field => (
        <View key={field.name} className="gap-2">
          <Text className="text-small font-semibold text-content-primary dark:text-dark-content-primary">
            {field.label}
          </Text>
          <Controller
            control={control}
            name={field.name}
            render={({ field: { onBlur, onChange, value } }) => (
              <TextInput
                className="min-h-12 rounded-sm border border-line bg-surface px-md py-sm text-body text-content-primary dark:border-dark-line dark:bg-dark-surface dark:text-dark-content-primary"
                inputMode="decimal"
                onBlur={onBlur}
                onChangeText={onChange}
                placeholder="0"
                value={String(value)}
              />
            )}
          />
          {errors[field.name]?.message ? (
            <Text className="text-small text-semantic-error">{errors[field.name]?.message}</Text>
          ) : null}
        </View>
      ))}

      <Pressable
        className="min-h-12 items-center justify-center rounded-lg bg-primary-deep-teal px-md py-sm"
        onPress={() => handleSubmit(values => setResult(calculateQurbaniEligibility(values)))()}
      >
        <Text className="font-semibold text-white">Check eligibility</Text>
      </Pressable>

      {result ? (
        <View className="gap-2 rounded-xl border border-line bg-surface p-lg dark:border-dark-line dark:bg-dark-surface">
          <Text className="text-small font-semibold text-content-secondary dark:text-dark-content-secondary">
            Estimated result
          </Text>
          <Text className="text-h3 font-bold text-content-primary dark:text-dark-content-primary">
            {result.isLikelyEligible ? 'Likely eligible' : 'Likely not eligible'}
          </Text>
          <Text className="text-small text-content-secondary dark:text-dark-content-secondary">
            {result.explanation}
          </Text>
        </View>
      ) : null}
    </View>
  );
};
