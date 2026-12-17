import React, { useState } from 'react';
import { useRouter } from 'expo-router';
import { useQueryClient } from '@tanstack/react-query';
import { useAuth } from '../../auth/AuthContext';
import { PaySheet } from '../../components/PaySheet';
import { Badge, BrandBanner, Button, Card, ErrorState, ProgressBar, Row, Screen, SectionHeader, SkeletonList, Txt } from '../../components/ui';
import { useNotices, useTenantPayments, useTenantStay } from '../../hooks/queries';
import { errorMessage } from '../../hooks/useAction';
import { formatDate, formatMoney, formatPeriod } from '../../lib/format';
import { colors, spacing } from '../../theme';

export default function TenantHome() {
  const router = useRouter();
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const stay = useTenantStay();
  const payments = useTenantPayments();
  const notices = useNotices(stay.data?.property_id);
  const [paying, setPaying] = useState(false);

  const s = stay.data;
  const pending = payments.data?.filter((p) => p.status === 'pending') ?? [];

  return (
    <Screen refreshing={stay.isRefetching} onRefresh={() => queryClient.invalidateQueries({ queryKey: ['tenant'] })}>
      <BrandBanner>
        <Txt variant="caption" style={{ color: colors.onHeroMuted, fontWeight: '700' }}>TENANT PORTAL</Txt>
        <Txt variant="title" style={{ color: '#fff' }}>Welcome, {user?.name.split(' ')[0]}</Txt>
        <Txt style={{ color: colors.onHeroMuted }}>Your stay, payments and requests in one place.</Txt>
        <Row style={{ flexWrap: 'wrap' }}>
          <Button title="Raise ticket" icon="construct-outline" small onPress={() => router.navigate({ pathname: '/(tenant)/tickets', params: { create: '1' } })} />
          <Button title="Tenant requests" icon="clipboard-outline" small onPress={() => router.navigate({ pathname: '/(tenant)/requests', params: { create: '1' } })} />
        </Row>
      </BrandBanner>

      {stay.isPending ? (
        <SkeletonList rows={3} />
      ) : !s ? (
        <ErrorState message={errorMessage(stay.error)} onRetry={() => stay.refetch()} />
      ) : (
        <>
          <Card style={{ gap: spacing.sm }}>
            <Txt variant="caption">Your stay</Txt>
            <Txt variant="heading" style={{ fontSize: 18 }}>
              {s.property_name}
            </Txt>
            <Txt variant="muted">
              Room {s.room_number} · Bed {s.bed_number} · Floor {s.floor} · {s.room_type}
            </Txt>
            <Txt variant="caption">Joined {formatDate(s.joined_date)}</Txt>
          </Card>

          <Card style={{ gap: spacing.md }}>
            <Row style={{ justifyContent: 'space-between' }}>
              <Txt variant="heading">Rent · {formatPeriod(s.currentPeriod)}</Txt>
              <Badge label={s.currentMonthDue > 0 ? 'Due' : 'Paid'} tone={s.currentMonthDue > 0 ? 'warning' : 'success'} />
            </Row>
            <Txt variant="title">{formatMoney(s.currentMonthDue)}</Txt>
            <ProgressBar value={s.currentMonthPaid} total={s.rent} label="Monthly rent paid" />
            <Txt variant="caption">
              {formatMoney(s.currentMonthPaid)} paid of {formatMoney(s.rent)}
            </Txt>
            {pending.length > 0 ? (
              <Txt variant="caption" style={{ color: colors.warning }}>
                {pending.length} payment{pending.length > 1 ? 's' : ''} awaiting admin verification
              </Txt>
            ) : null}
            {payments.isError ? <Txt variant="caption">Payment status unavailable: {errorMessage(payments.error)}</Txt> : null}
            <Button title="Pay rent" icon="card-outline" onPress={() => setPaying(true)} />
          </Card>

          <SectionHeader title="Latest notices" action={{ label: 'View all', onPress: () => router.push('/tenant-area/notices') }} />
          {(notices.data ?? []).slice(0, 2).map((notice) => (
            <Card key={notice.id} style={{ gap: 4 }}>
              <Txt variant="heading">{notice.title}</Txt>
              <Txt variant="muted" numberOfLines={2}>
                {notice.message}
              </Txt>
              <Txt variant="caption">{formatDate(notice.created_at)}</Txt>
            </Card>
          ))}
          {notices.data?.length === 0 ? <Txt variant="muted">No notices from management.</Txt> : null}
          {notices.isError ? <ErrorState message={errorMessage(notices.error)} onRetry={() => notices.refetch()} /> : null}
        </>
      )}
      <PaySheet stay={s} visible={paying} onClose={() => setPaying(false)} />
    </Screen>
  );
}
