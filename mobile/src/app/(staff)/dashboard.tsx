import React, { useState } from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { useQueryClient } from '@tanstack/react-query';
import { ArchivedNotice, NoProperty, useActiveProperty } from '../../components/StaffGate';
import { PeriodPicker } from '../../components/common';
import { Badge, BrandBanner, Button, Card, EmptyState, ErrorState, ListRow, ProgressBar, Row, Screen, SectionHeader, SkeletonList, StatCard, Txt } from '../../components/ui';
import { useComplaints, usePayments, useSummary, propertyKey } from '../../hooks/queries';
import { errorMessage } from '../../hooks/useAction';
import { currentPeriod, formatMoney, formatPeriod } from '../../lib/format';
import { colors, spacing } from '../../theme';

export default function Dashboard() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { id, property } = useActiveProperty();
  const [period, setPeriod] = useState(currentPeriod());
  const summary = useSummary(id, period);
  const payments = usePayments(id);
  const complaints = useComplaints(id);

  if (!id) {
    return (
      <Screen>
        <NoProperty />
      </Screen>
    );
  }

  const pending = payments.data?.filter((p) => p.status === 'pending').length;
  const openTickets = complaints.data?.filter((c) => c.status !== 'resolved').length;
  const s = summary.data;
  const refreshing = summary.isRefetching || payments.isRefetching;

  return (
    <Screen refreshing={refreshing} onRefresh={() => queryClient.invalidateQueries({ queryKey: propertyKey(id) })}>
      {property?.status === 'archived' ? <ArchivedNotice /> : null}
      <BrandBanner>
        <Txt variant="title" style={{ color: '#fff' }}>Property Overview</Txt>
        <Txt style={{ color: colors.onHeroMuted }}>{property?.name}</Txt>
        <Row style={{ flexWrap: 'wrap' }}>
          <Button title="Check-in requests" icon="person-add-outline" small onPress={() => router.push('/manage/applications')} />
          <Button title="Expenses" icon="receipt-outline" variant="secondary" small onPress={() => router.push('/manage/expenses')} />
        </Row>
      </BrandBanner>
      <PeriodPicker value={period} onChange={setPeriod} />

      {summary.isPending ? (
        <SkeletonList rows={3} />
      ) : !s ? (
        <ErrorState message={errorMessage(summary.error)} onRetry={() => summary.refetch()} />
      ) : (
        <>
          <Row style={{ flexWrap: 'wrap' }}>
            <StatCard label="Occupancy rate" value={`${s.occupancyRate}%`} icon="bed-outline" tone="info" />
            <StatCard label="Rent collected" value={formatMoney(s.collectedRent)} icon="checkmark-circle-outline" tone="success" />
          </Row>
          <Row style={{ flexWrap: 'wrap' }}>
            <StatCard label="Outstanding" value={formatMoney(s.outstandingRent)} icon="time-outline" tone={s.outstandingRent > 0 ? 'warning' : 'success'} />
            <StatCard label="Beds occupied" value={`${s.occupiedBeds} / ${s.totalBeds}`} icon="people-outline" tone="neutral" />
          </Row>
          <Row style={{ flexWrap: 'wrap' }}>
            <StatCard label="Expenses" value={formatMoney(s.totalExpenses)} icon="receipt-outline" tone="danger" />
            <StatCard label="Net cash flow" value={formatMoney(s.netCashFlow)} icon="trending-up-outline" tone={s.netCashFlow >= 0 ? 'success' : 'danger'} />
          </Row>
          <Card style={{ gap: spacing.md }}>
            <SectionHeader title="Monthly rent collection" action={{ label: 'View payments', onPress: () => router.push('/(staff)/rent') }} />
            <Txt variant="caption">Selected period: {formatPeriod(period)}</Txt>
            <ProgressBar value={s.collectedRent} total={s.expectedRent} label="Rent collection progress" />
            <Txt variant="muted">{formatMoney(s.collectedRent)} collected of {formatMoney(s.expectedRent)} expected</Txt>
          </Card>
        </>
      )}

      <Card style={{ paddingVertical: spacing.sm }}>
        <ListRow
          icon="shield-checkmark-outline"
          title="Payments to verify"
          subtitle="Tenant-submitted UTRs awaiting approval"
          right={<Badge label={pending === undefined ? (payments.isPending ? 'Loading' : 'Unavailable') : String(pending)} tone={pending !== undefined && pending > 0 ? 'warning' : 'neutral'} />}
          onPress={() => router.push('/(staff)/rent')}
        />
        <ListRow
          icon="construct-outline"
          title="Open maintenance tickets"
          right={<Badge label={openTickets === undefined ? (complaints.isPending ? 'Loading' : 'Unavailable') : String(openTickets)} tone={openTickets !== undefined && openTickets > 0 ? 'warning' : 'neutral'} />}
          onPress={() => router.push('/(staff)/maintenance')}
        />
        {payments.isError ? <Txt variant="caption">Payments: {errorMessage(payments.error)}</Txt> : null}
        {complaints.isError ? <Txt variant="caption">Tickets: {errorMessage(complaints.error)}</Txt> : null}
        <ListRow icon="notifications-outline" title="Send rent reminders" onPress={() => router.push('/manage/reminders')} />
      </Card>

      {s && s.expenseBreakdown.length > 0 ? (
        <View style={{ gap: spacing.sm }}>
          <SectionHeader title="Expense breakdown" action={{ label: 'All expenses', onPress: () => router.push('/manage/expenses') }} />
          <Card>
            {s.expenseBreakdown.map((row) => (
              <Row key={row.category} style={{ justifyContent: 'space-between', paddingVertical: 6 }}>
                <Txt>{row.category}</Txt>
                <Txt style={{ fontWeight: '700', color: colors.text }}>{formatMoney(row.cat_total)}</Txt>
              </Row>
            ))}
          </Card>
        </View>
      ) : s ? (
        <EmptyState icon="pie-chart-outline" title="No expenses this month" />
      ) : null}
    </Screen>
  );
}
