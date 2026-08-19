import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { View } from 'react-native';
import { MapPin } from 'lucide-react-native';
import { tokens } from '@/theme';
import { Input } from './Input';

const meta = {
  title: 'Components/Input',
  component: Input,
  decorators: [
    Story => (
      <View className="p-8 bg-surface dark:bg-dark-surface flex-1 justify-center">
        <Story />
      </View>
    ),
  ],
  argTypes: {
    onPress: { action: 'pressed' },
    leftIcon: { control: false },
    rightIcon: { control: false },
  },
} satisfies Meta<typeof Input>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    placeholder: 'Enter text here...',
  },
};

export const WithLabel: Story = {
  args: {
    label: 'Username',
    placeholder: 'Enter your username',
  },
};

export const PressableWithIcon: Story = {
  args: {
    label: 'Location',
    placeholder: 'Select location',
    value: 'Srinagar',
    subtext: 'Jammu & Kashmir',
    onPress: () => console.log('Pressed!'),
    rightIcon: <MapPin color={tokens.colors.light.textSecondary} size={20} />,
  },
};

export const ErrorState: Story = {
  args: {
    label: 'Email',
    placeholder: 'Enter your email',
    value: 'invalid-email',
    error: 'Please enter a valid email address.',
  },
};
