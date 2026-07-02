import { Text, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { usePreferencesStore } from '@/state/preferencesStore';

const initialModules = [
  'Qasr travel prayer guidance',
  'Qurbani eligibility',
  'Zakat calculator',
  'Warasat planner',
];

export function HomeScreen() {
  const { countryCode, currencyCode, madhhab } = usePreferencesStore();

  return (
    <Screen>
      <View className="gap-6">
        <View className="gap-2">
          <Text className="text-display font-bold text-content-primary">Deeni Rahbar</Text>
          <Text className="text-body text-content-secondary">
            A modular Islamic life-admin app for reminders, records, and reviewed calculation
            workflows.
          </Text>
          <Text className="text-small text-content-secondary">
            Home placeholder: this will become the personal dashboard for saved modules, due
            reminders, and recent activity.
          </Text>
        </View>

        <View className="gap-3 rounded-xl border border-line bg-surface p-lg">
          <Text className="text-caption font-semibold uppercase text-content-secondary">
            App Context
          </Text>
          <View className="gap-1">
            <Text className="text-body text-content-primary">Country: {countryCode}</Text>
            <Text className="text-body text-content-primary">Currency: {currencyCode}</Text>
            <Text className="text-body capitalize text-content-primary">
              Madhhab: {madhhab.replace('_', ' ')}
            </Text>
          </View>
        </View>

        <View className="gap-3">
          <Text className="text-h3 font-bold text-content-primary">Module roadmap</Text>
          <Text className="text-small text-content-secondary">
            Placeholder cards for the first module set are shown below.
          </Text>
          {initialModules.map(module => (
            <View key={module} className="rounded-xl border border-line bg-surface p-lg">
              <Text className="font-semibold text-content-primary">{module}</Text>
            </View>
          ))}
        </View>
      </View>
    </Screen>
  );
}
