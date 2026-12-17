import React from 'react';
import { Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, type Href } from 'expo-router';
import { useT } from '../i18n';
import { colors } from '../theme';

export function HeaderMenu({ href }: { href: Href }) {
  const router = useRouter();
  const t = useT();
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={t('navigation.openMenu')} onPress={() => router.push(href)} style={{ padding: 10 }}>
      <Ionicons name="menu-outline" size={24} color={colors.text} />
    </Pressable>
  );
}

export function HeaderAccount() {
  const router = useRouter();
  const t = useT();
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={t('navigation.account')} onPress={() => router.push('/profile')} style={{ padding: 10 }}>
      <Ionicons name="person-circle-outline" size={25} color={colors.brand600} />
    </Pressable>
  );
}
