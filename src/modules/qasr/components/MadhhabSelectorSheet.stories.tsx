import React, { useEffect, useRef, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { BottomSheetModal, BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import type { Meta, StoryObj } from '@storybook/react-native';

import {
  MADHHAB_OPTIONS,
  MadhhabSelectorSheet,
  type MadhhabSelectorSheetProps,
} from './MadhhabSelectorSheet';

const SheetStoryWrapper = (props: MadhhabSelectorSheetProps & { autoOpen?: boolean }) => {
  const sheetRef = useRef<BottomSheetModal>(null);
  const [selected, setSelected] = useState(props.selectedMadhhab || 'hanafi');

  useEffect(() => {
    if (props.autoOpen) {
      const timer = setTimeout(() => {
        sheetRef.current?.present();
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [props.autoOpen]);

  const selectedLabel = MADHHAB_OPTIONS.find(m => m.value === selected)?.label || selected;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <BottomSheetModalProvider>
        <View className="flex-1 items-center justify-center bg-surface p-6 dark:bg-dark-surface">
          <Text className="mb-2 text-center text-h2 font-bold text-content-primary dark:text-dark-content-primary">
            Madhhab Selector Story
          </Text>
          <Text className="mb-6 text-center text-caption text-content-secondary dark:text-dark-content-secondary">
            Currently Selected: {selectedLabel}
          </Text>

          <Pressable
            className="h-12 items-center justify-center rounded-xl bg-primary-deep-teal px-6 shadow-sm active:opacity-80"
            onPress={() => sheetRef.current?.present()}
          >
            <Text className="font-semibold text-white">Open School of Thought Sheet</Text>
          </Pressable>

          <MadhhabSelectorSheet
            {...props}
            ref={sheetRef}
            selectedMadhhab={selected}
            onSelect={madhhab => {
              setSelected(madhhab);
              props.onSelect?.(madhhab);
            }}
          />
        </View>
      </BottomSheetModalProvider>
    </GestureHandlerRootView>
  );
};

const meta = {
  title: 'Qasr/MadhhabSelectorSheet',
  component: MadhhabSelectorSheet,
  tags: ['autodocs'],
  args: {
    selectedMadhhab: 'hanafi',
    onSelect: () => {},
  },
} satisfies Meta<typeof MadhhabSelectorSheet>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: args => <SheetStoryWrapper {...args} autoOpen={true} />,
  args: {
    selectedMadhhab: 'hanafi',
    title: 'Select School of Thought',
    showActions: false,
  },
};

export const WithActionButtons: Story = {
  render: args => <SheetStoryWrapper {...args} autoOpen={true} />,
  args: {
    selectedMadhhab: 'shafii',
    title: 'Change School of Thought',
    description: 'Adjust your school of thought to see different eligibility criteria.',
    actionLabel: 'Apply Changes',
    showActions: true,
  },
};
