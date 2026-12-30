import {
  Archive,
  ArrowRight,
  Eye,
  FilePenLine,
  FolderKanban,
  Globe,
  Lock,
  Pencil,
  Plus,
} from 'lucide-react';
import {
  Badge,
  DashboardCard,
  EmptyState,
  Link,
  buttonVariants,
  cn,
  type DashboardTone,
} from '@adorzia/ui';

import {
  getPortfolioStats,
  formatPortfolioDate,
  PORTFOLIO_VISIBILITY_LABELS,
  PORTFOLIO_VISIBILITY_OPTIONS,
  type PortfolioVisibility,
} from '../../portfolio/model/portfolio';
import {
  PortfolioCategoryBadge,
  PortfolioVisibilityBadge,
} from '../../portfolio/components/PortfolioBadges';
import { usePortfolioStore } from '../../portfolio/store/usePortfolioStore';
import {
  PORTFOLIO_ARCHIVED_DESIGNS,
  PORTFOLIO_COLLECTIONS,
} from '../../../data/portfolioPassport';

type BadgeVariant =
  | 'default'
  | 'muted'
  | 'gold'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info';

const SOFT_TONE: Record<DashboardTone, string> = {
  primary: 'bg-primary/10 text-primary',
  accent: 'bg-accent/15 text-gold-text',
  info: 'bg-info/10 text-info-text',
  success: 'bg-success/10 text-success-text',
  warning: 'bg-warning/10 text-warning-text',
  danger: 'bg-error/10 text-error-text',
  muted: 'bg-muted-foreground/10 text-muted-foreground',
};

const COLLECTION_VISIBILITY_BADGE: Record<
  'Public' | 'Private' | 'Mixed',
  BadgeVariant
> = {
  Public: 'success',
  Private: 'muted',
  Mixed: 'info',
};

const VISIBILITY_BADGE: Record<PortfolioVisibility, BadgeVariant> = {
  public: 'success',
  draft: 'warning',
  private: 'muted',
};

const LINK_ACTION_CLASS =
  'inline-flex items-center gap-1 text-xs font-medium text-link underline-offset-4 hover:underline';

function sortedByUpdated(
  projects: ReturnType<typeof usePortfolioStore.getState>['projects'],
) {
  return [...projects].sort(
    (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
  );
}

/** All designs: catalogue of portfolio projects with detail and edit actions. */
export function AllDesignsPanel() {
  const projects = usePortfolioStore((state) => state.projects);
  const ordered = sortedByUpdated(projects).slice(0, 5);

  return (
    <DashboardCard
      span={8}
      eyebrow="Portfolio"
      title="All designs"
      description="Every project in your portfolio, from first sketch to published piece."
      actions={
        <Link to="/portfolio/designs" className={LINK_ACTION_CLASS}>
          Open portfolio manager
          <ArrowRight aria-hidden="true" className="size-3.5" />
        </Link>
      }
      footer={
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
          <span>
            Showing {ordered.length} of {projects.length} designs
          </span>
          <Link to="/portfolio/designs/new" className={LINK_ACTION_CLASS}>
            <Plus aria-hidden="true" className="size-3.5" />
            Create design
          </Link>
        </div>
      }
    >
      {ordered.length === 0 ? (
        <EmptyState
          title="No designs yet"
          description="Create your first design to start building your public portfolio."
          action={
            <Link
              to="/portfolio/designs/new"
              className={buttonVariants({ variant: 'primary', size: 'sm' })}
            >
              Create design
            </Link>
          }
        />
      ) : (
        <ul className="flex flex-col divide-y divide-border">
          {ordered.map((project) => (
            <li
              key={project.id}
              className="flex flex-col gap-2 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="truncate text-sm font-medium text-foreground">
                    {project.title}
                  </p>
                  <PortfolioCategoryBadge categoryId={project.categoryId} />
                  <PortfolioVisibilityBadge visibility={project.visibility} />
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  {project.season} · {project.year} · Updated{' '}
                  {formatPortfolioDate(project.updatedAt)}
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-2">
                <Link
                  to={`/portfolio/designs/${project.id}`}
                  aria-label={`Design details for ${project.title}`}
                  className={buttonVariants({ variant: 'ghost', size: 'sm' })}
                >
                  <Eye aria-hidden="true" className="size-3.5" />
                  Design details
                </Link>
                <Link
                  to={`/portfolio/designs/${project.id}/edit`}
                  aria-label={`Edit design: ${project.title}`}
                  className={buttonVariants({
                    variant: 'secondary',
                    size: 'sm',
                  })}
                >
                  <Pencil aria-hidden="true" className="size-3.5" />
                  Edit design
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}
    </DashboardCard>
  );
}

/** Create design and quick links into the portfolio editor and detail pages. */
export function PortfolioDesignActionsPanel() {
  const projects = usePortfolioStore((state) => state.projects);
  const recent = sortedByUpdated(projects)[0];
  const editHref = recent
    ? `/portfolio/designs/${recent.id}/edit`
    : '/portfolio/designs/new';
  const detailHref = recent ? `/portfolio/designs/${recent.id}` : '/portfolio/designs';

  return (
    <DashboardCard
      span={4}
      eyebrow="Design studio"
      title="Create design"
      description="Start a new piece or jump straight back into recent work."
    >
      <div className="flex flex-col gap-3">
        <Link
          to="/portfolio/designs/new"
          className={buttonVariants({ variant: 'primary', size: 'sm' })}
        >
          <Plus aria-hidden="true" className="size-3.5" />
          Create design
        </Link>
        <Link
          to={editHref}
          className={buttonVariants({ variant: 'secondary', size: 'sm' })}
        >
          <FilePenLine aria-hidden="true" className="size-3.5" />
          Edit design
        </Link>
        <Link
          to={detailHref}
          className={buttonVariants({ variant: 'ghost', size: 'sm' })}
        >
          <Eye aria-hidden="true" className="size-3.5" />
          Design details
        </Link>
        <div className="mt-1 rounded-button border border-border bg-background/60 p-3 text-xs text-muted-foreground">
          <p className="font-medium text-foreground">Ready to publish faster</p>
          <p className="mt-1 leading-relaxed">
            Add a cover, document your process and choose public or private
            visibility before sharing.
          </p>
        </div>
      </div>
    </DashboardCard>
  );
}

/** Portfolio collections: grouped bodies of work across seasons. */
export function PortfolioCollectionsPanel() {
  const projects = usePortfolioStore((state) => state.projects);

  return (
    <DashboardCard
      span={8}
      eyebrow="Curation"
      title="Portfolio collections"
      description="Curated collections that group related designs for brands and editors."
      actions={
        <Link to="/portfolio/collections" className={LINK_ACTION_CLASS}>
          Manage collections
        </Link>
      }
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {PORTFOLIO_COLLECTIONS.map((collection) => {
          const count = collection.projectIds.filter((projectId) =>
            projects.some((project) => project.id === projectId),
          ).length;
          const firstProject = collection.projectIds
            .map((projectId) =>
              projects.find((project) => project.id === projectId),
            )
            .find(Boolean);
          const collectionHref = firstProject
            ? `/portfolio/designs/${firstProject.id}`
            : '/portfolio/collections';
          return (
            <article
              key={collection.id}
              className="flex min-w-0 flex-col gap-2 rounded-button border border-border bg-background/60 p-3.5"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-foreground">
                    {collection.name}
                  </p>
                  <p className="mt-0.5 text-[11px] text-muted-foreground">
                    {collection.season} · {collection.updated}
                  </p>
                </div>
                <Badge
                  variant={COLLECTION_VISIBILITY_BADGE[collection.visibility]}
                >
                  {collection.visibility}
                </Badge>
              </div>
              <p className="text-xs leading-relaxed text-muted-foreground">
                {collection.description}
              </p>
              <div className="mt-auto flex items-center justify-between gap-2">
                <span
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-medium',
                    SOFT_TONE[collection.tone],
                  )}
                >
                  <FolderKanban aria-hidden="true" className="size-3.5" />
                  {count} designs
                </span>
                <Link to={collectionHref} className={LINK_ACTION_CLASS}>
                  Open collection
                  <ArrowRight aria-hidden="true" className="size-3.5" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </DashboardCard>
  );
}

/** Drafts: work-in-progress designs that are private until published. */
export function PortfolioDraftsPanel() {
  const projects = usePortfolioStore((state) => state.projects);
  const drafts = sortedByUpdated(
    projects.filter((project) => project.visibility === 'draft'),
  );

  return (
    <DashboardCard
      span={4}
      eyebrow="Work in progress"
      title="Drafts"
      description="Private working copies that are not yet visible on your profile."
      actions={<Badge variant="warning">{drafts.length} drafts</Badge>}
    >
      {drafts.length === 0 ? (
        <EmptyState
          title="No drafts"
          description="New designs saved as drafts will appear here."
        />
      ) : (
        <ul className="flex flex-col divide-y divide-border">
          {drafts.map((draft) => (
            <li
              key={draft.id}
              className="flex flex-col gap-2 py-3 first:pt-0 last:pb-0"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-foreground">
                    {draft.title}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {draft.season} · Updated{' '}
                    {formatPortfolioDate(draft.updatedAt)}
                  </p>
                </div>
                <PortfolioVisibilityBadge visibility={draft.visibility} />
              </div>
              <div className="flex items-center gap-2">
                <Link
                  to={`/portfolio/designs/${draft.id}/edit`}
                  className={buttonVariants({
                    variant: 'secondary',
                    size: 'sm',
                  })}
                >
                  <Pencil aria-hidden="true" className="size-3.5" />
                  Edit design
                </Link>
                <Link
                  to={`/portfolio/designs/${draft.id}`}
                  className={buttonVariants({ variant: 'ghost', size: 'sm' })}
                >
                  Design details
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}
      <div className="mt-3 border-t border-border pt-3">
        <Link to="/portfolio/designs/new" className={LINK_ACTION_CLASS}>
          <Plus aria-hidden="true" className="size-3.5" />
          Start a new draft
        </Link>
      </div>
    </DashboardCard>
  );
}

/** Archived designs: retired portfolio pieces kept out of the public view. */
export function PortfolioArchivedPanel() {
  return (
    <DashboardCard
      span={4}
      eyebrow="Library"
      title="Archived designs"
      description="Retired pieces kept private and searchable for future reference."
      actions={
        <Badge variant="muted">
          {PORTFOLIO_ARCHIVED_DESIGNS.length} archived
        </Badge>
      }
    >
      <ul className="flex flex-col divide-y divide-border">
        {PORTFOLIO_ARCHIVED_DESIGNS.map((design) => (
          <li
            key={design.id}
            className="flex flex-col gap-1.5 py-3 first:pt-0 last:pb-0"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-foreground">
                  {design.title}
                </p>
                <p className="mt-0.5 text-[11px] text-muted-foreground">
                  {design.category} · {design.season}
                </p>
              </div>
              <span
                className={cn(
                  'inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium',
                  SOFT_TONE[design.tone],
                )}
              >
                <Archive aria-hidden="true" className="size-3" />
                Archived
              </span>
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">
              {design.reason}
            </p>
            <p className="text-[11px] text-muted-foreground">
              Archived {design.archivedAt}
            </p>
          </li>
        ))}
      </ul>
      <div className="mt-3 border-t border-border pt-3">
        <Link to="/portfolio/designs" className={LINK_ACTION_CLASS}>
          Manage archive
          <ArrowRight aria-hidden="true" className="size-3.5" />
        </Link>
      </div>
    </DashboardCard>
  );
}

const VISIBILITY_ICON = {
  public: Globe,
  draft: FilePenLine,
  private: Lock,
} as const;

/** Public/private visibility controls for each portfolio design. */
export function PortfolioVisibilityPanel() {
  const projects = usePortfolioStore((state) => state.projects);
  const setVisibility = usePortfolioStore((state) => state.setVisibility);
  const stats = getPortfolioStats(projects);
  const ordered = sortedByUpdated(projects).slice(0, 4);

  return (
    <DashboardCard
      span={8}
      eyebrow="Visibility"
      title="Public/private visibility"
      description="Choose what brands, editors and visitors can see on your public profile."
    >
      <div className="grid gap-2 sm:grid-cols-3">
        <div className="rounded-button border border-border bg-background/60 px-3 py-2">
          <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
            Public
          </p>
          <p className="mt-0.5 text-sm font-semibold text-foreground">
            {stats.published} designs
          </p>
        </div>
        <div className="rounded-button border border-border bg-background/60 px-3 py-2">
          <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
            Draft
          </p>
          <p className="mt-0.5 text-sm font-semibold text-foreground">
            {stats.drafts} designs
          </p>
        </div>
        <div className="rounded-button border border-border bg-background/60 px-3 py-2">
          <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
            Private
          </p>
          <p className="mt-0.5 text-sm font-semibold text-foreground">
            {stats.privateCount} designs
          </p>
        </div>
      </div>

      <ul className="mt-4 flex flex-col divide-y divide-border">
        {ordered.map((project) => (
          <li
            key={project.id}
            className="flex flex-col gap-2 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-foreground">
                {project.title}
              </p>
              <div className="mt-1 flex items-center gap-2">
                <PortfolioCategoryBadge categoryId={project.categoryId} />
                <Badge variant={VISIBILITY_BADGE[project.visibility]}>
                  {PORTFOLIO_VISIBILITY_LABELS[project.visibility]}
                </Badge>
              </div>
            </div>
            <div
              role="group"
              aria-label={`Visibility for ${project.title}`}
              className="flex shrink-0 flex-wrap gap-1 rounded-button border border-border bg-background/60 p-1"
            >
              {PORTFOLIO_VISIBILITY_OPTIONS.map((option) => {
                const Icon = VISIBILITY_ICON[option.id];
                const active = project.visibility === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setVisibility(project.id, option.id)}
                    className={cn(
                      'inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                      active
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:bg-card hover:text-foreground',
                    )}
                  >
                    <Icon aria-hidden="true" className="size-3" />
                    {option.label}
                  </button>
                );
              })}
            </div>
          </li>
        ))}
      </ul>
    </DashboardCard>
  );
}
