import { Link, usePathname } from 'expo-router';
import { CalendarDays, Home } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { HomeScreen } from '@/modules/home/screens/HomeScreen';
import { QasrScreen } from '@/modules/qasr/screens/QasrScreen';
import { tokens } from '@/theme';

const tabs = [
  {
    href: '/',
    icon: Home,
    label: 'Home',
    match: (pathname: string) => pathname === '/',
  },
  {
    href: '/modules',
    icon: CalendarDays,
    label: 'Modules',
    match: (pathname: string) => pathname.startsWith('/modules'),
  },
] as const;

export default function TabLayout() {
  const pathname = usePathname();
  const isModulesRoute = pathname.startsWith('/modules');

  return (
    <View style={styles.shell}>
      <View style={styles.content}>{isModulesRoute ? <QasrScreen /> : <HomeScreen />}</View>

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
                <Icon color={color} size={24} />
                <Text style={[styles.tabLabel, { color }]}>{tab.label}</Text>
              </Pressable>
            </Link>
          );
        })}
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
  content: {
    flex: 1,
    backgroundColor: tokens.colors.light.bgMain,
  },
  tabBar: {
    minHeight: 72,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    borderWidth: 1,
    borderColor: tokens.colors.light.borderDefault,
    borderRadius: tokens.radius.xl,
    backgroundColor: tokens.colors.light.bgSurface,
    marginHorizontal: tokens.spacing.md,
    marginBottom: tokens.spacing.sm,
    paddingTop: 8,
    paddingBottom: 10,
    zIndex: tokens.zIndex.navigation,
    ...tokens.elevation.level4.native,
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  tabLabel: {
    fontSize: 12,
    fontWeight: '600',
  },
});
