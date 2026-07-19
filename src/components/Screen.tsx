import { PropsWithChildren } from 'react';
import { ScrollView, View, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type ScreenProps = PropsWithChildren<{
  scroll?: boolean;
}>;

export const Screen = ({ children, scroll = true }: ScreenProps) => {
  if (!scroll) {
    return (
      <SafeAreaView className="flex-1 bg-main dark:bg-dark-main">
        <View className="flex-1 px-5 py-4">{children}</View>
      </SafeAreaView>
    );
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <SafeAreaView className="flex-1 bg-main dark:bg-dark-main">
        <ScrollView
          contentContainerClassName="flex-grow px-5 pt-4 pb-24"
          className="flex-1 bg-main dark:bg-dark-main"
          keyboardShouldPersistTaps="handled"
        >
          {children}
        </ScrollView>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
};
