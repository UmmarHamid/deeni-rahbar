import { tokens } from '@/theme';
import { BottomSheetBackdrop, BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import { Check } from 'lucide-react-native';
import { forwardRef, useCallback, useEffect, useState } from 'react';
import { BackHandler, Pressable, Text, View, useColorScheme } from 'react-native';

export const MADHHAB_OPTIONS = [
  { label: "Shafi'i", value: 'shafii' },
  { label: 'Hanafi', value: 'hanafi' },
  { label: 'Maliki', value: 'maliki' },
  { label: 'Hanbali', value: 'hanbali' },
  { label: 'Salafi', value: 'salafi' },
] as const;

export type MadhhabSelectorSheetProps = {
  selectedMadhhab: string;
  onSelect: (madhhab: string) => void;
  title?: string;
  description?: string;
  actionLabel?: string;
  showActions?: boolean;
};

export const MadhhabSelectorSheet = forwardRef<BottomSheetModal, MadhhabSelectorSheetProps>(
  (
    {
      selectedMadhhab,
      onSelect,
      title = 'Select School of Thought',
      description,
      actionLabel = 'Select',
      showActions = false,
    },
    ref
  ) => {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';
    const [tempValue, setTempValue] = useState(selectedMadhhab);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
      if (!isOpen) return;
      const backAction = () => {
        if (ref && 'current' in ref && ref.current) {
          ref.current.dismiss();
        }
        return true;
      };
      const backHandler = BackHandler.addEventListener('hardwareBackPress', backAction);
      return () => backHandler.remove();
    }, [isOpen, ref]);

    const renderBackdrop = useCallback(
      (props: any) => (
        <BottomSheetBackdrop
          {...props}
          appearsOnIndex={0}
          disappearsOnIndex={-1}
          pressBehavior="close"
          style={[
            props.style,
            { backgroundColor: isDark ? 'rgba(0, 0, 0, 0.7)' : 'rgba(20, 27, 43, 0.4)' },
          ]}
        />
      ),
      [isDark]
    );

    const handleConfirm = () => {
      onSelect(tempValue);
      if (ref && 'current' in ref && ref.current) {
        ref.current.dismiss();
      }
    };

    const handleSelectOption = (value: string) => {
      if (showActions) {
        setTempValue(value);
      } else {
        onSelect(value);
        if (ref && 'current' in ref && ref.current) {
          ref.current.dismiss();
        }
      }
    };

    return (
      <BottomSheetModal
        ref={ref}
        enableDynamicSizing={true}
        backdropComponent={renderBackdrop}
        onChange={index => {
          setIsOpen(index >= 0);
          if (index === 0) setTempValue(selectedMadhhab);
        }}
        backgroundStyle={{
          backgroundColor: isDark ? tokens.colors.dark.bgSurface : tokens.colors.light.bgSurface,
          borderRadius: 24,
        }}
        handleIndicatorStyle={{
          backgroundColor: isDark
            ? tokens.colors.dark.borderDefault
            : tokens.colors.light.borderDefault,
          opacity: 0.5,
          width: 48,
          height: 6,
        }}
      >
        <BottomSheetView
          style={{ flex: 1 }}
          className="px-5 pt-2 pb-6 bg-surface dark:bg-dark-surface"
        >
          <View className="mb-6 items-center">
            <Text className="mb-2 text-center text-h2 font-bold text-content-primary dark:text-dark-content-primary">
              {title}
            </Text>
            {description && (
              <Text className="text-center text-body text-content-secondary dark:text-dark-content-secondary">
                {description}
              </Text>
            )}
          </View>

          <View className="mb-8 gap-3 flex-1">
            {MADHHAB_OPTIONS.map(option => {
              const isSelected =
                (showActions ? tempValue : selectedMadhhab)?.toLowerCase() ===
                  option.value.toLowerCase() ||
                (showActions ? tempValue : selectedMadhhab)?.toLowerCase() ===
                  option.label.toLowerCase();

              return (
                <Pressable
                  key={option.value}
                  onPress={() => handleSelectOption(option.value)}
                  className={`flex-row items-center justify-between rounded-xl border p-4 ${
                    isSelected
                      ? 'border-primary-deep-teal bg-primary-deep-teal/5'
                      : 'border-line bg-main dark:border-dark-line dark:bg-dark-main'
                  }`}
                >
                  <Text
                    className={`text-body ${
                      isSelected
                        ? 'font-bold text-primary-deep-teal'
                        : 'text-content-primary dark:text-dark-content-primary'
                    }`}
                  >
                    {option.label}
                  </Text>

                  <View
                    className={`h-6 w-6 items-center justify-center rounded-full border ${
                      isSelected
                        ? 'border-primary-deep-teal bg-primary-deep-teal'
                        : 'border-line dark:border-dark-line'
                    }`}
                  >
                    {isSelected && <Check color="white" size={14} />}
                  </View>
                </Pressable>
              );
            })}
          </View>

          {showActions && (
            <Pressable
              onPress={handleConfirm}
              className="w-full items-center justify-center rounded-full bg-primary-deep-teal py-4 mt-auto"
            >
              <Text className="font-semibold text-white">{actionLabel}</Text>
            </Pressable>
          )}
        </BottomSheetView>
      </BottomSheetModal>
    );
  }
);

MadhhabSelectorSheet.displayName = 'MadhhabSelectorSheet';
