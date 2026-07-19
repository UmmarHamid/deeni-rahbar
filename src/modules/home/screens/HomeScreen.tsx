import { useState, useMemo } from 'react';
import { Link } from 'expo-router';
import { Calculator, Compass, HandHeart, Scale, Search, UserCircle } from 'lucide-react-native';
import { Pressable, Text, TextInput, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { Screen } from '@/components/Screen';
import { tokens } from '@/theme';

interface ModuleCardProps {
  title: string;
  subtitle: string;
  icon: React.ElementType;
  href: any; // Using any to avoid strict typed routing errors for routes that don't exist yet
}

const SoftModuleCard = ({ title, subtitle, icon: Icon, href }: ModuleCardProps) => {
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
          className="bg-surface dark:bg-dark-surface"
          style={[
            animatedStyle,
            {
              borderRadius: 20,
              padding: tokens.spacing.md,
              alignItems: 'flex-start',
              gap: tokens.spacing.md,
              ...tokens.elevation.level1.native,
            },
          ]}
        >
          <View className="h-12 w-12 items-center justify-center rounded-full bg-surface-variant dark:bg-dark-surface-variant">
            <Icon color={tokens.colors.primary.deepTeal} size={24} />
          </View>
          <View>
            <Text className="text-[18px] font-semibold text-content-primary dark:text-dark-content-primary mb-1">
              {title}
            </Text>
            <Text
              className="text-small text-content-secondary dark:text-dark-content-secondary"
              numberOfLines={2}
            >
              {subtitle}
            </Text>
          </View>
        </Animated.View>
      </Pressable>
    </Link>
  );
};

const MODULES = [
  {
    title: 'Qasr Prayer',
    subtitle: 'Check eligibility for shortened prayers',
    icon: Compass,
    href: '/qasr',
  },
  {
    title: 'Zakat Calculator',
    subtitle: 'Calculate your wealth & Zakat',
    icon: Calculator,
    href: '/zakat',
  },
  {
    title: 'Qurbani Guide',
    subtitle: 'Complete guide for sacrifice',
    icon: HandHeart,
    href: '/qurbani',
  },
  {
    title: 'Warasat Calc',
    subtitle: 'Inheritance share calculator',
    icon: Scale,
    href: '/warasat',
  },
];

export const HomeScreen = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredModules = useMemo(() => {
    if (!searchQuery.trim()) return MODULES;

    const query = searchQuery.toLowerCase();
    return MODULES.filter(
      mod => mod.title.toLowerCase().includes(query) || mod.subtitle.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  return (
    <Screen>
      <View className="gap-6 pt-2">
        {/* Header */}
        <View className="flex-row items-center gap-3">
          <View className="h-10 w-10 items-center justify-center rounded-full border border-line bg-surface overflow-hidden dark:border-dark-line dark:bg-dark-surface">
            <UserCircle color={tokens.colors.primary.deepTeal} size={24} />
          </View>
          <Text className="text-h2 font-bold text-primary-deep-teal tracking-tight">
            Deeni Rehbar
          </Text>
        </View>

        {/* Search Bar */}
        <View className="relative w-full">
          <View className="absolute inset-y-0 left-0 pl-4 z-10 items-center justify-center pointer-events-none">
            <Search color={tokens.colors.light.textSecondary} size={20} />
          </View>
          <TextInput
            className="w-full h-14 pl-12 pr-4 bg-surface-variant border border-line rounded-xl text-body text-content-primary dark:bg-dark-surface-variant dark:border-dark-line dark:text-dark-content-primary"
            placeholder="Search features, Duas, etc."
            placeholderTextColor={tokens.colors.light.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Modules Grid */}
        <View className="flex-row flex-wrap justify-between">
          {filteredModules.length > 0 ? (
            filteredModules.map(mod => (
              <SoftModuleCard
                key={mod.href}
                title={mod.title}
                subtitle={mod.subtitle}
                icon={mod.icon}
                href={mod.href}
              />
            ))
          ) : (
            <View className="w-full py-12 items-center justify-center opacity-60">
              <Search color={tokens.colors.light.textSecondary} size={32} />
              <Text className="text-content-secondary dark:text-dark-content-secondary mt-4 font-medium">
                No features found
              </Text>
            </View>
          )}
        </View>
      </View>
    </Screen>
  );
};
