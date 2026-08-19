import { tokens } from '@/theme';
import { ChevronDown } from 'lucide-react-native';
import React, { ReactNode } from 'react';
import { Pressable, Text, View } from 'react-native';

export interface SelectProps {
  label?: string;
  value?: string;
  placeholder?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  onPress?: () => void;
  error?: string;
  testID?: string;
}

export const Select = ({
  label,
  value,
  placeholder = 'Select an option',
  leftIcon,
  rightIcon = <ChevronDown color={tokens.colors.light.textSecondary} size={20} />,
  onPress,
  error,
  testID,
}: SelectProps) => {
  return (
    <View className="w-full">
      {!!label && (
        <Text className="mb-1 text-caption text-content-secondary dark:text-dark-content-secondary">
          {label}
        </Text>
      )}
      <Pressable
        className={`min-h-[56px] w-full flex-row items-center justify-between rounded-xl border bg-main px-4 shadow-sm active:opacity-80 dark:bg-dark-main ${
          error ? 'border-semantic-error' : 'border-line dark:border-dark-line'
        }`}
        onPress={onPress}
        testID={testID}
      >
        <View className="flex-row items-center gap-2">
          {leftIcon}
          <Text
            className={`font-semibold ${
              value
                ? 'text-content-primary dark:text-dark-content-primary'
                : 'text-content-secondary dark:text-dark-content-secondary'
            }`}
          >
            {value || placeholder}
          </Text>
        </View>
        {rightIcon}
      </Pressable>
      {!!error && <Text className="text-[12px] text-semantic-error mt-1 text-right">{error}</Text>}
    </View>
  );
};
