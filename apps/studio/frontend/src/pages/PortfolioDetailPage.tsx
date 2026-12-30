import type { CSSProperties } from 'react';
import { Bookmark, CalendarClock, Eye, Pencil } from 'lucide-react';
import {
  Badge,
  Link,
  PageShell,
  SectionHeader,
  buttonVariants,
} from '@adorzia/ui';

import { EditorialEmpty } from '../components/editorial';
import { STUDIO_ILLUSTRATIONS } from '../data/studioImagery';
import { PortfolioSectionNav } from '../features/portfolio/components/PortfolioSectionNav';
import {
  PortfolioCategoryBadge,
  PortfolioDisciplineBadge,
  PortfolioFeaturedBadge,
  PortfolioMediaKindBadge,
  PortfolioVisibilityBadge,
} from '../features/portfolio/components/PortfolioBadges';
import { PortfolioCover } from '../features/portfolio/components/PortfolioCover';
import {
  formatPortfolioCount,
  formatPortfolioDate,
  getCoverMedia,
  getPortfolioCategory,
  type PortfolioProject,
} from '../features/portfolio/model/portfolio';
import { usePortfolioStore } from '../features/portfolio/store/usePortfolioStore';

function DetailMetaRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
        {label}
      </dt>
      <dd className="mt-0.5 truncate text-xs font-medium text-foreground">
        {value}
      </dd>
    </div>
  );
}

function ProjectDetail({ project }: { project: PortfolioProject }) {
  const category = getPortfolioCategory(project.categoryId);
  const cover = getCoverMedia(project.media);

  return (
    <PageShell title={project.title} layout="wide" hideHeader>
      <div className="flex flex-col gap-5">
        <PortfolioSectionNav active="designs" />

        <section className="group reveal-fade relative isolate overflow-hidden rounded-card border border-border bg-charcoal shadow-card">
          <PortfolioCover
            title={project.title}
            categoryId={project.categoryId}
            media={cover}
            aspectClassName="aspect-[16/9]"
            showMonogram
          />
          <div
            aria-hidden="true"
            className="scrim-editorial pointer-events-none absolute inset-0"
          />
          <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col gap-2.5 p-5 sm:p-7">
            <div className="flex flex-wrap items-center gap-1.5">
              <PortfolioDisciplineBadge discipline={project.discipline} />
              <PortfolioCategoryBadge categoryId={project.categoryId} />
              <PortfolioVisibilityBadge visibility={project.visibility} />
              {project.featured ? <PortfolioFeaturedBadge /> : null}
              <span className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-black/35 px-2.5 py-1 text-[10px] font-medium text-white backdrop-blur-sm">
                {category.label} · {project.season} {project.year}
              </span>
            </div>
            <h2 className="max-w-3xl font-display text-2xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
              {project.title}
            </h2>
            <p className="max-w-2xl text-xs leading-relaxed text-white/80 sm:text-sm">
              {project.tagline}
            </p>
            <div className="mt-1 flex flex-wrap items-center gap-2">
              <Link
                to="/portfolio/designs"
                className={buttonVariants({ variant: 'secondary', size: 'sm' })}
              >
                Back to portfolio
              </Link>
              <Link
                to={`/portfolio/designs/${project.id}/edit`}
                className={buttonVariants({ variant: 'primary', size: 'sm' })}
              >
                <Pencil aria-hidden="true" className="size-3.5" />
                Edit project
              </Link>
            </div>
          </div>
        </section>

        <div className="grid gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <section className="flex flex-col gap-4 rounded-card border border-border bg-card p-5 shadow-card sm:p-6">
            <SectionHeader eyebrow="Project story" title="About this project" />
            <p className="text-sm leading-relaxed text-muted-foreground">
              {project.description}
            </p>
            {project.tags.length > 0 ? (
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  Tags
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="muted">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            ) : null}
            {project.materials.length > 0 ? (
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  Materials &amp; techniques
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {project.materials.map((material) => (
                    <span
                      key={material}
                      className="rounded-full border border-border bg-background px-2 py-0.5 text-[10px] font-medium text-muted-foreground"
                    >
                      {material}
                    </span>
                  ))}
                </div>
              </div>
            ) : null}
          </section>

          <section className="flex flex-col gap-4 rounded-card border border-border bg-card p-5 shadow-card sm:p-6">
            <dl className="grid grid-cols-2 gap-3">
              <DetailMetaRow
                label="Client"
                value={project.client || 'Independent'}
              />
              <DetailMetaRow label="Role" value={project.role || 'Designer'} />
              <DetailMetaRow
                label="Season"
                value={project.season || 'Not specified'}
              />
              <DetailMetaRow
                label="Year"
                value={project.year || 'Not specified'}
              />
              <DetailMetaRow
                label="Created"
                value={formatPortfolioDate(project.createdAt)}
              />
              <DetailMetaRow
                label="Updated"
                value={formatPortfolioDate(project.updatedAt)}
              />
            </dl>
            <div className="flex flex-wrap items-center gap-3 border-t border-border pt-3 text-[11px] text-muted-foreground">
              <span className="inline-flex items-center gap-1">
                <Eye aria-hidden="true" className="size-3.5" />
                <span className="font-medium text-foreground">
                  {formatPortfolioCount(project.views)}
                </span>
                views
              </span>
              <span className="inline-flex items-center gap-1">
                <Bookmark aria-hidden="true" className="size-3.5" />
                <span className="font-medium text-foreground">
                  {formatPortfolioCount(project.saves)}
                </span>
                saves
              </span>
              <span className="inline-flex items-center gap-1">
                <CalendarClock aria-hidden="true" className="size-3.5" />
                Updated {formatPortfolioDate(project.updatedAt)}
              </span>
              <span>
                {project.media.length} media · {project.process.length} process
                stages
              </span>
            </div>
          </section>
        </div>

        <section className="rounded-card border border-border bg-card p-5 shadow-card sm:p-6">
          <SectionHeader
            eyebrow="Creative process"
            title="How the project came together"
            description={
              project.processStatement ||
              'No process statement has been documented yet.'
            }
          />
          {project.process.length === 0 ? (
            <EditorialEmpty
              compact
              className="mt-4"
              illustration={STUDIO_ILLUSTRATIONS.emptyStylebox}
              title="No process stages yet"
              description="No process stages documented yet. Edit the project to add stages."
            />
          ) : (
            <ol className="mt-5 grid gap-3 md:grid-cols-2">
              {project.process.map((stage, index) => (
                <li
                  key={stage.id}
                  className="relative flex min-w-0 gap-3 rounded-card border border-border bg-background/60 p-4"
                >
                  <div className="flex flex-col items-center">
                    <span
                      aria-hidden="true"
                      className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-accent/50 bg-accent/15 font-display text-xs font-semibold text-gold-text ring-4 ring-accent/10"
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    {index < project.process.length - 1 ? (
                      <span
                        aria-hidden="true"
                        className="mt-1 w-px flex-1 bg-border"
                      />
                    ) : null}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="muted">{stage.phase}</Badge>
                      {stage.period ? (
                        <span className="text-[11px] text-muted-foreground">
                          {stage.period}
                        </span>
                      ) : null}
                    </div>
                    <h3 className="mt-2 font-display text-base font-semibold text-foreground">
                      {stage.title}
                    </h3>
                    {stage.description ? (
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                        {stage.description}
                      </p>
                    ) : null}
                  </div>
                </li>
              ))}
            </ol>
          )}
        </section>

        <section className="space-y-3">
          <SectionHeader
            eyebrow="Gallery"
            title="Media & references"
            description={`${project.media.length} ${project.media.length === 1 ? 'asset' : 'assets'} attached to this project.`}
          />
          {project.media.length === 0 ? (
            <EditorialEmpty
              compact
              illustration={STUDIO_ILLUSTRATIONS.emptyPortfolio}
              title="No media attached"
              description="Upload imagery, sketches or process documents in the portfolio editor."
            />
          ) : (
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {project.media.map((item, index) => (
                <li
                  key={item.id}
                  className="group hover-lift reveal-fade overflow-hidden rounded-card border border-border bg-card shadow-card"
                  style={
                    {
                      '--reveal-delay': `${Math.min(index, 6) * 40}ms`,
                    } as CSSProperties
                  }
                >
                  <div className="relative">
                    <PortfolioCover
                      title={project.title}
                      categoryId={project.categoryId}
                      media={item}
                      aspectClassName="aspect-[4/3]"
                      showMonogram={false}
                    />
                    {item.caption ? (
                      <p className="scrim-bottom absolute inset-x-0 bottom-0 z-10 p-3 text-[11px] leading-snug text-white">
                        {item.caption}
                      </p>
                    ) : null}
                  </div>
                  <div className="flex flex-col gap-1.5 p-3.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <PortfolioMediaKindBadge kind={item.kind} />
                      {item.isCover ? (
                        <Badge variant="gold">Cover</Badge>
                      ) : null}
                    </div>
                    <p className="text-xs font-semibold text-foreground">
                      {item.name}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </PageShell>
  );
}

/** Read-only project presentation with gallery and documented creative process. */
export function PortfolioDetailPage({ projectId }: { projectId: string }) {
  const project = usePortfolioStore((state) =>
    state.projects.find((item) => item.id === projectId),
  );

  if (!project) {
    return (
      <PageShell
        title="Project not found"
        description="This portfolio project may have been deleted or the link is out of date."
        layout="wide"
        breadcrumbs={[
          { label: 'Workspace', to: '/dashboard' },
          { label: 'Portfolio', to: '/portfolio/designs' },
          { label: 'Project not found' },
        ]}
        actions={
          <Link
            to="/portfolio/designs"
            className={buttonVariants({ variant: 'secondary', size: 'sm' })}
          >
            Back to portfolio
          </Link>
        }
      >
        <div className="flex flex-col gap-5">
          <PortfolioSectionNav active="designs" />
          <EditorialEmpty
            tone="error"
            illustration={STUDIO_ILLUSTRATIONS.errorThread}
            title="We couldn't find that project"
            description={`No portfolio project matches “${projectId}”. It may have been removed or renamed.`}
            action={
              <Link
                to="/portfolio/designs"
                className={buttonVariants({ variant: 'primary', size: 'sm' })}
              >
                Back to portfolio
              </Link>
            }
          />
        </div>
      </PageShell>
    );
  }

  return <ProjectDetail project={project} />;
}
