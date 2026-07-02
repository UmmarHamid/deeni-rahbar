import { PropsWithChildren } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { tokens } from '@/theme';

type ScreenProps = PropsWithChildren<{
  scroll?: boolean;
}>;

export function Screen({ children, scroll = true }: ScreenProps) {
  if (!scroll) {
    return (
      <SafeAreaView className="flex-1 bg-main" style={styles.safeArea}>
        <View className="flex-1 px-5 py-4" style={styles.fixedContent}>
          {children}
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-main" style={styles.safeArea}>
      <ScrollView
        contentContainerClassName="px-5 py-4 pb-28"
        contentContainerStyle={styles.scrollContent}
        style={styles.scroll}
      >
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: tokens.colors.light.bgMain,
  },
  fixedContent: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  scroll: {
    flex: 1,
    backgroundColor: tokens.colors.light.bgMain,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 96,
  },
});
