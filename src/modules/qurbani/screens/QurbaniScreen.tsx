import { Text, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { qurbaniCopy } from '@/modules/qurbani/constants/copy';
import { QurbaniEligibilityForm } from '@/modules/qurbani/forms/QurbaniEligibilityForm';

export const QurbaniScreen = () => {
  return (
    <Screen>
      <View className="gap-5">
        <View className="gap-2">
          <Text className="text-h2 font-bold text-content-primary dark:text-dark-content-primary">
            {qurbaniCopy.title}
          </Text>
          <Text className="text-body text-content-secondary dark:text-dark-content-secondary">
            {qurbaniCopy.description}
          </Text>
        </View>

        <QurbaniEligibilityForm />

        <Text className="text-small text-content-secondary dark:text-dark-content-secondary">
          {qurbaniCopy.disclaimer}
        </Text>
      </View>
    </Screen>
  );
};
