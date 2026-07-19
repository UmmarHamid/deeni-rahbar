import { Link, Stack } from 'expo-router';
import { Text, View } from 'react-native';

import { Screen } from '@/components/Screen';

const NotFoundScreen = () => {
  return (
    <>
      <Stack.Screen options={{ title: 'Not Found' }} />
      <Screen scroll={false}>
        <View className="flex-1 justify-center gap-4">
          <Text className="text-h1 font-bold text-content-primary dark:text-dark-content-primary">
            Screen not found
          </Text>
          <Text className="text-body text-content-secondary">
            This route is not part of the Deeni Rahbar app shell yet.
          </Text>
          <Link href="/" className="mt-2">
            <Text className="text-body font-semibold text-primary-deep-teal">Return home</Text>
          </Link>
        </View>
      </Screen>
    </>
  );
};

export default NotFoundScreen;
