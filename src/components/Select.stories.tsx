import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { View } from 'react-native';
import { BookOpen } from 'lucide-react-native';
import { tokens } from '@/theme';
import { Select } from './Select';

const meta = {
  title: 'Components/Select',
  component: Select,
  decorators: [
    Story => (
      <View className="p-8 bg-surface dark:bg-dark-surface flex-1">
        <Story />
      </View>
    ),
  ],
  argTypes: {
    onPress: { action: 'pressed' },
    leftIcon: { control: false },
    rightIcon: { control: false },
  },
} satisfies Meta<typeof Select>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    placeholder: 'Select an option',
  },
};

export const WithLabel: Story = {
  args: {
    label: 'Madhhab',
    placeholder: 'Select Madhhab',
  },
};

export const WithValue: Story = {
  args: {
    label: 'Madhhab',
    value: 'Hanafi',
  },
};

export const WithLeftIcon: Story = {
  args: {
    placeholder: 'Select Madhhab',
    leftIcon: <BookOpen color={tokens.colors.primary.deepTeal} size={20} />,
  },
};

export const ErrorState: Story = {
  args: {
    label: 'Madhhab',
    placeholder: 'Select Madhhab',
    error: 'This field is required',
  },
};
