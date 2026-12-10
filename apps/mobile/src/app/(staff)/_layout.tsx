import React from 'react';
import { Tabs } from 'expo-router';
import { HeaderAccount, HeaderMenu } from '../../components/HeaderActions';
import { PropertyTitle } from '../../components/PropertyTitle';
import { useT } from '../../i18n';
import { tabIcon as icon } from '../../components/tabIcon';
import { colors } from '../../theme';

export default function StaffTabs() {
  const t = useT();

  return (
    <Tabs
      screenOptions={{
        headerTitle: () => <PropertyTitle />,
        headerLeft: () => <HeaderMenu href="/staff-menu" />,
        headerRight: () => <HeaderAccount />,
        headerStyle: { backgroundColor: colors.surface },
        tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border },
        tabBarActiveTintColor: colors.brand600,
        tabBarInactiveTintColor: colors.textFaint,
        tabBarLabelStyle: { fontWeight: '600', fontSize: 11 },
      }}
    >
      <Tabs.Screen name="dashboard" options={{ title: t('tab.dashboard'), tabBarIcon: icon('grid-outline', 'grid') }} />
      <Tabs.Screen name="rooms" options={{ title: t('tab.rooms'), tabBarIcon: icon('bed-outline', 'bed') }} />
      <Tabs.Screen name="tenants" options={{ title: t('tab.tenants'), tabBarIcon: icon('people-outline', 'people') }} />
      <Tabs.Screen name="rent" options={{ title: t('tab.rent'), tabBarIcon: icon('cash-outline', 'cash') }} />
      <Tabs.Screen name="maintenance" options={{ title: t('tab.tickets'), tabBarIcon: icon('construct-outline', 'construct') }} />
      <Tabs.Screen name="portfolio" options={{ title: t('tab.portfolio'), href: null }} />
      <Tabs.Screen name="more" options={{ title: t('tab.more'), href: null }} />
    </Tabs>
  );
}
