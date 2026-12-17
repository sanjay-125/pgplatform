import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../auth/AuthContext';
import { ErrorBanner } from '../components/common';
import { Button, Field, Txt } from '../components/ui';
import { useAction } from '../hooks/useAction';
import { useT } from '../i18n';
import { colors, spacing } from '../theme';

type Role = 'tenant' | 'admin' | 'superadmin';

export default function SignIn() {
  const { signIn } = useAuth();
  const t = useT();
  const [role, setRole] = useState<Role>('tenant');
  const [showForm, setShowForm] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [touched, setTouched] = useState(false);
  const { run, loading, error } = useAction(signIn);
  const roles: { id: Role; title: string; tag: string; description: string; icon: React.ComponentProps<typeof Ionicons>['name'] }[] = [
    { id: 'tenant', title: t('signin.tenant'), tag: t('signin.tenantTag'), description: t('signin.tenantDescription'), icon: 'person-outline' },
    { id: 'admin', title: t('signin.adminRole'), tag: t('signin.adminTag'), description: t('signin.adminDescription'), icon: 'settings-outline' },
    { id: 'superadmin', title: t('signin.superadmin'), tag: t('signin.superadminTag'), description: t('signin.superadminDescription'), icon: 'business-outline' },
  ];
  const selected = roles.find((item) => item.id === role)!;

  const emailError = touched && !email.trim() ? t('signin.emailRequired') : null;
  const passwordError = touched && !password ? t('signin.passwordRequired') : null;

  const submit = () => {
    setTouched(true);
    if (!email.trim() || !password) return;
    run(email, password);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          {!showForm ? (
            <>
              <View style={styles.welcome}>
                <Txt variant="title" style={styles.welcomeTitle}>{t('signin.welcome')}</Txt>
                <View style={styles.tagline}>
                  <Ionicons name="sparkles-outline" size={14} color={colors.heroAccent} />
                  <Txt style={styles.taglineText}>{t('signin.welcomeTagline')}</Txt>
                </View>
              </View>
              <View style={styles.panel}>
                <View>
                  <Txt variant="heading">{t('signin.choose')}</Txt>
                  <Txt variant="caption">{t('signin.chooseHint')}</Txt>
                </View>
                <View style={styles.roleRow} accessibilityRole="tablist">
                  {roles.map((item) => {
                    const active = role === item.id;
                    return (
                      <Pressable
                        key={item.id}
                        accessibilityRole="tab"
                        accessibilityLabel={item.title}
                        accessibilityState={{ selected: active }}
                        onPress={() => setRole(item.id)}
                        style={[styles.role, active && styles.roleActive]}
                      >
                        <View style={[styles.roleIcon, active && styles.roleIconActive]}>
                          <Ionicons name={item.icon} size={19} color={active ? '#fff' : colors.textMuted} />
                        </View>
                        <Txt style={styles.roleTitle}>{item.title}</Txt>
                        <Txt variant="caption" style={styles.roleTag}>{item.tag}</Txt>
                      </Pressable>
                    );
                  })}
                </View>
                <View style={styles.details}>
                  <View style={styles.detailsHeading}>
                    <View style={styles.detailIcon}><Ionicons name={selected.icon} size={19} color={colors.brand700} /></View>
                    <View style={{ flex: 1 }}>
                      <Txt variant="heading">{t('signin.portal', { role: selected.title })}</Txt>
                      <Txt variant="caption">{selected.description}</Txt>
                    </View>
                  </View>
                  <Button title={t('signin.signInAs', { role: selected.title })} icon="arrow-forward" onPress={() => setShowForm(true)} />
                  {role === 'tenant' ? (
                    <Link href="/apply" style={styles.signupLink}>{t('signin.apply')}</Link>
                  ) : role === 'admin' ? (
                    <Link href="/admin-signup" style={styles.signupLink}>{t('signin.admin')}</Link>
                  ) : (
                    <Txt variant="caption" style={{ textAlign: 'center' }}>{t('signin.superadminHint')}</Txt>
                  )}
                </View>
              </View>
            </>
          ) : (
            <>
              <Button title={t('signin.back')} icon="arrow-back" variant="ghost" onPress={() => setShowForm(false)} style={styles.back} />
              <View style={styles.panel}>
                <View style={styles.detailsHeading}>
                  <View style={styles.detailIcon}><Ionicons name={selected.icon} size={20} color={colors.brand700} /></View>
                  <View style={{ flex: 1 }}>
                    <Txt variant="caption" style={{ color: colors.brand700, fontWeight: '800' }}>{t('signin.account', { role: selected.title }).toUpperCase()}</Txt>
                    <Txt variant="heading">{t('signin.title')}</Txt>
                    <Txt variant="caption">{selected.description}</Txt>
                  </View>
                </View>
                <ErrorBanner message={error} />
                <Field
                  label={t('signin.email')}
                  value={email}
                  onChangeText={setEmail}
                  error={emailError}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoComplete="email"
                  textContentType="username"
                  returnKeyType="next"
                  placeholder={t('signin.emailPlaceholder')}
                />
                <Field
                  label={t('signin.password')}
                  value={password}
                  onChangeText={setPassword}
                  error={passwordError}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                  autoComplete="current-password"
                  textContentType="password"
                  returnKeyType="go"
                  onSubmitEditing={submit}
                  placeholder={t('signin.passwordPlaceholder')}
                />
                <Button title={t(showPassword ? 'signin.hidePassword' : 'signin.showPassword')} variant="ghost" small onPress={() => setShowPassword((value) => !value)} />
                <Button title={t('signin.submit')} icon="arrow-forward" onPress={submit} loading={loading} />
                <Link href="/forgot-password" style={styles.textLink}>{t('signin.forgot')}</Link>
                <Txt variant="caption" style={{ textAlign: 'center' }}>{t('signin.roleHint')}</Txt>
              </View>
            </>
          )}
          <Txt variant="caption" style={styles.footer}>A Product From PinnacleStride</Txt>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.heroEnd, backgroundImage: `linear-gradient(135deg, ${colors.heroEnd}, ${colors.heroStart})` },
  content: { padding: spacing.lg, gap: spacing.lg, flexGrow: 1, justifyContent: 'center' },
  welcome: { alignItems: 'center', gap: spacing.sm, marginBottom: spacing.xl },
  welcomeTitle: { color: '#fff', textAlign: 'center' },
  tagline: { flexDirection: 'row', alignItems: 'center', gap: 6, borderRadius: 16, borderWidth: 1,   borderColor: colors.heroBorder, paddingHorizontal: 10, paddingVertical: 6 },
    taglineText: { color: colors.heroAccent, fontSize: 10, fontWeight: '700', flexShrink: 1 },
  panel: { backgroundColor: colors.surface, borderRadius: 24, padding: spacing.lg, gap: spacing.md },
  roleRow: { flexDirection: 'row', gap: spacing.sm },
  role: { flex: 1, minHeight: 105, alignItems: 'center', justifyContent: 'center', borderRadius: 16, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.bg, padding: 6, gap: 4 },
  roleActive: { borderColor: colors.brand600, backgroundColor: colors.brand50 },
  roleIcon: { width: 36, height: 36, borderRadius: 12, backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center' },
  roleIconActive: { backgroundColor: colors.brand600 },
  roleTitle: { fontSize: 11, fontWeight: '800', textAlign: 'center' },
  roleTag: { fontSize: 9, textAlign: 'center' },
  details: { backgroundColor: colors.bg, borderWidth: 1, borderColor: colors.border, borderRadius: 16, padding: spacing.md, gap: spacing.md },
  detailsHeading: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  detailIcon: { width: 40, height: 40, borderRadius: 12, backgroundColor: colors.brand100, alignItems: 'center', justifyContent: 'center' },
  signupLink: { color: colors.brand700, fontWeight: '700', textAlign: 'center', fontSize: 13, paddingVertical: 12 },
  textLink: { color: colors.brand700, fontWeight: '700', textAlign: 'center', paddingVertical: 8 },
  back: { alignSelf: 'flex-start', borderColor: colors.brand500, backgroundColor: colors.brand100 },
  footer: { color: '#94a3b8', textAlign: 'center', marginTop: spacing.lg },
});
