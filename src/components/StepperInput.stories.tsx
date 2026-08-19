import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import { View } from 'react-native';
import { Calendar } from 'lucide-react-native';
import { tokens } from '@/theme';
import { StepperInput } from './StepperInput';

const StepperWrapper = (args: any) => {
  const [value, setValue] = useState(args.value || 0);
  return <StepperInput {...args} value={value} onChange={setValue} />;
};

const meta = {
  title: 'Components/StepperInput',
  component: StepperInput,
  decorators: [
    Story => (
      <View className="p-8 bg-surface dark:bg-dark-surface flex-1 justify-center">
        <Story />
      </View>
    ),
  ],
  argTypes: {
    onChange: { action: 'changed' },
    icon: { control: false },
  },
  args: {
    onChange: () => {},
  },
} satisfies Meta<typeof StepperInput>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: args => <StepperWrapper {...args} />,
  args: {
    label: 'Duration',
    description: 'Number of days',
    value: 5,
    suffix: 'Days',
  },
};

export const WithIcon: Story = {
  render: args => <StepperWrapper {...args} />,
  args: {
    label: 'Duration of Stay',
    description: 'Excluding days of travel',
    value: 0,
    suffix: 'Days',
    icon: <Calendar color={tokens.colors.primary.deepTeal} size={20} />,
  },
};

export const ErrorState: Story = {
  render: args => <StepperWrapper {...args} />,
  args: {
    label: 'Duration',
    value: 0,
    error: 'Must be greater than 0',
  },
};
