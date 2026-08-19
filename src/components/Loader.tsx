import { tokens } from '@/theme';
import React from 'react';
import { ActivityIndicator, ActivityIndicatorProps } from 'react-native';

export interface LoaderProps extends ActivityIndicatorProps {
  color?: string;
}

export const Loader = ({ color, ...props }: LoaderProps) => {
  return <ActivityIndicator color={color || tokens.colors.primary.deepTeal} {...props} />;
};
