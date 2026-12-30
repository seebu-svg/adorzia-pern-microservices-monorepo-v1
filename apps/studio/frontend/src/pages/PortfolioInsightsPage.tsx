import {
  Bookmark,
  ChartLine,
  Eye,
  Globe,
  Heart,
  Layers,
  Plus,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  Badge,
  DashboardCard,
  DashboardGrid,
  Link,
  MetricCard,
  PageShell,
  buttonVariants,
  cn,
  type DashboardTone,
} from '@adorzia/ui';

import { AreaChart } from '../components/charts';
import { StudioPageBanner } from '../components/editorial';
import {
  PORTFOLIO_RANGES,
  getPortfolioSeries,
} from '../data/studioAnalytics';
import { STUDIO_HEROES, getBrandImagery } from '../data/studioImagery';
import { PortfolioSectionNav } from '../features/portfolio/components/PortfolioSectionNav';
import {
  buildPortfolioInsights,
  type PortfolioTopDesign,
} from '../features/portfolio/model/portfolioInsights';
import { usePortfolioStore } from '../features/portfolio/store/usePortfolioStore';

const SOLID_TONE: Record<DashboardTone, string> = {
  primary: 'bg-primary',
  accent: 'bg-accent',
  info: 'bg-info',
  success: 'bg-success',
  warning: 'bg-warning',
  danger: 'bg-error',
  muted: 'bg-muted-foreground/40',
};

const LINK_ACTION_CLASS =
  'inline-flex items-center gap-1 text-xs font-medium text-link underline-offset-4 hover:underline';

function TopDesignRow({ design }: { design: PortfolioTopDesign }) {
  const thumb = getBrandImagery(design.id);

  return (
    <li className="flex flex-col gap-2 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex min-w-0 items-center gap-3">
        <span
          aria-hidden="true"
          className="relative isolate size-14 shrink-0 overflow-hidden rounded-button border border-border bg-muted"
        >
          <img
            src={thumb.src}
            alt=""
            loading="lazy"
            decoding="async"
            className="size-full object-cover"
          />
        </span>
        <div className="min-w-0">
          <Link
            to={`/portfolio/designs/${design.id}`}
            className="block truncate text-sm font-medium text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {design.title}
          </Link>
          <p className="mt-0.5 truncate text-[11px] text-muted-foreground">
            {design.category}
          </p>
        </div>
      </div>
      <div className="flex shrink-0 flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted-foreground">
        <span className="inline-flex items-center gap-1">
          <Eye aria-hidden="true" className="size-3.5" />
          <span className="font-medium text-foreground">
            {design.views.toLocaleString()}
          </span>
          views
        </span>
        <span className="inline-flex items-center gap-1">
          <Heart aria-hidden="true" className="size-3.5" />
          <span className="font-medium text-foreground">
            {design.loves.toLocaleString()}
          </span>
          loves
        </span>
        <span className="inline-flex items-center gap-1">
          <Bookmark aria-hidden="true" className="size-3.5" />
          <span className="font-medium text-foreground">
            {design.saves.toLocaleString()}
          </span>
          saves
        </span>
      </div>
    </li>
  );
}

/**
 * Portfolio Insights: derived performance snapshot sharing its numbers with the
 * dashboard card and All Designs metrics.
 */
export function PortfolioInsightsPage() {
  const projects = usePortfolioStore((state) => state.projects);
  const insights = useMemo(
    () => buildPortfolioInsights(projects),
    [projects],
  );
  const [range, setRange] = useState('30d');
  const trend = getPortfolioSeries(range);
  const publishedShare =
    insights.totalDesigns > 0
      ? Math.round((insights.publishedDesigns / insights.totalDesigns) * 100)
      : 0;

  return (
    <PageShell title="Portfolio Insights" layout="wide" hideHeader>
      <div className="flex flex-col gap-5">
        <StudioPageBanner
          image={STUDIO_HEROES.portfolio.src}
          imageAlt={STUDIO_HEROES.portfolio.alt}
          breadcrumbs={[
            { label: 'Workspace', to: '/dashboard' },
            { label: 'Portfolio', to: '/portfolio/designs' },
            { label: 'Portfolio Insights' },
          ]}
          eyebrow="Portfolio · Portfolio Insights"
          title="Portfolio Insights"
          description="Understand how your creative work is performing across designs, disciplines and visibility."
          meta={
            <Badge variant="gold">
              {insights.totalDesigns} designs · {insights.publishedDesigns}{' '}
              published
            </Badge>
          }
          actions={
            <>
              <Link
                to="/portfolio/designs"
                className={buttonVariants({ variant: 'secondary', size: 'sm' })}
              >
                <ChartLine aria-hidden="true" className="size-3.5" />
                All Designs
              </Link>
              <Link
                to="/portfolio/designs/new"
                className={buttonVariants({ variant: 'primary', size: 'sm' })}
              >
                <Plus aria-hidden="true" className="size-3.5" />
                New project
              </Link>
            </>
          }
        />
        <PortfolioSectionNav active="insights" />

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <MetricCard
            label="Total Designs"
            value={insights.totalDesigns.toLocaleString()}
            tone="primary"
            icon={<Layers aria-hidden="true" className="size-4" />}
            context={`${insights.featuredDesigns} featured · ${insights.draftDesigns} drafts`}
          />
          <MetricCard
            label="Published Designs"
            value={insights.publishedDesigns.toLocaleString()}
            tone="success"
            icon={<Globe aria-hidden="true" className="size-4" />}
            context={`${publishedShare}% of catalogue is public`}
          />
          <MetricCard
            label="Portfolio Views"
            value={insights.views.toLocaleString()}
            tone="info"
            icon={<Eye aria-hidden="true" className="size-4" />}
            context={`${insights.viewsDelta} last 30 days`}
          />
          <MetricCard
            label="Design Appreciation"
            value={insights.loves.toLocaleString()}
            tone="accent"
            icon={<Heart aria-hidden="true" className="size-4" />}
            context={`loves · ${insights.engagementRate}% engagement · ${insights.saves.toLocaleString()} saves`}
          />
        </div>

        <DashboardGrid>
          <DashboardCard
            span={8}
            eyebrow="Performance"
            title="Performance Trend"
            description="Views over time across your portfolio."
            actions={
              <Badge variant="muted">{trend.labels.length} days</Badge>
            }
          >
            <AreaChart
              labels={trend.labels}
              series={[
                {
                  id: 'portfolio-views',
                  name: 'Views',
                  values: trend.views,
                  tone: 'accent',
                },
              ]}
              ariaLabel="Portfolio views trend over the selected period"
              heightClassName="h-52"
              ranges={PORTFOLIO_RANGES.map((option) => ({
                id: option.id,
                label: option.label,
              }))}
              range={range}
              onRangeChange={setRange}
              rangeAriaLabel="Portfolio insights date range"
              emptyTitle="No portfolio views yet"
              emptyDescription="Publish a design to start tracking views and appreciation."
            />
          </DashboardCard>

          <DashboardCard
            span={4}
            eyebrow="Visibility"
            title="Visibility split"
            description="How your catalogue is distributed across public, drafts and private work."
            actions={
              <Badge variant="gold">{insights.totalDesigns} total</Badge>
            }
            footer={
              <Link to="/portfolio/designs" className={LINK_ACTION_CLASS}>
                Manage visibility
              </Link>
            }
          >
            <div
              role="img"
              aria-label={`Visibility split: ${insights.visibility
                .map((slice) => `${slice.label} ${slice.count}`)
                .join(', ')}`}
              className="flex h-2 w-full overflow-hidden rounded-full bg-muted"
            >
              {insights.visibility.map((slice) => (
                <span
                  key={slice.id}
                  className={SOLID_TONE[slice.tone]}
                  style={{ width: `${slice.percent}%` }}
                />
              ))}
            </div>
            <ul className="mt-3 grid gap-2">
              {insights.visibility.map((slice) => (
                <li
                  key={slice.id}
                  className="flex items-center justify-between gap-2 rounded-button border border-border bg-background/60 px-3 py-2 text-xs"
                >
                  <span className="inline-flex items-center gap-2 text-muted-foreground">
                    <span
                      aria-hidden="true"
                      className={cn(
                        'size-2 shrink-0 rounded-full',
                        SOLID_TONE[slice.tone],
                      )}
                    />
                    {slice.label}
                  </span>
                  <span className="font-medium text-foreground">
                    {slice.count}{' '}
                    <span className="text-[11px] text-muted-foreground">
                      · {slice.percent}%
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </DashboardCard>

          <DashboardCard
            span={8}
            eyebrow="Leaders"
            title="Top Performing Designs"
            description="Ranked by views, saves and appreciation across your catalogue."
            actions={
              <Badge variant="muted">
                {insights.topDesigns.length} designs
              </Badge>
            }
            footer={
              <Link to="/portfolio/designs" className={LINK_ACTION_CLASS}>
                Open All Designs
              </Link>
            }
          >
            {insights.topDesigns.length === 0 ? (
              <p className="text-xs text-muted-foreground">
                Publish a design to see your top performing work.
              </p>
            ) : (
              <ol className="flex flex-col divide-y divide-border">
                {insights.topDesigns.slice(0, 5).map((design) => (
                  <TopDesignRow key={design.id} design={design} />
                ))}
              </ol>
            )}
          </DashboardCard>

          <DashboardCard
            span={4}
            eyebrow="Mix"
            title="Discipline distribution"
            description="Fashion, Textile and Jewelry share of your catalogue."
            actions={
              <Badge variant="muted">
                {insights.disciplines.length} disciplines
              </Badge>
            }
          >
            <div
              role="img"
              aria-label={`Discipline distribution: ${insights.disciplines
                .map((slice) => `${slice.label} ${slice.count}`)
                .join(', ')}`}
              className="flex h-2 w-full overflow-hidden rounded-full bg-muted"
            >
              {insights.disciplines.map((slice) => (
                <span
                  key={slice.id}
                  className={SOLID_TONE[slice.tone]}
                  style={{ width: `${slice.percent}%` }}
                />
              ))}
            </div>
            <ul className="mt-3 grid gap-2">
              {insights.disciplines.map((slice) => (
                <li
                  key={slice.id}
                  className="flex items-center justify-between gap-2 text-xs"
                >
                  <span className="inline-flex items-center gap-2 text-muted-foreground">
                    <span
                      aria-hidden="true"
                      className={cn(
                        'size-2 shrink-0 rounded-full',
                        SOLID_TONE[slice.tone],
                      )}
                    />
                    {slice.label}
                  </span>
                  <span className="font-medium text-foreground">
                    {slice.count}{' '}
                    <span className="text-[11px] text-muted-foreground">
                      · {slice.percent}%
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </DashboardCard>

          <DashboardCard
            span={12}
            eyebrow="Catalogue"
            title="Style category breakdown"
            description="Distribution across eveningwear, bridal, tailoring, resort, couture and accessories."
          >
            <ul className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
              {insights.categories.map((slice) => (
                <li
                  key={slice.id}
                  className="rounded-button border border-border bg-background/60 px-3 py-2.5"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-2 font-medium text-foreground">
                      <span
                        aria-hidden="true"
                        className={cn(
                          'size-2 shrink-0 rounded-full',
                          SOLID_TONE[slice.tone],
                        )}
                      />
                      {slice.label}
                    </span>
                    <span className="text-muted-foreground">
                      {slice.count} · {slice.percent}%
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
                    <span
                      className={cn(
                        'block h-full rounded-full',
                        SOLID_TONE[slice.tone],
                      )}
                      style={{ width: `${slice.percent}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </DashboardCard>
        </DashboardGrid>

        <p
          role="note"
          className="rounded-card border border-border bg-card px-4 py-3 text-[11px] leading-relaxed text-muted-foreground shadow-card"
        >
          Public engagement metrics are simulated while analytics tracking is
          being rolled out: views and saves come from your portfolio store, and
          loves and appreciation rate use deterministic mock data so insights
          stay consistent across the dashboard, All Designs and this page.
        </p>
      </div>
    </PageShell>
  );
}
