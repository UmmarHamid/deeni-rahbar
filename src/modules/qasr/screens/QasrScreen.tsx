import { useRouter } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import {
  Image,
  Pressable,
  ScrollView,
  Text,
  View,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { QASR_CONTENT } from '@/modules/qasr/constants';
import { QasrEligibilityForm } from '@/modules/qasr/forms/QasrEligibilityForm';
import { tokens } from '@/theme';

export const QasrScreen = () => {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View className="flex-1 bg-main dark:bg-dark-main">
        {/* Custom Mobile Header */}
        <View
          className="z-50 flex-row items-center bg-main/80 px-4 pb-4 shadow-sm dark:bg-dark-main/80"
          style={{ paddingTop: Math.max(insets.top, 16) }}
        >
          <Pressable
            className="h-10 w-10 items-center justify-center rounded-full bg-surface-variant active:scale-95 dark:bg-dark-surface-variant"
            onPress={() => router.back()}
          >
            <ArrowLeft color={tokens.colors.primary.deepTeal} size={20} />
          </Pressable>
          <Text className="ml-3 text-h3 font-bold text-primary-deep-teal">Qasr Calculator</Text>
        </View>

        <ScrollView contentContainerClassName="pb-24" keyboardShouldPersistTaps="handled">
          {/* Hero Image Section */}
          <View className="px-4 pt-4">
            <View className="aspect-video w-full overflow-hidden rounded-[20px] border border-line bg-surface shadow-sm dark:border-dark-line">
              <Image
                source={{
                  uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCrosMOYMD4Dkmae9yy5cMqL8NIWuwZJ4Fz-5M2mnRQ7LB3SG1tGqKw7cE2sOH-SkEFkqh4wK5Vrf-ahIiegh75W2lCMhMtEd28hiKqKrs5iTwOlfBNaG6_-oMNZFUr5a7iZiLq8wq6nOW41PPlJSRUS7n22FBRomkhhxhUdvY7Sjt_Gla6LRWErKOGnRjQmL6L6X0OT_ifYgpQWK7J_8d6Ca7aZNLXTDpqyShuWS8913VfOQ51p-esupM9eNk312HKfz3Q75FoTQ8',
                }}
                className="h-full w-full"
                resizeMode="cover"
              />
            </View>
          </View>

          {/* Form Container */}
          <View className="px-4 pt-6">
            <QasrEligibilityForm />
            <Text className="mt-4 text-center text-caption text-content-secondary dark:text-dark-content-secondary">
              {QASR_CONTENT.disclaimer}
            </Text>
          </View>
        </ScrollView>
      </View>
    </KeyboardAvoidingView>
  );
};
