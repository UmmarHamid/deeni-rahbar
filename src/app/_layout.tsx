import { useFonts } from 'expo-font';
import { Slot, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useState } from 'react';
import { useColorScheme, View } from 'react-native';
import '@/styles/global.css';
import 'react-native-reanimated';

import { AppProviders } from '@/providers/AppProviders';
import { navigationThemes } from '@/theme';
import { AnimatedSplashScreen } from '@/components/AnimatedSplashScreen';

export {
  // Catch any errors thrown by the Layout component.
  ErrorBoundary,
} from 'expo-router';

export const unstable_settings = {
  initialRouteName: '(tabs)',
};

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  const [splashAnimationComplete, setSplashAnimationComplete] = useState(false);

  // Expo Router uses Error Boundaries to catch errors in the navigation tree.
  useEffect(() => {
    if (error) throw error;
  }, [error]);

  useEffect(() => {
    if (loaded) {
      // Hide native splash screen quickly, hand off to our animated one
      SplashScreen.hideAsync().then(() => {
        // Let the custom splash screen display for 2.5 seconds
        setTimeout(() => {
          setSplashAnimationComplete(true);
        }, 2500);
      });
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return (
    <View style={{ flex: 1 }}>
      <RootLayoutNav />
      {!splashAnimationComplete && <AnimatedSplashScreen />}
    </View>
  );
}

function RootLayoutNav() {
  const colorScheme = useColorScheme();

  return (
    <AppProviders>
      <ThemeProvider
        value={colorScheme === 'dark' ? navigationThemes.dark : navigationThemes.light}
      >
        <Slot />
      </ThemeProvider>
    </AppProviders>
  );
}
