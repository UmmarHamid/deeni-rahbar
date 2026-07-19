import { useState } from 'react';
import { Modal, Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export const MADHHAB_OPTIONS = [
  { label: "Shafi'i", value: 'shafii' },
  { label: 'Hanafi', value: 'hanafi' },
  { label: 'Maliki', value: 'maliki' },
  { label: 'Hanbali', value: 'hanbali' },
] as const;

export type MadhhabSelectorSheetProps = {
  visible: boolean;
  selectedMadhhab: string;
  onSelect: (madhhab: string) => void;
  onClose: () => void;
  title?: string;
  description?: string;
  actionLabel?: string;
  showActions?: boolean;
};

export const MadhhabSelectorSheet = ({
  visible,
  selectedMadhhab,
  onSelect,
  onClose,
  title = 'Select School of Thought',
  description,
  actionLabel = 'Select',
  showActions = false,
}: MadhhabSelectorSheetProps) => {
  const insets = useSafeAreaInsets();
  const [tempValue, setTempValue] = useState(selectedMadhhab);

  const handleConfirm = () => {
    onSelect(tempValue);
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={onClose}
      onShow={() => setTempValue(selectedMadhhab)}
    >
      <View className="flex-1 justify-end bg-black/50">
        <Pressable className="absolute inset-0" onPress={onClose} />
        <View
          className="rounded-t-[24px] bg-surface px-5 pt-6 shadow-md dark:bg-dark-surface"
          style={{ paddingBottom: Math.max(insets.bottom, 24) }}
        >
          <View className="mb-6 items-center">
            <View className="mb-6 h-1.5 w-12 rounded-full bg-surface-variant dark:bg-dark-surface-variant" />
            <Text className="mb-2 text-center text-h2 font-bold text-content-primary dark:text-dark-content-primary">
              {title}
            </Text>
            {description && (
              <Text className="text-center text-body text-content-secondary dark:text-dark-content-secondary">
                {description}
              </Text>
            )}
          </View>

          <View className="mb-8 gap-3">
            {MADHHAB_OPTIONS.map(option => {
              // For QasrResultScreen, the value is Title Case strings like "Hanafi",
              // but in our schema it's "hanafi". We can support both by comparing lowercase.
              const isSelected =
                (showActions ? tempValue : selectedMadhhab)?.toLowerCase() ===
                  option.value.toLowerCase() ||
                (showActions ? tempValue : selectedMadhhab)?.toLowerCase() ===
                  option.label.toLowerCase();

              return (
                <Pressable
                  key={option.value}
                  onPress={() => {
                    // Always set temp value just in case
                    setTempValue(option.value);
                    if (!showActions) {
                      onSelect(option.value);
                      onClose();
                    }
                  }}
                  className={`flex-row items-center justify-between rounded-xl border p-4 ${
                    isSelected
                      ? 'border-primary-deep-teal bg-primary-deep-teal/10'
                      : 'border-line bg-main dark:border-dark-line dark:bg-dark-main'
                  }`}
                >
                  <Text
                    className={`text-body font-medium ${
                      isSelected
                        ? 'text-primary-deep-teal'
                        : 'text-content-primary dark:text-dark-content-primary'
                    }`}
                  >
                    {option.label}
                  </Text>
                  <View
                    className={`h-5 w-5 items-center justify-center rounded-full border-2 ${
                      isSelected ? 'border-primary-deep-teal' : 'border-content-secondary'
                    }`}
                  >
                    {isSelected && (
                      <View className="h-2.5 w-2.5 rounded-full bg-primary-deep-teal" />
                    )}
                  </View>
                </Pressable>
              );
            })}
          </View>

          {showActions && (
            <View className="mt-4 flex-row gap-3">
              <Pressable
                onPress={onClose}
                className="min-h-12 flex-1 items-center justify-center rounded-lg border border-line bg-surface dark:border-dark-line dark:bg-dark-surface"
              >
                <Text className="font-semibold text-content-primary dark:text-dark-content-primary">
                  Cancel
                </Text>
              </Pressable>
              <Pressable
                onPress={handleConfirm}
                className="min-h-12 flex-1 items-center justify-center rounded-lg bg-primary-deep-teal shadow-sm"
              >
                <Text className="font-semibold text-white">{actionLabel}</Text>
              </Pressable>
            </View>
          )}
        </View>
      </View>
    </Modal>
  );
};
