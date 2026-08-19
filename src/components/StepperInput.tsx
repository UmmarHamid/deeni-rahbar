import { tokens } from '@/theme';
import { Minus, Plus } from 'lucide-react-native';
import React, { ReactNode } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';

export interface StepperInputProps {
  label?: string;
  description?: string;
  icon?: ReactNode;
  value?: number;
  suffix?: string;
  onChange?: (value: number) => void;
  error?: string;
  testID?: string;
}

export const StepperInput = ({
  label,
  description,
  icon,
  value,
  suffix,
  onChange,
  error,
  testID,
}: StepperInputProps) => {
  return (
    <View className="rounded-xl border border-line bg-surface p-5 shadow-sm dark:border-dark-line dark:bg-dark-surface w-full">
      {(!!label || !!icon) && (
        <View className="mb-2 flex-row items-center gap-2">
          {icon}
          {!!label && (
            <Text className="text-h3 font-semibold text-content-primary dark:text-dark-content-primary">
              {label}
            </Text>
          )}
        </View>
      )}
      {!!description && (
        <Text className="mb-6 text-caption text-content-secondary dark:text-dark-content-secondary">
          {description}
        </Text>
      )}

      <View className="flex-row items-center justify-between rounded-lg border border-line bg-main p-2 dark:border-dark-line dark:bg-dark-main">
        <Pressable
          className="h-12 w-12 items-center justify-center rounded-lg bg-surface-variant active:scale-95 dark:bg-dark-surface-variant"
          onPress={() => onChange?.(Math.max(0, (Number(value) || 0) - 1))}
        >
          <Minus color={tokens.colors.light.textSecondary} size={24} />
        </Pressable>

        <View className="flex-1 items-center justify-center px-4">
          <TextInput
            className="w-full text-center text-h1 font-bold text-content-primary dark:text-dark-content-primary p-0 m-0"
            inputMode="numeric"
            value={value !== undefined && value !== null ? String(value) : ''}
            onChangeText={val => {
              if (val === '') {
                onChange?.(0);
              } else {
                const parsed = parseInt(val, 10);
                if (!isNaN(parsed)) {
                  onChange?.(Math.max(0, parsed));
                }
              }
            }}
            placeholder="0"
            placeholderTextColor={tokens.colors.light.textSecondary}
            selectTextOnFocus
            maxLength={3}
            testID={testID}
          />
          {!!suffix && (
            <Text className="text-caption text-content-secondary dark:text-dark-content-secondary -mt-1">
              {suffix}
            </Text>
          )}
        </View>

        <Pressable
          className="h-12 w-12 items-center justify-center rounded-lg bg-surface-variant active:scale-95 dark:bg-dark-surface-variant"
          onPress={() => onChange?.((Number(value) || 0) + 1)}
        >
          <Plus color={tokens.colors.light.textSecondary} size={24} />
        </Pressable>
      </View>

      {!!error && <Text className="text-[12px] text-semantic-error mt-2">{error}</Text>}
    </View>
  );
};
