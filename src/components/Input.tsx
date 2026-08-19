import { tokens } from '@/theme';
import React, { ReactNode } from 'react';
import { Pressable, Text, TextInput, TextInputProps, View } from 'react-native';

export interface InputProps extends Omit<TextInputProps, 'value'> {
  label?: string;
  value?: string | number | null;
  subtext?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  error?: string;
  onPress?: () => void;
  rootClassName?: string;
  containerClassName?: string;
  inputClassName?: string;
}

export const Input = ({
  label,
  value,
  subtext,
  leftIcon,
  rightIcon,
  error,
  onPress,
  rootClassName = 'w-full',
  containerClassName = '',
  inputClassName = 'min-h-[56px] py-3 rounded-lg border bg-main px-4',
  editable = true,
  testID,
  ...props
}: InputProps) => {
  const isPressable = !!onPress;
  const displayValue = value !== undefined && value !== null ? String(value) : '';

  const content = (
    <View className={`relative justify-center ${containerClassName}`}>
      <View
        className={`${inputClassName} dark:bg-dark-main ${
          error ? 'border-semantic-error' : 'border-line dark:border-dark-line'
        } ${leftIcon ? 'pl-12' : ''} ${rightIcon ? 'pr-12' : ''}`}
      >
        {isPressable ? (
          <View className="justify-center">
            <Text
              className={`text-body ${
                displayValue
                  ? 'text-content-primary dark:text-dark-content-primary font-medium'
                  : 'text-content-secondary dark:text-dark-content-secondary'
              }`}
            >
              {displayValue || props.placeholder}
            </Text>
            {!!subtext && (
              <Text className="text-caption text-content-secondary dark:text-dark-content-secondary mt-1">
                {subtext}
              </Text>
            )}
          </View>
        ) : (
          <TextInput
            className="w-full text-body text-content-primary dark:text-dark-content-primary p-0 m-0"
            editable={editable}
            placeholderTextColor={tokens.colors.light.textSecondary}
            value={displayValue}
            testID={testID}
            {...props}
          />
        )}
      </View>

      {!!leftIcon && (
        <View
          className="absolute left-4 flex-row items-center justify-center h-full"
          pointerEvents="none"
        >
          {leftIcon}
        </View>
      )}

      {!!rightIcon && (
        <View
          className="absolute right-4 flex-row items-center justify-center h-full"
          pointerEvents="none"
        >
          {rightIcon}
        </View>
      )}
    </View>
  );

  return (
    <View className={rootClassName}>
      {!!label && (
        <Text className="mb-1 text-caption text-content-secondary dark:text-dark-content-secondary">
          {label}
        </Text>
      )}
      {isPressable ? (
        <Pressable onPress={onPress} testID={testID}>
          {content}
        </Pressable>
      ) : (
        content
      )}
      {!!error && <Text className="text-[12px] text-semantic-error mt-1 text-right">{error}</Text>}
    </View>
  );
};
