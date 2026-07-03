import { Link, Slot, usePathname } from 'expo-router';
import { Home, Settings } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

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

export default function TabLayout() {
  const pathname = usePathname();
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.shell}>
      <Slot />

      <View style={[styles.tabBarContainer, { paddingBottom: Math.max(insets.bottom, 24) }]}>
        <View style={styles.tabBar}>
          {tabs.map(tab => {
            const isActive = tab.match(pathname);
            const color = isActive
              ? tokens.colors.primary.deepTeal
              : tokens.colors.light.textSecondary;
            const Icon = tab.icon;

            return (
              <Link key={tab.href} href={tab.href} asChild>
                <Pressable style={styles.tabButton}>
                  <View style={[styles.iconContainer, isActive && styles.activeIconContainer]}>
                    <Icon color={color} size={20} />
                    <Text style={[styles.tabLabel, { color }]}>{tab.label}</Text>
                  </View>
                </Pressable>
              </Link>
            );
          })}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  shell: {
    flex: 1,
    minHeight: '100%',
    backgroundColor: tokens.colors.light.bgMain,
  },
  tabBarContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
    pointerEvents: 'box-none',
    zIndex: tokens.zIndex.navigation,
  },
  tabBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '65%',
    minWidth: 240,
    height: 64,
    borderWidth: 1,
    borderColor: tokens.colors.light.borderDefault,
    borderRadius: 9999,
    backgroundColor: tokens.colors.light.bgSurface,
    paddingHorizontal: 8,
    ...tokens.elevation.level3.native,
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
  },
  iconContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 6,
    paddingHorizontal: 24,
    borderRadius: 9999,
    gap: 4,
  },
  activeIconContainer: {
    backgroundColor: '#E8F0E9', // Soft tint of sage green for active state
  },
  tabLabel: {
    fontSize: 10,
    fontWeight: '600',
  },
});
