import { Link, Slot, usePathname } from 'expo-router';
import { Home, Settings } from 'lucide-react-native';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColorScheme } from 'nativewind';

import { tokens } from '@/theme';

const tabs = [
  {
    href: '/',
    icon: Home,
    label: 'Home',
    match: (pathname: string) => pathname === '/',
  },
  {
    href: '/settings',
    icon: Settings,
    label: 'Settings',
    match: (pathname: string) => pathname.startsWith('/settings'),
  },
] as const;

const TabLayout = () => {
  const pathname = usePathname();
  const insets = useSafeAreaInsets();
  const { colorScheme } = useColorScheme();

  return (
    <View className="min-h-full flex-1 bg-main dark:bg-dark-main">
      <Slot />

      <View
        className="absolute bottom-0 left-0 right-0 z-[300] items-center"
        style={{ paddingBottom: Math.max(insets.bottom, 24) }}
        pointerEvents="box-none"
      >
        <View
          className="h-16 w-[65%] min-w-[240px] flex-row items-center justify-between rounded-full border border-line bg-surface px-2 dark:border-dark-line dark:bg-dark-surface"
          style={tokens.elevation.level3.native}
        >
          {tabs.map(tab => {
            const isActive = tab.match(pathname);
            const color = isActive
              ? tokens.colors.primary.deepTeal
              : colorScheme === 'dark'
                ? tokens.colors.dark.textSecondary
                : tokens.colors.light.textSecondary;
            const Icon = tab.icon;

            return (
              <Link key={tab.href} href={tab.href} asChild>
                <Pressable className="h-full flex-1 items-center justify-center">
                  <View
                    className={`flex-col items-center justify-center gap-1 rounded-full px-6 py-1.5 `}
                  >
                    <Icon color={color} size={20} fontWeight={'600'} />
                    <Text className="text-[10px] font-semibold" style={{ color }}>
                      {tab.label}
                    </Text>
                  </View>
                </Pressable>
              </Link>
            );
          })}
        </View>
      </View>
    </View>
  );
};

export default TabLayout;
