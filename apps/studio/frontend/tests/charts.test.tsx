import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import {
  AreaChart,
  BarChart,
  ChartEmptyState,
  ChartLegend,
  ChartTooltip,
  DateRangeFilter,
  DonutChart,
  FunnelChart,
  GanttChart,
  Heatmap,
  MilestoneTimeline,
  RadarChart,
  RadialGauge,
  Sparkline,
  Treemap,
  WaterfallChart,
  WorkloadChart,
  axisTicks,
  formatChartValue,
  formatCompact,
  layoutTreemap,
  niceCeil,
  visibleLabelIndexes,
} from '../src/components/charts';

const render = (node: React.ReactElement) => renderToStaticMarkup(node);

describe('Chart foundation math and chrome', () => {
  it('computes deterministic axis ticks, compact values and label spacing', () => {
    expect(niceCeil(0)).toBe(1);
    expect(niceCeil(87)).toBeGreaterThanOrEqual(87);
    expect(axisTicks(100)).toEqual([0, 25, 50, 75, 100]);
    expect(formatCompact(1200)).toBe('1.2k');
    expect(formatChartValue(4250, { prefix: '€' })).toBe('€4,250');
    expect(visibleLabelIndexes(90, 6).length).toBeLessThanOrEqual(7);
    expect(visibleLabelIndexes(0, 6)).toEqual([]);
  });

  it('lays out treemap rectangles that cover the full canvas', () => {
    const rects = layoutTreemap([
      { id: 'a', value: 4 },
      { id: 'b', value: 3 },
      { id: 'c', value: 2 },
      { id: 'd', value: 1 },
    ]);
    expect(rects).toHaveLength(4);
    const area = rects.reduce(
      (sum, rect) => sum + (rect.w / 100) * (rect.h / 100),
      0,
    );
    expect(area).toBeCloseTo(1, 5);
  });

  it('renders date filters, legends, tooltips and empty chrome', () => {
    const filter = render(
      <DateRangeFilter
        options={[
          { id: '7d', label: '7D' },
          { id: '30d', label: '30D' },
        ]}
        value="30d"
        onChange={() => undefined}
        ariaLabel="Range"
      />,
    );
    expect(filter).toContain('7D');
    expect(filter).toContain('aria-pressed="true"');

    const legend = render(
      <ChartLegend
        items={[
          { id: 'views', label: 'Views', tone: 'accent', value: '120' },
          { id: 'saves', label: 'Saves', tone: 'primary' },
        ]}
        onToggle={() => undefined}
      />,
    );
    expect(legend).toContain('Views');
    expect(legend).toContain('Saves');

    const tooltip = render(
      <ChartTooltip
        label="Dec 12"
        rows={[
          { label: 'Views', value: '420', tone: 'accent' },
          { label: 'Saves', value: '38', tone: 'primary' },
        ]}
        leftPercent={50}
      />,
    );
    expect(tooltip).toContain('role="tooltip"');
    expect(tooltip).toContain('Dec 12');

    const empty = render(
      <ChartEmptyState
        title="Nothing charted"
        description="Try another range"
        illustration="/images/illustrations/empty.svg"
      />,
    );
    expect(empty).toContain('Nothing charted');
    expect(empty).toContain('/images/illustrations/empty.svg');
  });
});

describe('Chart components', () => {
  it('renders sparklines with trend semantics and single-point fallback', () => {
    const html = render(
      <Sparkline
        values={[520, 640, 710, 890]}
        ariaLabel="Views"
        tone="accent"
      />,
    );
    expect(html).toContain('role="img"');
    expect(html).toContain('Views: 520 to 890');
    expect(html).toContain('svg');

    const fallback = render(<Sparkline values={[520]} ariaLabel="Views" />);
    expect(fallback).toContain('not enough data points');
  });

  it('renders radial gauges with meter semantics', () => {
    const html = render(
      <RadialGauge
        value={83}
        label="To Platinum"
        valueLabel="83%"
        tone="accent"
        ariaLabel="Progress to Platinum: 83%"
      />,
    );
    expect(html).toContain('role="img"');
    expect(html).toContain('Progress to Platinum: 83%');
    expect(html).toContain('83%');
    expect(html).toContain('stroke-dasharray');
  });

  it('renders area charts with series, range controls and empty state', () => {
    const html = render(
      <AreaChart
        labels={['W1', 'W2', 'W3', 'W4']}
        series={[
          {
            id: 'views',
            name: 'Views',
            values: [520, 640, 710, 890],
            tone: 'accent',
          },
          {
            id: 'saves',
            name: 'Saves',
            values: [20, 32, 28, 44],
            tone: 'primary',
          },
        ]}
        ariaLabel="Portfolio engagement"
        ranges={[
          { id: '7d', label: '7D' },
          { id: '30d', label: '30D' },
        ]}
        range="30d"
        onRangeChange={() => undefined}
        valuePrefix="€"
      />,
    );
    expect(html).toContain('Portfolio engagement');
    expect(html).toContain('Views');
    expect(html).toContain('Saves');
    expect(html).toContain('30D');
    expect(html).toContain('aria-pressed="true"');
    expect(html).toContain('<button');
    expect(html).toContain('sr-only');

    const empty = render(
      <AreaChart
        labels={[]}
        series={[]}
        ariaLabel="Engagement"
        emptyTitle="No engagement yet"
        emptyDescription="Check back soon"
        emptyIllustration="/images/empty.svg"
      />,
    );
    expect(empty).toContain('No engagement yet');
    expect(empty).toContain('Check back soon');
  });

  it('renders single, grouped and stacked bar charts with legends', () => {
    const html = render(
      <BarChart
        labels={['Jul', 'Aug', 'Sep']}
        series={[
          {
            id: 'published',
            name: 'Published work',
            values: [140, 150, 120],
            tone: 'primary',
          },
          {
            id: 'styleboxes',
            name: 'StyleBox deliveries',
            values: [90, 110, 80],
            tone: 'accent',
          },
        ]}
        stacked
        ariaLabel="Style Credit points by source"
        valueSuffix=" pts"
      />,
    );
    expect(html).toContain('Style Credit points by source');
    expect(html).toContain('Published work');
    expect(html).toContain('StyleBox deliveries');
    expect(html).toContain('Jul');
    expect(html).toContain('aria-pressed');

    const empty = render(
      <BarChart
        labels={[]}
        series={[]}
        ariaLabel="Scores"
        emptyTitle="No scores yet"
        emptyIllustration="/images/empty.svg"
      />,
    );
    expect(empty).toContain('No scores yet');
  });

  it('renders donuts with interactive segments and empty state', () => {
    const html = render(
      <DonutChart
        segments={[
          { id: 'paid', label: 'Paid', value: 6150, tone: 'success' },
          { id: 'pending', label: 'Pending', value: 2800, tone: 'warning' },
        ]}
        ariaLabel="Payout mix"
        centerLabel="Payout pipeline"
        centerValue="€4,250.00"
        valuePrefix="€"
      />,
    );
    expect(html).toContain('Payout mix');
    expect(html).toContain('Paid');
    expect(html).toContain('Pending');
    expect(html).toContain('Payout pipeline');
    expect(html).toContain('aria-pressed');

    const empty = render(
      <DonutChart
        segments={[]}
        ariaLabel="Payout mix"
        emptyTitle="No segments"
        emptyIllustration="/images/empty.svg"
      />,
    );
    expect(empty).toContain('No segments');
  });

  it('renders funnels with conversion readouts and empty state', () => {
    const html = render(
      <FunnelChart
        stages={[
          { id: 'drafts', label: 'Drafts started', value: 8, tone: 'info' },
          { id: 'submitted', label: 'Submitted', value: 6, tone: 'primary' },
          { id: 'published', label: 'Published', value: 3, tone: 'success' },
        ]}
        ariaLabel="Publication pipeline"
      />,
    );
    expect(html).toContain('Publication pipeline');
    expect(html).toContain('<ol');
    expect(html).toContain('Drafts started');
    expect(html).toContain('75%');
    expect(html).toContain('50%');

    const empty = render(
      <FunnelChart
        stages={[{ id: 'drafts', label: 'Drafts', value: 0, tone: 'info' }]}
        ariaLabel="Pipeline"
        emptyTitle="Empty pipeline"
        emptyIllustration="/images/empty.svg"
      />,
    );
    expect(empty).toContain('Empty pipeline');
  });

  it('renders waterfall balances and empty state', () => {
    const html = render(
      <WaterfallChart
        steps={[
          {
            id: 'opening',
            label: 'Opening balance',
            value: 1870,
            kind: 'start',
          },
          { id: 'dec', label: 'December', value: 6120, kind: 'increase' },
          { id: 'fees', label: 'Fees', value: 940, kind: 'decrease' },
          { id: 'available', label: 'Available', value: 4250, kind: 'total' },
        ]}
        ariaLabel="Earnings waterfall"
        valuePrefix="€"
      />,
    );
    expect(html).toContain('Earnings waterfall');
    expect(html).toContain('Opening balance');
    expect(html).toContain('Available');
    expect(html).toContain('running total');

    const empty = render(
      <WaterfallChart
        steps={[]}
        ariaLabel="Earnings waterfall"
        emptyTitle="No movements"
        emptyIllustration="/images/empty.svg"
      />,
    );
    expect(empty).toContain('No movements');
  });

  it('renders heatmaps with day cells and empty state', () => {
    const html = render(
      <Heatmap
        columns={[
          {
            id: 'w1',
            label: 'Dec 1',
            cells: [
              {
                id: 'w1-1',
                label: 'Mon, Dec 1',
                value: 4,
                detail: '4 sessions',
              },
              { id: 'w1-2', label: 'Tue, Dec 2', value: 0 },
            ],
          },
        ]}
        ariaLabel="Creative activity"
        unitLabel="sessions"
      />,
    );
    expect(html).toContain('Creative activity');
    expect(html).toContain('Mon, Dec 1');
    expect(html).toContain('4 sessions');
    expect(html).toContain('<button');

    const empty = render(
      <Heatmap
        columns={[]}
        ariaLabel="Creative activity"
        emptyTitle="No activity logged"
        emptyIllustration="/images/empty.svg"
      />,
    );
    expect(empty).toContain('No activity logged');
  });

  it('renders radar charts with axes, series and empty state', () => {
    const html = render(
      <RadarChart
        axes={[
          { label: 'Design', max: 100 },
          { label: 'Technical', max: 100 },
          { label: 'Production', max: 100 },
          { label: 'Business', max: 100 },
        ]}
        series={[
          {
            id: 'designer',
            name: 'Amara Okafor',
            values: [93, 84, 79, 67],
            tone: 'primary',
          },
          {
            id: 'benchmark',
            name: 'Atelier benchmark',
            values: [78, 74, 70, 66],
            tone: 'muted',
          },
        ]}
        ariaLabel="Skill proficiency radar"
        valueSuffix="/100"
      />,
    );
    expect(html).toContain('Skill proficiency radar');
    expect(html).toContain('Design');
    expect(html).toContain('Amara Okafor');
    expect(html).toContain('Atelier benchmark');
    expect(html).toContain('<circle');
    expect(html).toContain('tabindex="0"');

    const sparse = render(
      <RadarChart
        axes={[{ label: 'Only', max: 100 }]}
        series={[{ id: 'a', name: 'A', values: [50] }]}
        ariaLabel="Radar"
        emptyTitle="Not enough axes"
        emptyIllustration="/images/empty.svg"
      />,
    );
    expect(sparse).toContain('Not enough axes');
  });

  it('renders treemaps with tiles, readout and empty state', () => {
    const html = render(
      <Treemap
        items={[
          {
            id: 'a',
            label: 'Eveningwear',
            value: 3,
            tone: 'accent',
            meta: 'AW26',
          },
          {
            id: 'b',
            label: 'Bridal',
            value: 4,
            tone: 'info',
            meta: 'Bridal 26',
          },
          {
            id: 'c',
            label: 'Resort',
            value: 2,
            tone: 'success',
            meta: 'Resort 27',
          },
        ]}
        ariaLabel="Portfolio by collection"
        valueLabel="projects"
      />,
    );
    expect(html).toContain('Portfolio by collection');
    expect(html).toContain('Bridal');
    expect(html).toContain('Eveningwear');
    expect(html).toContain('<button');

    const empty = render(
      <Treemap
        items={[]}
        ariaLabel="Portfolio by collection"
        emptyTitle="No collections"
        emptyIllustration="/images/empty.svg"
      />,
    );
    expect(empty).toContain('No collections');
  });

  it('renders gantt schedules with windows, today marker and bars', () => {
    const html = render(
      <GanttChart
        lanes={[
          {
            id: 'lane-1',
            label: 'Atelier Noir',
            sublabel: 'Maison Lumière',
            bars: [
              {
                id: 'bar-1',
                label: 'Sketching',
                start: 2,
                end: 10,
                progress: 70,
                tone: 'accent',
                detail: 'In review',
              },
            ],
          },
        ]}
        windows={[
          {
            id: '4w',
            label: '4W',
            start: 0,
            end: 28,
            ticks: [
              { value: 0, label: 'W1' },
              { value: 14, label: 'W3' },
            ],
          },
          {
            id: '8w',
            label: '8W',
            start: 0,
            end: 56,
            ticks: [
              { value: 0, label: 'W1' },
              { value: 28, label: 'W5' },
            ],
          },
        ]}
        today={12}
        ariaLabel="Project schedule"
      />,
    );
    expect(html).toContain('Project schedule');
    expect(html).toContain('Atelier Noir');
    expect(html).toContain('4W');
    expect(html).toContain('Today');
    expect(html).toContain('Sketching');
    expect(html).toContain('70% complete');

    const empty = render(
      <GanttChart
        lanes={[]}
        windows={[
          {
            id: '4w',
            label: '4W',
            start: 0,
            end: 28,
            ticks: [{ value: 0, label: 'W1' }],
          },
        ]}
        ariaLabel="Project schedule"
        emptyTitle="No schedule yet"
        emptyIllustration="/images/empty.svg"
      />,
    );
    expect(empty).toContain('No schedule yet');
  });

  it('renders stacked workload distributions and empty state', () => {
    const html = render(
      <WorkloadChart
        statuses={[
          { id: 'todo', label: 'To do', tone: 'muted' },
          { id: 'progress', label: 'In progress', tone: 'primary' },
          { id: 'done', label: 'Done', tone: 'success' },
        ]}
        rows={[
          { id: 'm1', label: 'Mina Rahman', sublabel: 'MR', values: [1, 2, 3] },
          { id: 'm2', label: 'Marcus Chen', sublabel: 'MC', values: [0, 1, 2] },
        ]}
        ariaLabel="Team workload"
      />,
    );
    expect(html).toContain('Team workload');
    expect(html).toContain('Mina Rahman');
    expect(html).toContain('In progress');
    expect(html).toContain('6 tasks');

    const empty = render(
      <WorkloadChart
        statuses={[{ id: 'todo', label: 'To do', tone: 'muted' }]}
        rows={[]}
        ariaLabel="Team workload"
        emptyTitle="No workload yet"
        emptyIllustration="/images/empty.svg"
      />,
    );
    expect(empty).toContain('No workload yet');
  });

  it('renders milestone timelines with reached states and empty state', () => {
    const html = render(
      <MilestoneTimeline
        milestones={[
          { id: 'silver', label: 'Silver', value: 1500, tone: 'info' },
          { id: 'gold', label: 'Atelier Gold', value: 2200, tone: 'accent' },
          { id: 'platinum', label: 'Platinum', value: 3000, tone: 'success' },
        ]}
        currentValue={2480}
        ariaLabel="Rank milestones"
        valueSuffix=" pts"
      />,
    );
    expect(html).toContain('Rank milestones');
    expect(html).toContain('Silver');
    expect(html).toContain('Atelier Gold');
    expect(html).toContain('Platinum');
    expect(html).toContain('reached');
    expect(html).toContain('You are here');

    const empty = render(
      <MilestoneTimeline
        milestones={[]}
        currentValue={0}
        ariaLabel="Rank milestones"
        emptyTitle="No milestones"
        emptyIllustration="/images/empty.svg"
      />,
    );
    expect(empty).toContain('No milestones');
  });
});
