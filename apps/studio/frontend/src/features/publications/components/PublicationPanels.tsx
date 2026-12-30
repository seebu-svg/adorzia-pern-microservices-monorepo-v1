import {
  AlertCircle,
  BadgeCheck,
  BookOpen,
  CalendarDays,
  Check,
  Clock,
  Eye,
  FileCheck,
  FileText,
  Globe,
  History,
  MessageSquare,
  Newspaper,
  PenLine,
  RefreshCw,
  Send,
  UsersRound,
} from 'lucide-react';
import { useMemo, useState, type FormEvent } from 'react';
import {
  Badge,
  Button,
  DashboardCard,
  EmptyState,
  ProgressIndicator,
  Tabs,
  cn,
  type DashboardTone,
} from '@adorzia/ui';

import {
  AreaChart,
  DateRangeFilter,
  FunnelChart,
} from '../../../components/charts';
import { IconMedallion } from '../../../components/editorial';
import {
  PUBLICATION_TREND_RANGES,
  buildPublicationFunnel,
  getPublicationTrend,
} from '../../../data/studioAnalytics';
import {
  STUDIO_COVERS,
  getBrandImagery,
  type ImageryAsset,
} from '../../../data/studioImagery';
import {
  EDITORIAL_FEATURE_STATUS_BADGE,
  PUBLICATION_ADMIN_APPROVAL_BADGE,
  PUBLICATION_FILTERS,
  PUBLICATION_KINDS,
  PUBLICATION_STATUS_BADGE,
  PUBLICATION_STATUS_TONE,
  PUBLISHED_DESIGN_STATUS_BADGE,
  type EditorialFeature,
  type PublicationKind,
  type PublicationStatusFilter,
  type PublishedDesign,
  type StudioPublicationRecord,
} from '../../../data/publications';

const SOFT_TONE: Record<DashboardTone, string> = {
  primary: 'bg-primary/10 text-primary',
  accent: 'bg-accent/15 text-gold-text',
  info: 'bg-info/10 text-info-text',
  success: 'bg-success/10 text-success-text',
  warning: 'bg-warning/10 text-warning-text',
  danger: 'bg-error/10 text-error-text',
  muted: 'bg-muted-foreground/10 text-muted-foreground',
};

const INPUT_CLASS =
  'h-9 w-full rounded-button border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

const PUBLICATION_KIND_COVER: Record<PublicationKind, ImageryAsset> = {
  Lookbook: STUDIO_COVERS.lookbookIvory,
  Editorial: STUDIO_COVERS.fashionDesign,
  Campaign: STUDIO_COVERS.runwayLook,
  Collection: STUDIO_COVERS.eveningwearVelvet,
};

const DESIGN_CATEGORY_COVER: Record<string, ImageryAsset> = {
  Bridal: STUDIO_COVERS.lookbookIvory,
  Tailoring: STUDIO_COVERS.fashionDesign,
};

function getDesignCover(design: PublishedDesign): ImageryAsset {
  return DESIGN_CATEGORY_COVER[design.category] ?? getBrandImagery(design.id);
}

function matchesPublicationFilter(
  publication: StudioPublicationRecord,
  filter: PublicationStatusFilter,
): boolean {
  if (filter === 'all') return true;
  if (filter === 'In review') {
    return (
      publication.status === 'In review' || publication.status === 'Submitted'
    );
  }
  return publication.status === filter;
}

/* --------------------------------------------------------------------------
 * Submit for publication
 * ------------------------------------------------------------------------ */

export interface SubmitPublicationPanelProps {
  onSubmitPublication: (publication: StudioPublicationRecord) => void;
}

/** Submit for publication: start a new lookbook, editorial or campaign submission. */
/** Publication pipeline funnel and submission trend derived from live records. */
export function PublicationInsightsPanel({
  publications,
}: {
  publications: readonly StudioPublicationRecord[];
}) {
  const [range, setRange] = useState<string>('6m');
  const funnel = buildPublicationFunnel(publications);
  const trend = getPublicationTrend(range);
  const approvedCount = publications.filter(
    (publication) =>
      publication.status === 'Approved' || publication.status === 'Published',
  ).length;

  return (
    <>
      <DashboardCard
        span={12}
        eyebrow="Approval funnel"
        title="Publication pipeline"
        description="How drafts progress from submission through editorial review to publication."
      >
        <FunnelChart
          stages={funnel}
          ariaLabel="Publication approval funnel by stage"
          emptyTitle="No publications in the pipeline"
          emptyDescription="Submit a design to start tracking approval conversion."
        />
      </DashboardCard>
      <DashboardCard
        span={12}
        eyebrow="Submission trend"
        title="Submission activity"
        description={`Submitted versus approved publications across recent periods (${approvedCount} approved or live).`}
        actions={
          <DateRangeFilter
            options={PUBLICATION_TREND_RANGES.map((option) => ({
              id: option.id,
              label: option.label,
            }))}
            value={range}
            onChange={setRange}
            ariaLabel="Submission trend range"
          />
        }
      >
        <AreaChart
          labels={trend.labels}
          series={[
            {
              id: 'submitted',
              name: 'Submitted',
              values: trend.submitted,
              tone: 'accent',
            },
            {
              id: 'approved',
              name: 'Approved',
              values: trend.approved,
              tone: 'success',
            },
          ]}
          ariaLabel="Publication submissions and approvals over the selected period"
          heightClassName="h-52"
        />
      </DashboardCard>
    </>
  );
}

export function SubmitPublicationPanel({
  onSubmitPublication,
}: SubmitPublicationPanelProps) {
  const [title, setTitle] = useState('');
  const [kind, setKind] = useState<PublicationKind>('Lookbook');
  const [collection, setCollection] = useState('');
  const [description, setDescription] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleanTitle = title.trim();
    if (!cleanTitle) return;
    const slug =
      cleanTitle
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '') || 'new';
    const cleanCollection = collection.trim() || cleanTitle;
    const publication: StudioPublicationRecord = {
      id: `publication-${slug}`,
      title: cleanTitle,
      kind,
      collection: cleanCollection,
      status: 'Submitted',
      stage: 'Awaiting editorial triage',
      progress: 40,
      submitted: 'Today',
      reviewer: 'Adorzia editorial',
      views: 0,
      tags: [kind],
      description:
        description.trim() ||
        'New publication submission awaiting editorial triage and administrative approval.',
      adminApproval: 'Not requested',
      feedback: [],
      history: [
        {
          id: `history-${slug}-1`,
          date: 'Today',
          event: 'Submitted for publication',
          actor: 'Amara Okafor',
          status: 'Submitted',
        },
      ],
      attribution: [
        {
          id: `attribution-${slug}-1`,
          name: 'Amara Okafor',
          role: 'Designer',
          credit: 'Lead design credit',
          publicCredit: true,
          tone: 'accent',
        },
      ],
    };
    onSubmitPublication(publication);
    setTitle('');
    setKind('Lookbook');
    setCollection('');
    setDescription('');
  }

  return (
    <DashboardCard
      span={4}
      eyebrow="New submission"
      title="Submit for publication"
      description="Send a lookbook, editorial or campaign into the approval pipeline."
      actions={<Badge variant="muted">Pipeline entry</Badge>}
      footer={
        <p className="text-[11px] leading-relaxed text-muted-foreground">
          Submissions enter editorial triage, then administrative approval
          before appearing on Adorzia's public website.
        </p>
      }
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <label className="flex flex-col gap-1 text-xs">
          <span className="font-medium text-muted-foreground">Title</span>
          <input
            type="text"
            required
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="e.g. Resort Tailoring 27 Lookbook"
            className={INPUT_CLASS}
          />
        </label>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="flex flex-col gap-1 text-xs">
            <span className="font-medium text-muted-foreground">Type</span>
            <select
              value={kind}
              onChange={(event) =>
                setKind(event.target.value as PublicationKind)
              }
              className={INPUT_CLASS}
            >
              {PUBLICATION_KINDS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1 text-xs">
            <span className="font-medium text-muted-foreground">
              Collection
            </span>
            <input
              type="text"
              value={collection}
              onChange={(event) => setCollection(event.target.value)}
              placeholder="e.g. Atelier Noir · SS27"
              className={INPUT_CLASS}
            />
          </label>
        </div>
        <label className="flex flex-col gap-1 text-xs">
          <span className="font-medium text-muted-foreground">
            Short description
          </span>
          <textarea
            rows={2}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="What should editors know about this work?"
            className="min-h-16 w-full rounded-button border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </label>
        <Button type="submit" variant="primary" size="sm">
          <PenLine aria-hidden="true" className="size-3.5" />
          Submit for publication
        </Button>
      </form>
    </DashboardCard>
  );
}

/* --------------------------------------------------------------------------
 * My publications
 * ------------------------------------------------------------------------ */

export interface MyPublicationsPanelProps {
  publications: readonly StudioPublicationRecord[];
  filter: PublicationStatusFilter;
  selectedId: string;
  onFilterChange: (filter: PublicationStatusFilter) => void;
  onSelect: (publicationId: string) => void;
  onSubmitForApproval: (publicationId: string) => void;
}

/** My publications: every submission with status filters and approval actions. */
export function MyPublicationsPanel({
  publications,
  filter,
  selectedId,
  onFilterChange,
  onSelect,
  onSubmitForApproval,
}: MyPublicationsPanelProps) {
  const visiblePublications = useMemo(
    () =>
      publications.filter((publication) =>
        matchesPublicationFilter(publication, filter),
      ),
    [filter, publications],
  );

  const tabs = [
    { id: 'all', label: 'All', badge: publications.length },
    ...PUBLICATION_FILTERS.map((status) => ({
      id: status,
      label: status,
      badge: publications.filter((publication) =>
        matchesPublicationFilter(publication, status),
      ).length,
    })),
  ];

  return (
    <DashboardCard
      span={8}
      eyebrow="My publications"
      title="My publications"
      description="Every lookbook, editorial and campaign moving through editorial and administrative approval."
      actions={
        <Tabs
          ariaLabel="Filter publications by status"
          value={filter}
          onChange={(value) => onFilterChange(value as PublicationStatusFilter)}
          items={tabs}
        />
      }
      footer={
        <span className="text-[11px] text-muted-foreground">
          Select a submission to inspect its details, reviewer feedback,
          attribution and publication history.
        </span>
      }
    >
      {visiblePublications.length === 0 ? (
        <EmptyState
          compact
          title="No publications in this view"
          description="Switch status filters or submit a new publication to get started."
          icon={<BookOpen className="size-4" />}
        />
      ) : (
        <ul className="flex flex-col gap-3">
          {visiblePublications.map((publication) => {
            const selected = publication.id === selectedId;
            return (
              <li
                key={publication.id}
                className={cn(
                  'flex flex-col gap-3 rounded-card border p-4 lg:flex-row lg:items-start lg:justify-between',
                  selected
                    ? 'border-accent/60 bg-accent/10'
                    : 'border-border bg-background/60',
                )}
              >
                <div className="flex min-w-0 flex-1 flex-col gap-3 sm:flex-row">
                  <span className="relative block h-24 w-20 shrink-0 overflow-hidden rounded-button border border-border bg-muted sm:h-28 sm:w-24">
                    <img
                      src={PUBLICATION_KIND_COVER[publication.kind].src}
                      alt={PUBLICATION_KIND_COVER[publication.kind].alt}
                      loading="lazy"
                      decoding="async"
                      className="img-zoom size-full object-cover"
                    />
                  </span>
                  <div className="flex min-w-0 flex-1 flex-col gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="muted">{publication.kind}</Badge>
                      <Badge
                        variant={PUBLICATION_STATUS_BADGE[publication.status]}
                      >
                        {publication.status}
                      </Badge>
                      <span className="text-[11px] text-muted-foreground">
                        {publication.collection}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        {publication.title}
                      </p>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {publication.stage} · Reviewer: {publication.reviewer} ·
                        Submitted {publication.submitted}
                      </p>
                    </div>
                    {publication.note ? (
                      <p className="rounded-button border border-warning/30 bg-warning/10 px-3 py-2 text-xs text-warning-text">
                        {publication.note}
                      </p>
                    ) : null}
                    <div className="flex flex-wrap gap-1.5">
                      {publication.tags.map((tag) => (
                        <Badge key={tag} variant="muted">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex w-full shrink-0 flex-col gap-3 lg:w-72">
                  <ProgressIndicator
                    value={publication.progress}
                    label="Approval progress"
                    tone={PUBLICATION_STATUS_TONE[publication.status]}
                  />
                  {publication.views > 0 ? (
                    <p className="inline-flex items-center gap-1.5 text-[11px] text-muted-foreground">
                      <Eye aria-hidden="true" className="size-3.5" />
                      {publication.views.toLocaleString('en-US')} views
                    </p>
                  ) : null}
                  <div className="flex flex-wrap items-center gap-2">
                    <Button
                      type="button"
                      variant={selected ? 'primary' : 'secondary'}
                      size="sm"
                      aria-pressed={selected}
                      aria-label={`View details for ${publication.title}`}
                      onClick={() => onSelect(publication.id)}
                    >
                      <FileText aria-hidden="true" className="size-3.5" />
                      View details
                    </Button>
                    {publication.status === 'Draft' ||
                    publication.status === 'Changes requested' ? (
                      <Button
                        type="button"
                        variant="secondary"
                        size="sm"
                        onClick={() => onSubmitForApproval(publication.id)}
                      >
                        <Send aria-hidden="true" className="size-3.5" />
                        Submit for approval
                      </Button>
                    ) : publication.status === 'Published' ? (
                      <p className="inline-flex items-center gap-1.5 text-[11px] font-medium text-success-text">
                        <Check aria-hidden="true" className="size-3.5" />
                        Live on Adorzia
                      </p>
                    ) : null}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </DashboardCard>
  );
}

/* --------------------------------------------------------------------------
 * Publication details
 * ------------------------------------------------------------------------ */

/** Publication details: full record for the selected submission. */
export function PublicationDetailsPanel({
  publication,
}: {
  publication: StudioPublicationRecord;
}) {
  return (
    <DashboardCard
      span={8}
      eyebrow="Publication details"
      title="Publication details"
      description="The complete record for the selected submission."
      actions={
        <div className="flex flex-wrap items-center gap-1.5">
          <Badge variant="muted">{publication.kind}</Badge>
          <Badge variant={PUBLICATION_STATUS_BADGE[publication.status]}>
            {publication.status}
          </Badge>
        </div>
      }
      footer={
        <span className="text-[11px] text-muted-foreground">
          Approved content can appear on Adorzia's public website following
          administrative approval.
        </span>
      }
    >
      <div className="flex flex-col gap-4">
        <div className="relative isolate aspect-[16/7] overflow-hidden rounded-card border border-border bg-muted">
          <img
            src={PUBLICATION_KIND_COVER[publication.kind].src}
            alt={PUBLICATION_KIND_COVER[publication.kind].alt}
            loading="lazy"
            decoding="async"
            className="img-zoom size-full object-cover"
          />
          <div
            aria-hidden="true"
            className="scrim-bottom pointer-events-none absolute inset-0"
          />
          <p className="absolute inset-x-0 bottom-0 p-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-white">
            {publication.kind} · {publication.collection}
          </p>
        </div>
        <div>
          <p className="text-base font-semibold text-foreground">
            {publication.title}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {publication.collection}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {publication.description}
          </p>
        </div>

        {publication.note ? (
          <p className="rounded-button border border-warning/30 bg-warning/10 px-3 py-2 text-xs text-warning-text">
            {publication.note}
          </p>
        ) : null}

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-button border border-border bg-background/60 px-3.5 py-3">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Stage
            </p>
            <p className="mt-1 text-xs font-medium text-foreground">
              {publication.stage}
            </p>
          </div>
          <div className="rounded-button border border-border bg-background/60 px-3.5 py-3">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Reviewer
            </p>
            <p className="mt-1 text-xs font-medium text-foreground">
              {publication.reviewer}
            </p>
          </div>
          <div className="rounded-button border border-border bg-background/60 px-3.5 py-3">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Submitted
            </p>
            <p className="mt-1 text-xs font-medium text-foreground">
              {publication.submitted}
            </p>
          </div>
          <div className="rounded-button border border-border bg-background/60 px-3.5 py-3">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Administrative approval
            </p>
            <div className="mt-1">
              <Badge
                variant={
                  PUBLICATION_ADMIN_APPROVAL_BADGE[publication.adminApproval]
                }
              >
                {publication.adminApproval}
              </Badge>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-muted-foreground">
          {publication.publishedDate ? (
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays aria-hidden="true" className="size-3.5" />
              {publication.publishedDate}
            </span>
          ) : null}
          {publication.publicUrl ? (
            <span className="inline-flex items-center gap-1.5">
              <Globe aria-hidden="true" className="size-3.5" />
              {publication.publicUrl}
            </span>
          ) : null}
          <span className="inline-flex items-center gap-1.5">
            <Eye aria-hidden="true" className="size-3.5" />
            {publication.views.toLocaleString('en-US')} views
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {publication.tags.map((tag) => (
            <Badge key={tag} variant="muted">
              {tag}
            </Badge>
          ))}
        </div>
      </div>
    </DashboardCard>
  );
}

/* --------------------------------------------------------------------------
 * Pipeline panels
 * ------------------------------------------------------------------------ */

/** Under review: submissions awaiting editorial triage or brand sign-off. */
export function UnderReviewPanel({
  publications,
}: {
  publications: readonly StudioPublicationRecord[];
}) {
  return (
    <DashboardCard
      span={4}
      eyebrow="Pipeline"
      title="Under review"
      description="Submissions awaiting editorial triage or brand sign-off."
      actions={
        <div className="flex items-center gap-2">
          <IconMedallion icon={Clock} tone="warning" size="sm" />
          <Badge variant="muted">{publications.length} in review</Badge>
        </div>
      }
    >
      {publications.length === 0 ? (
        <EmptyState
          compact
          title="Nothing under review"
          description="Submitted publications will appear here while editors review them."
          icon={<Clock className="size-4" />}
        />
      ) : (
        <ul className="flex flex-col gap-2.5">
          {publications.map((publication) => (
            <li
              key={publication.id}
              className="flex flex-col gap-2 rounded-button border border-border bg-background/60 p-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-foreground">
                    {publication.title}
                  </p>
                  <p className="mt-0.5 text-[11px] text-muted-foreground">
                    {publication.stage}
                  </p>
                </div>
                <Badge variant={PUBLICATION_STATUS_BADGE[publication.status]}>
                  {publication.status}
                </Badge>
              </div>
              <ProgressIndicator
                value={publication.progress}
                label="Approval progress"
                tone="warning"
              />
              <p className="text-[11px] text-muted-foreground">
                Reviewer {publication.reviewer} · Submitted{' '}
                {publication.submitted}
              </p>
            </li>
          ))}
        </ul>
      )}
    </DashboardCard>
  );
}

export interface RevisionRequestedPanelProps {
  publications: readonly StudioPublicationRecord[];
  onSubmitForApproval: (publicationId: string) => void;
}

/** Revision requested: submissions that need changes before approval. */
export function RevisionRequestedPanel({
  publications,
  onSubmitForApproval,
}: RevisionRequestedPanelProps) {
  return (
    <DashboardCard
      span={4}
      eyebrow="Pipeline"
      title="Revision requested"
      description="Submissions that need changes before editorial approval."
      actions={
        <div className="flex items-center gap-2">
          <IconMedallion icon={RefreshCw} tone="warning" size="sm" />
          <Badge variant="muted">{publications.length} revisions</Badge>
        </div>
      }
    >
      {publications.length === 0 ? (
        <EmptyState
          compact
          title="No revisions requested"
          description="Submissions needing changes will appear here with reviewer notes."
          icon={<AlertCircle className="size-4" />}
        />
      ) : (
        <ul className="flex flex-col gap-2.5">
          {publications.map((publication) => (
            <li
              key={publication.id}
              className="flex flex-col gap-2 rounded-button border border-warning/30 bg-warning/10 p-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-foreground">
                    {publication.title}
                  </p>
                  <p className="mt-0.5 text-[11px] text-muted-foreground">
                    {publication.kind} · {publication.collection}
                  </p>
                </div>
                <Badge variant={PUBLICATION_STATUS_BADGE[publication.status]}>
                  {publication.status}
                </Badge>
              </div>
              {publication.note ? (
                <p className="text-xs leading-relaxed text-warning-text">
                  {publication.note}
                </p>
              ) : null}
              <p className="text-[11px] text-muted-foreground">
                Reviewer {publication.reviewer} · Submitted{' '}
                {publication.submitted}
              </p>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                className="self-start"
                onClick={() => onSubmitForApproval(publication.id)}
              >
                <RefreshCw aria-hidden="true" className="size-3.5" />
                Submit for approval
              </Button>
            </li>
          ))}
        </ul>
      )}
    </DashboardCard>
  );
}

/** Approved publications: cleared submissions awaiting or ready for release. */
export function ApprovedPublicationsPanel({
  publications,
}: {
  publications: readonly StudioPublicationRecord[];
}) {
  return (
    <DashboardCard
      span={4}
      eyebrow="Pipeline"
      title="Approved publications"
      description="Cleared by editorial and ready for the public website."
      actions={
        <div className="flex items-center gap-2">
          <IconMedallion icon={FileCheck} tone="success" size="sm" />
          <Badge variant="muted">{publications.length} approved</Badge>
        </div>
      }
      footer={
        <span className="text-[11px] leading-relaxed text-muted-foreground">
          Approved content can appear on Adorzia's public website following
          administrative approval.
        </span>
      }
    >
      {publications.length === 0 ? (
        <EmptyState
          compact
          title="No approved publications"
          description="Approved lookbooks, editorials and campaigns will appear here."
          icon={<BadgeCheck className="size-4" />}
        />
      ) : (
        <ul className="flex flex-col gap-2.5">
          {publications.map((publication) => (
            <li
              key={publication.id}
              className="flex flex-col gap-2 rounded-button border border-border bg-background/60 p-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-foreground">
                    {publication.title}
                  </p>
                  <p className="mt-0.5 text-[11px] text-muted-foreground">
                    {publication.kind} ·{' '}
                    {publication.publishedDate ?? publication.stage}
                  </p>
                </div>
                <Badge variant={PUBLICATION_STATUS_BADGE[publication.status]}>
                  {publication.status}
                </Badge>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <Badge
                  variant={
                    PUBLICATION_ADMIN_APPROVAL_BADGE[publication.adminApproval]
                  }
                >
                  <FileCheck aria-hidden="true" className="size-3" />
                  Admin {publication.adminApproval.toLowerCase()}
                </Badge>
                {publication.publicUrl ? (
                  <Badge variant="muted">{publication.publicUrl}</Badge>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      )}
    </DashboardCard>
  );
}

/** Rejected submissions: submissions that did not pass editorial review. */
export function RejectedSubmissionsPanel({
  publications,
}: {
  publications: readonly StudioPublicationRecord[];
}) {
  return (
    <DashboardCard
      span={4}
      eyebrow="Pipeline"
      title="Rejected submissions"
      description="Submissions that did not pass editorial review, with reasons."
      actions={
        <div className="flex items-center gap-2">
          <IconMedallion icon={AlertCircle} tone="danger" size="sm" />
          <Badge variant="muted">{publications.length} rejected</Badge>
        </div>
      }
    >
      {publications.length === 0 ? (
        <EmptyState
          compact
          title="No rejected submissions"
          description="Rejected submissions and reviewer reasons will appear here."
          icon={<AlertCircle className="size-4" />}
        />
      ) : (
        <ul className="flex flex-col gap-2.5">
          {publications.map((publication) => (
            <li
              key={publication.id}
              className="flex flex-col gap-2 rounded-button border border-error/30 bg-error/10 p-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-foreground">
                    {publication.title}
                  </p>
                  <p className="mt-0.5 text-[11px] text-muted-foreground">
                    {publication.kind} · Submitted {publication.submitted}
                  </p>
                </div>
                <Badge variant={PUBLICATION_STATUS_BADGE[publication.status]}>
                  {publication.status}
                </Badge>
              </div>
              {publication.note ? (
                <p className="text-xs leading-relaxed text-error-text">
                  {publication.note}
                </p>
              ) : null}
              <p className="text-[11px] text-muted-foreground">
                Reviewer {publication.reviewer}
              </p>
            </li>
          ))}
        </ul>
      )}
    </DashboardCard>
  );
}

/* --------------------------------------------------------------------------
 * Published designs and editorial features
 * ------------------------------------------------------------------------ */

/** Published designs: individual designs live on Adorzia after admin approval. */
export function PublishedDesignsPanel({
  designs,
}: {
  designs: readonly PublishedDesign[];
}) {
  return (
    <DashboardCard
      span={6}
      eyebrow="Public catalogue"
      title="Published designs"
      description="Individual designs live on Adorzia once administrative approval is granted."
      actions={<Badge variant="muted">{designs.length} designs</Badge>}
    >
      <ul className="grid gap-3 sm:grid-cols-2">
        {designs.map((design) => {
          const cover = getDesignCover(design);
          return (
            <li
              key={design.id}
              className="flex flex-col gap-2 overflow-hidden rounded-button border border-border bg-background/60"
            >
              <div className="relative isolate aspect-[4/3] overflow-hidden bg-muted">
                <img
                  src={cover.src}
                  alt={cover.alt}
                  loading="lazy"
                  decoding="async"
                  className="img-zoom size-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="scrim-bottom pointer-events-none absolute inset-0"
                />
              </div>
              <div className="flex flex-col gap-2 p-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-foreground">
                      {design.title}
                    </p>
                    <p className="mt-0.5 text-[11px] text-muted-foreground">
                      {design.collection} · {design.category}
                    </p>
                  </div>
                  <Badge variant={PUBLISHED_DESIGN_STATUS_BADGE[design.status]}>
                    {design.status}
                  </Badge>
                </div>
                <p className="text-[11px] text-muted-foreground">
                  {design.publishedDate}
                </p>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <Eye aria-hidden="true" className="size-3" />
                    {design.views.toLocaleString('en-US')} views
                  </span>
                  <span>{design.saves} saves</span>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </DashboardCard>
  );
}

/** Editorial features: stories and campaigns featuring the designer's work. */
export function EditorialFeaturesPanel({
  features,
}: {
  features: readonly EditorialFeature[];
}) {
  return (
    <DashboardCard
      span={6}
      eyebrow="Press and stories"
      title="Editorial features"
      description="Spotlight placements, interviews and campaign features built around your publications."
      actions={<Badge variant="muted">{features.length} features</Badge>}
    >
      <ul className="flex flex-col gap-2.5">
        {features.map((feature) => {
          const art = getBrandImagery(feature.id);
          return (
            <li
              key={feature.id}
              className="flex flex-col gap-3 rounded-button border border-border bg-background/60 p-3 sm:flex-row"
            >
              <span className="relative block h-24 w-full shrink-0 overflow-hidden rounded-button border border-border bg-muted sm:h-20 sm:w-24">
                <img
                  src={art.src}
                  alt={art.alt}
                  loading="lazy"
                  decoding="async"
                  className="img-zoom size-full object-cover"
                />
              </span>
              <div className="flex min-w-0 flex-1 flex-col gap-2">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-foreground">
                      {feature.title}
                    </p>
                    <p className="mt-0.5 text-[11px] text-muted-foreground">
                      {feature.outlet} · {feature.date}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <Badge variant="muted">{feature.kind}</Badge>
                    <Badge
                      variant={EDITORIAL_FEATURE_STATUS_BADGE[feature.status]}
                    >
                      {feature.status}
                    </Badge>
                  </div>
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {feature.summary}
                </p>
                {feature.views > 0 ? (
                  <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                    <Newspaper aria-hidden="true" className="size-3" />
                    {feature.views.toLocaleString('en-US')} views
                  </span>
                ) : null}
              </div>
            </li>
          );
        })}
      </ul>
    </DashboardCard>
  );
}

/* --------------------------------------------------------------------------
 * Reviewer feedback, history and attribution
 * ------------------------------------------------------------------------ */

/** Reviewer feedback: editorial and brand notes from every review round. */
export function ReviewerFeedbackPanel({
  publication,
}: {
  publication: StudioPublicationRecord;
}) {
  return (
    <DashboardCard
      span={8}
      eyebrow="Review notes"
      title="Reviewer feedback"
      description="Editorial and brand notes for the selected publication."
      actions={
        <Badge variant="muted">{publication.feedback.length} entries</Badge>
      }
      footer={
        <span className="text-[11px] text-muted-foreground">
          Notes for {publication.title} · {publication.reviewer}
        </span>
      }
    >
      {publication.feedback.length === 0 ? (
        <EmptyState
          compact
          title="No reviewer feedback yet"
          description="Feedback appears once editorial triage or brand review begins."
          icon={<MessageSquare className="size-4" />}
        />
      ) : (
        <ul className="grid gap-3 md:grid-cols-2">
          {publication.feedback.map((entry) => (
            <li
              key={entry.id}
              className="flex flex-col gap-2 rounded-button border border-border bg-background/60 p-3.5"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-foreground">
                    {entry.reviewer}
                  </p>
                  <p className="mt-0.5 text-[11px] text-muted-foreground">
                    {entry.role}
                  </p>
                </div>
                <Badge variant={entry.variant}>{entry.decision}</Badge>
              </div>
              <p className="text-xs leading-relaxed text-muted-foreground">
                {entry.note}
              </p>
              <p className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                {entry.date}
              </p>
            </li>
          ))}
        </ul>
      )}
    </DashboardCard>
  );
}

/** Creative attribution: credits attached to the selected publication. */
export function CreativeAttributionPanel({
  publication,
}: {
  publication: StudioPublicationRecord;
}) {
  return (
    <DashboardCard
      span={4}
      eyebrow="Credits"
      title="Creative attribution"
      description="Credits attached to the selected publication when it appears publicly."
      actions={
        <Badge variant="muted">{publication.attribution.length} credits</Badge>
      }
      footer={
        <span className="text-[11px] text-muted-foreground">
          Public credits appear alongside approved content on Adorzia.
        </span>
      }
    >
      {publication.attribution.length === 0 ? (
        <EmptyState
          compact
          title="No attribution yet"
          description="Add collaborators and contributors before publishing."
          icon={<UsersRound className="size-4" />}
        />
      ) : (
        <ul className="flex flex-col gap-2.5">
          {publication.attribution.map((entry) => (
            <li
              key={entry.id}
              className="flex items-start gap-3 rounded-button border border-border bg-background/60 p-3"
            >
              <span
                aria-hidden="true"
                className={cn(
                  'inline-flex size-9 shrink-0 items-center justify-center rounded-button text-[11px] font-semibold',
                  SOFT_TONE[entry.tone],
                )}
              >
                {entry.name
                  .split(/\s+/)
                  .slice(0, 2)
                  .map((part) => part[0]?.toUpperCase() ?? '')
                  .join('')}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <p className="truncate text-sm font-medium text-foreground">
                    {entry.name}
                  </p>
                  <Badge
                    variant={entry.publicCredit ? 'success' : 'muted'}
                    className="shrink-0"
                  >
                    {entry.publicCredit ? 'Public credit' : 'Internal credit'}
                  </Badge>
                </div>
                <p className="mt-0.5 text-[11px] text-muted-foreground">
                  {entry.role} · {entry.credit}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </DashboardCard>
  );
}

/** Publication history: every status change and decision for the selected publication. */
export function PublicationHistoryPanel({
  publication,
}: {
  publication: StudioPublicationRecord;
}) {
  return (
    <DashboardCard
      span={12}
      eyebrow="Timeline"
      title="Publication history"
      description="Every status change, review decision and release milestone for the selected publication."
      actions={
        <Badge variant="muted">{publication.history.length} events</Badge>
      }
      footer={
        <span className="text-[11px] text-muted-foreground">
          History for {publication.title}
        </span>
      }
    >
      {publication.history.length === 0 ? (
        <EmptyState
          compact
          title="No publication history yet"
          description="Status changes will be recorded here as the submission moves forward."
          icon={<History className="size-4" />}
        />
      ) : (
        <ol className="grid gap-3 md:grid-cols-2">
          {publication.history.map((entry) => (
            <li
              key={entry.id}
              className="flex items-start gap-3 rounded-button border border-border bg-background/60 p-3.5"
            >
              <span
                aria-hidden="true"
                className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-border bg-card text-muted-foreground"
              >
                <History className="size-3.5" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <p className="text-sm font-medium text-foreground">
                    {entry.event}
                  </p>
                  <Badge variant={PUBLICATION_STATUS_BADGE[entry.status]}>
                    {entry.status}
                  </Badge>
                </div>
                <p className="mt-0.5 text-[11px] text-muted-foreground">
                  {entry.date} · {entry.actor}
                </p>
              </div>
            </li>
          ))}
        </ol>
      )}
    </DashboardCard>
  );
}
