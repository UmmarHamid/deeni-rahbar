import { Link } from 'expo-router';
import {
  Bell,
  Calculator,
  Compass,
  HandHeart,
  Scale,
  Sparkles,
  UserCircle,
} from 'lucide-react-native';
import { Pressable, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { Screen } from '@/components/Screen';
import { tokens } from '@/theme';

interface ModuleCardProps {
  title: string;
  subtitle: string;
  icon: React.ElementType;
  href: any; // Using any to avoid strict typed routing errors for routes that don't exist yet
}

function SoftModuleCard({ title, subtitle, icon: Icon, href }: ModuleCardProps) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  return (
    <Link href={href} asChild>
      <Pressable
        onPressIn={() => {
          // eslint-disable-next-line react-hooks/immutability
          scale.value = withTiming(0.96, { duration: 150 });
        }}
        onPressOut={() => {
          // eslint-disable-next-line react-hooks/immutability
          scale.value = withTiming(1, { duration: 150 });
        }}
        className="mb-4 w-[48%]"
      >
        <Animated.View
          style={[
            animatedStyle,
            {
              backgroundColor: tokens.colors.light.bgSurface,
              borderColor: tokens.colors.light.borderDefault,
              borderWidth: 1,
              borderRadius: tokens.radius.xl,
              padding: tokens.spacing.lg,
              alignItems: 'center',
              justifyContent: 'center',
              gap: 12,
              ...tokens.elevation.level2.native,
            },
          ]}
        >
          <View className="h-12 w-12 items-center justify-center rounded-full bg-main">
            <Icon color={tokens.colors.primary.deepTeal} size={24} />
          </View>
          <View className="items-center">
            <Text className="text-h3 font-bold text-content-primary">{title}</Text>
            <Text className="text-small text-content-secondary">({subtitle})</Text>
          </View>
        </Animated.View>
      </Pressable>
    </Link>
  );
}

export function HomeScreen() {
  return (
    <Screen>
      <View className="gap-8">
        {/* Header */}
        <View className="flex-row items-center justify-between pt-4">
          <View className="flex-row items-center gap-3">
            <View className="h-12 w-12 items-center justify-center rounded-full border border-line bg-surface">
              <UserCircle color={tokens.colors.primary.deepTeal} size={24} />
            </View>
            <Text className="text-h2 font-bold text-primary-deep-teal">Noor</Text>
          </View>
          <Pressable className="h-10 w-10 items-center justify-center rounded-full">
            <Bell color={tokens.colors.primary.deepTeal} size={24} />
          </Pressable>
        </View>

        {/* Greeting */}
        <View className="gap-1">
          <Text className="text-h1 font-bold text-primary-deep-teal">Assalamu Alaikum, User</Text>
          <Text className="text-body text-content-secondary">
            Which utility would you like to use today?
          </Text>
        </View>

        {/* Modules Grid */}
        <View className="flex-row flex-wrap justify-between">
          <SoftModuleCard title="Qasr" subtitle="Travel" icon={Compass} href="/qasr" />
          <SoftModuleCard title="Zakat" subtitle="Calculator" icon={Calculator} href="/zakat" />
          <SoftModuleCard title="Warasat" subtitle="Inheritance" icon={Scale} href="/warasat" />
          <SoftModuleCard title="Qurbani" subtitle="Services" icon={HandHeart} href="/qurbani" />
        </View>

        {/* Verse of the Day */}
        <View
          style={{
            backgroundColor: '#F4F7F5', // Very soft sage tint
            borderColor: '#E6EFE8',
            borderWidth: 1,
            borderRadius: tokens.radius.xl,
            padding: tokens.spacing.xl,
            gap: 16,
            ...tokens.elevation.level1.native,
          }}
        >
          <View className="flex-row items-center gap-2">
            <Sparkles color={tokens.colors.primary.sageGreen} size={18} />
            <Text
              style={{ color: tokens.colors.primary.sageGreen }}
              className="text-caption font-bold uppercase tracking-widest"
            >
              Verse of the day
            </Text>
          </View>
          <Text className="text-h3 italic leading-relaxed text-content-primary">
            "So remember Me; I will remember you. And be grateful to Me and do not deny Me."
          </Text>
          <Text className="text-body text-content-secondary">— Quran 2:152</Text>
        </View>
      </View>
    </Screen>
  );
}
