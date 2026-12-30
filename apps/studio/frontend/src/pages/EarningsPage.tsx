import {
  Banknote,
  Check,
  Clock,
  CreditCard,
  TrendingUp,
  Wallet,
} from 'lucide-react';
import { useState } from 'react';
import {
  Badge,
  Button,
  DashboardCard,
  DashboardGrid,
  DataTable,
  MetricCard,
  PageShell,
  ProgressIndicator,
  type DataTableColumn,
} from '@adorzia/ui';

import { AreaChart, DonutChart, WaterfallChart } from '../components/charts';
import {
  EditorialSectionHeader,
  StudioPageBanner,
  TextureSurface,
} from '../components/editorial';
import {
  EARNINGS_RANGES,
  EARNINGS_STATUS_SEGMENTS,
  EARNINGS_WATERFALL,
  getEarningsSeries,
} from '../data/studioAnalytics';
import { STUDIO_HEROES } from '../data/studioImagery';
import {
  PAYOUT_STATUS_BADGE,
  STUDIO_EARNINGS_SUMMARY,
  STUDIO_PAYOUT_HISTORY,
  type StudioPayoutRecord,
} from '../data/studioModules';
import { useEarningsStore } from '../stores/useWorkspaceStore';

/** Earnings: financial performance, payout requests and payment history. */
export function EarningsPage() {
  const payoutRequested = useEarningsStore((state) => state.payoutRequested);
  const requestPayout = useEarningsStore((state) => state.requestPayout);
  const summary = STUDIO_EARNINGS_SUMMARY;
  const [range, setRange] = useState<string>('6m');
  const earnings = getEarningsSeries(range);

  const payoutColumns: readonly DataTableColumn<StudioPayoutRecord>[] = [
    {
      key: 'milestone',
      header: 'Milestone',
      render: (record) => (
        <div className="min-w-0">
          <p className="font-medium text-foreground">{record.milestone}</p>
          <p className="text-[11px] text-muted-foreground">
            {record.client} · {record.reference}
          </p>
        </div>
      ),
    },
    {
      key: 'amount',
      header: 'Amount',
      align: 'right',
      render: (record) => (
        <span className="font-medium text-foreground">{record.amount}</span>
      ),
    },
    {
      key: 'method',
      header: 'Method',
      render: (record) => record.method,
    },
    {
      key: 'date',
      header: 'Date',
      render: (record) => record.date,
    },
    {
      key: 'status',
      header: 'Status',
      render: (record) => (
        <Badge variant={PAYOUT_STATUS_BADGE[record.status]}>
          {record.status}
        </Badge>
      ),
    },
  ];

  return (
    <PageShell title="Earnings" layout="wide" hideHeader>
      <div className="flex flex-col gap-5">
        <StudioPageBanner
          image={STUDIO_HEROES.earnings.src}
          imageAlt={STUDIO_HEROES.earnings.alt}
          eyebrow="Studio finance"
          title="Earnings"
          description="Track cleared funds, pending milestones and every payout from your creative work."
          breadcrumbs={[{ label: 'Career' }, { label: 'Earnings' }]}
          height="compact"
          meta={<Badge variant="muted">Next payout {summary.nextPayout}</Badge>}
          actions={
            <Button
              type="button"
              variant="primary"
              size="sm"
              disabled={payoutRequested}
              onClick={requestPayout}
            >
              <Banknote aria-hidden="true" className="size-3.5" />
              {payoutRequested ? 'Payout requested' : 'Request payout'}
            </Button>
          }
        />
        <DashboardGrid>
          {payoutRequested ? (
            <DashboardCard span={12} className="border-success/30 bg-success/5">
              <p
                role="status"
                className="inline-flex items-center gap-2 text-sm font-medium text-success-text"
              >
                <Check aria-hidden="true" className="size-4" />
                Payout request for {summary.available} submitted. Funds arrive
                within two business days.
              </p>
            </DashboardCard>
          ) : null}

          <MetricCard
            className="sm:col-span-1 lg:col-span-3"
            label="Available balance"
            value={summary.available}
            icon={<Wallet aria-hidden="true" className="size-4" />}
            tone="success"
            context="Cleared and ready to withdraw"
          />
          <MetricCard
            className="sm:col-span-1 lg:col-span-3"
            label="Pending payouts"
            value={summary.pending}
            icon={<Clock aria-hidden="true" className="size-4" />}
            tone="warning"
            context="Awaiting brand approval"
          />
          <MetricCard
            className="sm:col-span-1 lg:col-span-3"
            label="This month"
            value={summary.thisMonth}
            delta="+31%"
            trend="up"
            icon={<TrendingUp aria-hidden="true" className="size-4" />}
            tone="primary"
            context="Across 2 milestones"
          />
          <MetricCard
            className="sm:col-span-1 lg:col-span-3"
            label="Lifetime earnings"
            value={summary.lifetime}
            icon={<CreditCard aria-hidden="true" className="size-4" />}
            tone="accent"
            context="Since joining Studio"
          />

          <DashboardCard span={8}>
            <div className="flex flex-col gap-4">
              <EditorialSectionHeader
                eyebrow="Performance"
                title="Monthly earnings"
                description="Cleared and pending earnings over the selected period (EUR)."
              />
              <AreaChart
                labels={earnings.labels}
                series={[
                  {
                    id: 'monthly-earnings',
                    name: 'Monthly earnings',
                    values: earnings.values,
                    tone: 'success',
                  },
                ]}
                ariaLabel="Monthly earnings over the selected period in euros"
                valuePrefix="€"
                ranges={EARNINGS_RANGES.map((option) => ({
                  id: option.id,
                  label: option.label,
                }))}
                range={range}
                onRangeChange={setRange}
                rangeAriaLabel="Earnings chart range"
              />
            </div>
          </DashboardCard>

          <DashboardCard
            span={4}
            eyebrow="Payout readiness"
            title="Next payout"
            description={`Scheduled for ${summary.nextPayout} to your studio bank account.`}
          >
            <TextureSurface texture="linen" className="p-4 shadow-none">
              <div className="flex flex-col gap-4">
                <ProgressIndicator
                  value={83}
                  label="Milestone clearance"
                  valueLabel={`${summary.pending} pending`}
                  tone="accent"
                />
                <dl className="grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-button border border-border bg-background/60 px-3 py-2">
                    <dt className="text-[11px] uppercase tracking-wide text-muted-foreground">
                      Account
                    </dt>
                    <dd className="mt-0.5 font-medium text-foreground">
                      GTB ···· 4021
                    </dd>
                  </div>
                  <div className="rounded-button border border-border bg-background/60 px-3 py-2">
                    <dt className="text-[11px] uppercase tracking-wide text-muted-foreground">
                      Currency
                    </dt>
                    <dd className="mt-0.5 font-medium text-foreground">EUR</dd>
                  </div>
                </dl>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  Payouts clear once each milestone is approved by the brand.
                  There are no pending disputes on your account.
                </p>
              </div>
            </TextureSurface>
          </DashboardCard>

          <DashboardCard
            span={8}
            eyebrow="Cash movement"
            title="Earnings waterfall"
            description="How cleared milestones, fees and pending approvals move your balance this period."
          >
            <WaterfallChart
              steps={EARNINGS_WATERFALL}
              ariaLabel="Earnings balance waterfall for the current period in euros"
              valuePrefix="€"
            />
          </DashboardCard>

          <DashboardCard
            span={4}
            eyebrow="Payout mix"
            title="Balance by payout status"
            description="Distribution of milestone payouts across paid, processing and pending states."
          >
            <DonutChart
              segments={EARNINGS_STATUS_SEGMENTS}
              ariaLabel="Payout amounts grouped by status in euros"
              valuePrefix="€"
              centerLabel="Payout pipeline"
              centerValue={summary.available}
            />
          </DashboardCard>

          <DashboardCard
            span={12}
            eyebrow="History"
            title="Payout history"
            description="Completed, processing and pending transfers to your account."
          >
            <div className="overflow-x-auto">
              <DataTable
                columns={payoutColumns}
                rows={STUDIO_PAYOUT_HISTORY}
                getRowKey={(record) => record.id}
                ariaLabel="Payout history"
              />
            </div>
          </DashboardCard>
        </DashboardGrid>
      </div>
    </PageShell>
  );
}
