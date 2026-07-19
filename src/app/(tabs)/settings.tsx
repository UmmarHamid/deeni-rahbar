import { Text, View } from 'react-native';
import { Screen } from '@/components/Screen';

const SettingsScreen = () => {
  return (
    <Screen>
      <View className="flex-1 items-center justify-center">
        <Text className="text-h3 font-bold text-content-primary dark:text-dark-content-primary">
          Settings
        </Text>
      </View>
    </Screen>
  );
};

export default SettingsScreen;
