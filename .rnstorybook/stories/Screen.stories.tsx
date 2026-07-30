import type { Meta, StoryObj } from '@storybook/react';
import { Text, View } from 'react-native';
import { Screen } from '../../src/components/Screen';

const meta = {
  title: 'Components/Screen',
  component: Screen,
} satisfies Meta<typeof Screen>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    scroll: true,
  },
  render: args => (
    <Screen {...args}>
      <View className="bg-surface p-4 rounded-xl">
        <Text className="text-content-primary">This is inside a scrollable Screen component.</Text>
        {Array.from({ length: 20 }).map((_, i) => (
          <Text key={i} className="text-content-secondary mt-2">
            Scroll item {i + 1}
          </Text>
        ))}
      </View>
    </Screen>
  ),
};

export const NonScrollable: Story = {
  args: {
    scroll: false,
  },
  render: args => (
    <Screen {...args}>
      <View className="bg-surface p-4 rounded-xl flex-1 justify-center items-center">
        <Text className="text-content-primary">This Screen does not scroll.</Text>
      </View>
    </Screen>
  ),
};
