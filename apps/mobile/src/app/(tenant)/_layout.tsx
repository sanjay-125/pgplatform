import React from 'react';
import { Tabs } from 'expo-router';
import { HeaderAccount, HeaderMenu } from '../../components/HeaderActions';
import { tabIcon as icon } from '../../components/tabIcon';
import { useT } from '../../i18n';
import { colors } from '../../theme';

export default function TenantTabs() {
  const t = useT();
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: colors.surface },
        headerTitle: 'StayDesk',
        headerLeft: () => <HeaderMenu href="/tenant-menu" />,
        headerRight: () => <HeaderAccount />,
        headerTitleStyle: { fontWeight: '700', color: colors.text },
        tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border },
        tabBarActiveTintColor: colors.brand600,
        tabBarInactiveTintColor: colors.textFaint,
        tabBarLabelStyle: { fontWeight: '600', fontSize: 11 },
      }}
    >
      <Tabs.Screen name="home" options={{ title: t('tab.dashboard'), tabBarIcon: icon('home-outline', 'home') }} />
      <Tabs.Screen name="tickets" options={{ title: t('tab.tickets'), tabBarIcon: icon('construct-outline', 'construct') }} />
      <Tabs.Screen name="payments" options={{ title: t('tab.paymentHistory'), tabBarIcon: icon('card-outline', 'card') }} />
      <Tabs.Screen name="requests" options={{ title: t('tab.requests'), tabBarIcon: icon('clipboard-outline', 'clipboard') }} />
      <Tabs.Screen name="notices" options={{ title: t('tab.notices'), tabBarIcon: icon('megaphone-outline', 'megaphone') }} />
      <Tabs.Screen name="more" options={{ title: t('tab.more'), href: null }} />
    </Tabs>
  );
}
