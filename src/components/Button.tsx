import React from 'react';
import { Pressable, Text } from 'react-native';
import { Loader } from './Loader';

export interface ButtonProps {
  label: string;
  onPress?: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  disabled?: boolean;
  loading?: boolean;
  testID?: string;
  className?: string;
}

export const Button = ({
  label,
  onPress,
  variant = 'primary',
  disabled = false,
  loading = false,
  testID,
  className = '',
}: ButtonProps) => {
  const getContainerStyle = () => {
    const baseStyle =
      'h-14 w-full items-center justify-center rounded-full flex-row gap-2 active:scale-95';

    if (disabled || loading) {
      return `${baseStyle} bg-surface-variant dark:bg-dark-surface-variant opacity-70`;
    }

    switch (variant) {
      case 'primary':
        return `${baseStyle} bg-primary-deep-teal shadow-md`;
      case 'secondary':
        return `${baseStyle} bg-surface-variant dark:bg-dark-surface-variant`;
      case 'outline':
        return `${baseStyle} bg-transparent border border-line dark:border-dark-line`;
    }
  };

  const getTextStyle = () => {
    if (disabled || loading) {
      return 'font-semibold text-content-secondary dark:text-dark-content-secondary';
    }

    switch (variant) {
      case 'primary':
        return 'font-semibold text-white';
      case 'secondary':
        return 'font-semibold text-content-primary dark:text-dark-content-primary';
      case 'outline':
        return 'font-semibold text-content-primary dark:text-dark-content-primary';
    }
  };

  return (
    <Pressable
      className={`${getContainerStyle()} ${className}`}
      onPress={onPress}
      disabled={disabled || loading}
      testID={testID}
    >
      {loading && <Loader size="small" color={variant === 'primary' ? 'white' : undefined} />}
      <Text className={getTextStyle()}>{label}</Text>
    </Pressable>
  );
};
