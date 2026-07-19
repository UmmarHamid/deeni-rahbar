import React from 'react';

import { LucideIcon } from 'lucide-react-native';
import { Text, View } from 'react-native';

interface PrayerAdjustmentRowProps {
  prayerName: string;
  icon: LucideIcon;
  iconColor: string;
  rakat: string;
  isShortened: boolean;
  hasBorder?: boolean;
}

export const PrayerAdjustmentRow = ({
  prayerName,
  icon: Icon,
  iconColor,
  rakat,
  isShortened,
  hasBorder = true,
}: PrayerAdjustmentRowProps) => {
  return (
    <View
      className={`flex-row items-center justify-between p-4 ${
        hasBorder ? 'border-b border-surface-variant' : ''
      }`}
    >
      <View className="flex-row items-center gap-3">
        <Icon size={20} color={iconColor} />
        <Text className="font-bold text-content-primary dark:text-dark-content-primary">
          {prayerName}
        </Text>
      </View>
      <View className="flex-row items-center gap-4">
        <Text className="text-small font-medium text-content-secondary">{rakat}</Text>
        <View
          className={`px-2 py-0.5 rounded-full ${
            isShortened
              ? 'bg-semantic-success/20'
              : 'bg-surface-variant dark:bg-dark-surface-variant'
          }`}
        >
          <Text
            className={`text-[12px] font-medium ${
              isShortened ? 'text-semantic-success' : 'text-content-secondary'
            }`}
          >
            {isShortened ? 'Shortened' : 'No change'}
          </Text>
        </View>
      </View>
    </View>
  );
};
