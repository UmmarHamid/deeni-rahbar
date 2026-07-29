import type { Meta, StoryObj } from '@storybook/react';
import { View } from 'react-native';
import { Sun } from 'lucide-react-native';
import { PrayerAdjustmentRow } from '../../src/modules/qasr/components/PrayerAdjustmentRow';

const meta = {
  title: 'Modules/Qasr/PrayerAdjustmentRow',
  component: PrayerAdjustmentRow,
  decorators: [
    Story => (
      <View className="flex-1 bg-main p-4">
        <Story />
      </View>
    ),
  ],
} satisfies Meta<typeof PrayerAdjustmentRow>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Shortened: Story = {
  args: {
    prayerName: 'Dhuhr',
    iconColor: '#F59E0B',
    rakat: '2 Fard',
    isShortened: true,
    hasBorder: true,
  } as any,
  render: args => <PrayerAdjustmentRow {...args} icon={Sun} />,
};

export const NotShortened: Story = {
  args: {
    prayerName: 'Fajr',
    iconColor: '#3B82F6',
    rakat: '2 Fard',
    isShortened: false,
    hasBorder: true,
  } as any,
  render: args => <PrayerAdjustmentRow {...args} icon={Sun} />,
};

export const NoBorder: Story = {
  args: {
    prayerName: 'Maghrib',
    iconColor: '#EC4899',
    rakat: '3 Fard',
    isShortened: false,
    hasBorder: false,
  } as any,
  render: args => <PrayerAdjustmentRow {...args} icon={Sun} />,
};
