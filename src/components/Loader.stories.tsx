import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { View } from 'react-native';
import { Loader } from './Loader';
import { tokens } from '@/theme';

const meta = {
  title: 'Components/Loader',
  component: Loader,
  decorators: [
    Story => (
      <View className="p-8 bg-surface dark:bg-dark-surface flex-1 justify-center items-center">
        <Story />
      </View>
    ),
  ],
} satisfies Meta<typeof Loader>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Large: Story = {
  args: {
    size: 'large',
  },
};

export const CustomColor: Story = {
  args: {
    size: 'large',
    color: tokens.colors.semantic.error,
  },
};
