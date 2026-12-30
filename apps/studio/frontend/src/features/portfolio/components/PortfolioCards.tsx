import { Bookmark, Clock, Eye, Pencil, Star, Trash2 } from 'lucide-react';
import { useState, type CSSProperties } from 'react';
import { Button, Link, buttonVariants, cn } from '@adorzia/ui';

import { SwatchRibbon } from '../../../components/editorial';
import {
  DEFAULT_PORTFOLIO_PALETTE,
  formatPortfolioCount,
  formatPortfolioDate,
  getCoverMedia,
  type PortfolioProject,
} from '../model/portfolio';
import {
  PortfolioCategoryBadge,
  PortfolioDisciplineBadge,
  PortfolioFeaturedBadge,
  PortfolioVisibilityBadge,
} from './PortfolioBadges';
import { PortfolioCover } from './PortfolioCover';

const STAT_CLASS =
  'inline-flex items-center gap-1 text-[11px] text-muted-foreground';

interface ProjectMetricsProps {
  project: PortfolioProject;
}

function ProjectMetrics({ project }: ProjectMetricsProps) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
      <span className={STAT_CLASS}>
        <Eye aria-hidden="true" className="size-3.5" />
        <span className="font-medium text-foreground">
          {formatPortfolioCount(project.views)}
        </span>
        views
      </span>
      <span className={STAT_CLASS}>
        <Bookmark aria-hidden="true" className="size-3.5" />
        <span className="font-medium text-foreground">
          {formatPortfolioCount(project.saves)}
        </span>
        saves
      </span>
      <span className={STAT_CLASS}>
        <Clock aria-hidden="true" className="size-3.5" />
        {formatPortfolioDate(project.updatedAt)}
      </span>
    </div>
  );
}

export interface FeaturedPortfolioCardProps {
  project: PortfolioProject;
  onToggleFeatured?: (id: string) => void;
}

/** Presentation card used in the Featured work strip of Portfolio Management. */
export function FeaturedPortfolioCard({
  project,
  onToggleFeatured,
}: FeaturedPortfolioCardProps) {
  const cover = getCoverMedia(project.media);
  const palette = cover?.palette ?? DEFAULT_PORTFOLIO_PALETTE;
  const detailHref = `/portfolio/designs/${project.id}`;
  const editHref = `/portfolio/designs/${project.id}/edit`;

  return (
    <article className="group hover-lift reveal-fade flex min-w-0 flex-col overflow-hidden rounded-card border border-accent/30 bg-card shadow-card transition-shadow hover:shadow-md">
      <Link
        to={detailHref}
        aria-label={`Open featured project ${project.title}`}
        className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
      >
        <PortfolioCover
          title={project.title}
          categoryId={project.categoryId}
          media={cover}
          aspectClassName="aspect-[16/10]"
        >
          <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
            <PortfolioFeaturedBadge />
            <PortfolioDisciplineBadge discipline={project.discipline} />
            <PortfolioCategoryBadge categoryId={project.categoryId} />
          </div>
        </PortfolioCover>
      </Link>

      <div className="flex flex-1 flex-col gap-2.5 p-4">
        <div className="min-w-0">
          <Link
            to={detailHref}
            className="font-sans text-sm font-semibold text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {project.title}
          </Link>
          <p className="mt-0.5 truncate text-xs text-muted-foreground">
            {project.tagline}
          </p>
        </div>

        <SwatchRibbon colors={palette} size="xs" />

        <div className="flex flex-wrap gap-1.5">
          {project.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-border bg-background px-2 py-0.5 text-[10px] font-medium text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-border pt-2.5">
          <ProjectMetrics project={project} />
          <div className="flex items-center gap-1.5">
            {onToggleFeatured ? (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                aria-label={`Remove ${project.title} from featured work`}
                aria-pressed={project.featured}
                onClick={() => onToggleFeatured(project.id)}
                className="h-7 px-2 text-gold-text"
              >
                <Star aria-hidden="true" className="size-3.5 fill-current" />
              </Button>
            ) : null}
            <Link
              to={editHref}
              aria-label={`Edit ${project.title}`}
              className={buttonVariants({ variant: 'secondary', size: 'sm' })}
            >
              <Pencil aria-hidden="true" className="size-3.5" />
              Edit
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

export interface PortfolioProjectCardProps {
  project: PortfolioProject;
  onToggleFeatured?: (id: string) => void;
  onDelete?: (id: string) => void;
  aspectClassName?: string;
  revealDelay?: number;
}

/** Management card for an individual project with quick actions. */
export function PortfolioProjectCard({
  project,
  onToggleFeatured,
  onDelete,
  aspectClassName = 'aspect-[16/10]',
  revealDelay,
}: PortfolioProjectCardProps) {
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const cover = getCoverMedia(project.media);
  const palette = cover?.palette ?? DEFAULT_PORTFOLIO_PALETTE;
  const detailHref = `/portfolio/designs/${project.id}`;
  const editHref = `/portfolio/designs/${project.id}/edit`;
  const style =
    revealDelay && revealDelay > 0
      ? ({ '--reveal-delay': `${revealDelay}ms` } as CSSProperties)
      : undefined;

  return (
    <article
      className="group hover-lift reveal-fade flex min-w-0 flex-col overflow-hidden rounded-card border border-border bg-card shadow-card transition-colors hover:border-accent/40"
      style={style}
    >
      <Link
        to={detailHref}
        aria-label={`Open project ${project.title}`}
        className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
      >
        <PortfolioCover
          title={project.title}
          categoryId={project.categoryId}
          media={cover}
          aspectClassName={aspectClassName}
        >
          <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
            <PortfolioDisciplineBadge discipline={project.discipline} />
            <PortfolioCategoryBadge categoryId={project.categoryId} />
            <PortfolioVisibilityBadge visibility={project.visibility} />
            {project.featured ? <PortfolioFeaturedBadge /> : null}
          </div>
        </PortfolioCover>
      </Link>

      <div className="flex flex-1 flex-col gap-2.5 p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <Link
              to={detailHref}
              className="font-sans text-sm font-semibold text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {project.title}
            </Link>
            <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
              {project.tagline}
            </p>
          </div>
          <span className="shrink-0 rounded-full bg-background px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
            {project.season} · {project.year}
          </span>
        </div>

        <p className="text-[11px] text-muted-foreground">
          {project.role}
          {project.client ? ` · ${project.client}` : ''}
        </p>

        <SwatchRibbon colors={palette} size="xs" />

        <div className="flex flex-wrap gap-1.5">
          {project.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-border bg-background px-2 py-0.5 text-[10px] font-medium text-muted-foreground"
            >
              {tag}
            </span>
          ))}
          {project.tags.length > 3 ? (
            <span className="text-[10px] text-muted-foreground">
              +{project.tags.length - 3}
            </span>
          ) : null}
        </div>

        <div className="mt-auto flex flex-col gap-2.5 border-t border-border pt-2.5">
          <ProjectMetrics project={project} />
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1">
              {onToggleFeatured ? (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  aria-label={
                    project.featured
                      ? `Remove ${project.title} from featured work`
                      : `Feature ${project.title}`
                  }
                  aria-pressed={project.featured}
                  onClick={() => onToggleFeatured(project.id)}
                  className={cn(
                    'h-7 px-2',
                    project.featured && 'text-gold-text',
                  )}
                >
                  <Star
                    aria-hidden="true"
                    className={cn(
                      'size-3.5',
                      project.featured && 'fill-current',
                    )}
                  />
                  <span className="text-[11px]">
                    {project.featured ? 'Featured' : 'Feature'}
                  </span>
                </Button>
              ) : null}
              {onDelete && !confirmingDelete ? (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  aria-label={`Delete ${project.title}`}
                  onClick={() => setConfirmingDelete(true)}
                  className="h-7 px-2 text-muted-foreground hover:text-error-text"
                >
                  <Trash2 aria-hidden="true" className="size-3.5" />
                  <span className="text-[11px]">Delete</span>
                </Button>
              ) : null}
            </div>

            {confirmingDelete ? (
              <div
                role="group"
                aria-label={`Confirm deleting ${project.title}`}
                className="flex items-center gap-1.5 rounded-button border border-error/30 bg-error/5 px-2 py-1"
              >
                <span className="text-[11px] font-medium text-error-text">
                  Delete project?
                </span>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setConfirmingDelete(false)}
                  className="h-6 px-2 text-[11px]"
                >
                  Cancel
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setConfirmingDelete(false);
                    onDelete?.(project.id);
                  }}
                  className="h-6 border-error/40 px-2 text-[11px] text-error-text"
                >
                  Delete
                </Button>
              </div>
            ) : (
              <Link
                to={editHref}
                aria-label={`Edit ${project.title}`}
                className={buttonVariants({ variant: 'secondary', size: 'sm' })}
              >
                <Pencil aria-hidden="true" className="size-3.5" />
                Edit
              </Link>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
