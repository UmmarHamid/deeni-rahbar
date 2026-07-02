import { Text, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { qasrCopy } from '@/modules/qasr/constants/copy';
import { QasrEligibilityForm } from '@/modules/qasr/forms/QasrEligibilityForm';

export function QasrScreen() {
  return (
    <Screen>
      <View className="gap-5">
        <View className="gap-2">
          <Text className="text-h2 font-bold text-content-primary">{qasrCopy.title}</Text>
          <Text className="text-body text-content-secondary">{qasrCopy.description}</Text>
          <Text className="text-small text-content-secondary">
            Uk-34: Module placeholder: this screen is wired through the new module structure and
            will be expanded after methodology review.
          </Text>
        </View>

        <QasrEligibilityForm />

        <Text className="text-small text-content-secondary">{qasrCopy.disclaimer}</Text>
      </View>
    </Screen>
  );
}
