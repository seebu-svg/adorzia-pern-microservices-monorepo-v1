import {
  ArrowLeft,
  Bookmark,
  CalendarClock,
  Eye,
  Pencil,
  Search,
  Star,
} from 'lucide-react';
import {
  Badge,
  EmptyState,
  Link,
  PageShell,
  SectionHeader,
  buttonVariants,
} from '@adorzia/ui';

import { MeSectionNav } from '../features/portfolio/components/MeSectionNav';
import {
  PortfolioCategoryBadge,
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
    <PageShell
      title={project.title}
      description={project.tagline}
      layout="wide"
      meta={
        <div className="flex flex-wrap items-center gap-1.5">
          <PortfolioCategoryBadge categoryId={project.categoryId} />
          <PortfolioVisibilityBadge visibility={project.visibility} />
          {project.featured ? <PortfolioFeaturedBadge /> : null}
        </div>
      }
      breadcrumbs={[
        { label: 'Me', to: '/me' },
        { label: 'Portfolio', to: '/me/portfolio' },
        { label: project.title },
      ]}
      actions={
        <>
          <Link
            to="/me/portfolio"
            className={buttonVariants({ variant: 'secondary', size: 'sm' })}
          >
            <ArrowLeft aria-hidden="true" className="size-3.5" />
            Back to portfolio
          </Link>
          <Link
            to={`/me/portfolio/${project.id}/edit`}
            className={buttonVariants({ variant: 'primary', size: 'sm' })}
          >
            <Pencil aria-hidden="true" className="size-3.5" />
            Edit project
          </Link>
        </>
      }
    >
      <div className="flex flex-col gap-5">
        <MeSectionNav active="portfolio" />

        <div className="grid gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <div className="overflow-hidden rounded-card border border-border bg-card shadow-card">
            <PortfolioCover
              title={project.title}
              categoryId={project.categoryId}
              media={cover}
              aspectClassName="aspect-[16/10]"
              showMonogram
            />
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border p-4">
              <div className="flex flex-wrap items-center gap-3 text-[11px] text-muted-foreground">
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
              </div>
              <span className="text-[11px] text-muted-foreground">
                {project.media.length} media · {project.process.length} process
                stages
              </span>
            </div>
          </div>

          <section className="flex flex-col gap-4 rounded-card border border-border bg-card p-5 shadow-card sm:p-6">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                {category.label} · {project.season} {project.year}
              </p>
              <h2 className="mt-1 font-sans text-xl font-semibold tracking-tight text-foreground">
                {project.title}
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {project.tagline}
              </p>
            </div>

            <p className="text-sm leading-relaxed text-muted-foreground">
              {project.description}
            </p>

            <dl className="grid grid-cols-2 gap-3 border-y border-border py-4">
              <DetailMetaRow
                label="Client"
                value={project.client || 'Independent'}
              />
              <DetailMetaRow label="Role" value={project.role || 'Designer'} />
              <DetailMetaRow label="Season" value={project.season || '—'} />
              <DetailMetaRow label="Year" value={project.year || '—'} />
              <DetailMetaRow
                label="Created"
                value={formatPortfolioDate(project.createdAt)}
              />
              <DetailMetaRow
                label="Updated"
                value={formatPortfolioDate(project.updatedAt)}
              />
            </dl>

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
            <p className="mt-4 rounded-card border border-dashed border-border bg-background/50 px-4 py-5 text-center text-xs text-muted-foreground">
              No process stages documented yet. Edit the project to add stages.
            </p>
          ) : (
            <ol className="mt-5 grid gap-3 md:grid-cols-2">
              {project.process.map((stage, index) => (
                <li
                  key={stage.id}
                  className="flex min-w-0 gap-3 rounded-card border border-border bg-background/60 p-4"
                >
                  <span
                    aria-hidden="true"
                    className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-accent/15 text-xs font-semibold text-gold-text"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="muted">{stage.phase}</Badge>
                      {stage.period ? (
                        <span className="text-[11px] text-muted-foreground">
                          {stage.period}
                        </span>
                      ) : null}
                    </div>
                    <h3 className="mt-2 text-sm font-semibold text-foreground">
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
            <EmptyState
              compact
              title="No media attached"
              description="Upload imagery, sketches or process documents in the portfolio editor."
              icon={<Star className="size-4" />}
            />
          ) : (
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {project.media.map((item) => (
                <li
                  key={item.id}
                  className="overflow-hidden rounded-card border border-border bg-card shadow-card"
                >
                  <PortfolioCover
                    title={project.title}
                    categoryId={project.categoryId}
                    media={item}
                    aspectClassName="aspect-[4/3]"
                    showMonogram={false}
                  />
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
                    {item.caption ? (
                      <p className="text-[11px] leading-relaxed text-muted-foreground">
                        {item.caption}
                      </p>
                    ) : null}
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
          { label: 'Me', to: '/me' },
          { label: 'Portfolio', to: '/me/portfolio' },
          { label: 'Project not found' },
        ]}
        actions={
          <Link
            to="/me/portfolio"
            className={buttonVariants({ variant: 'secondary', size: 'sm' })}
          >
            <ArrowLeft aria-hidden="true" className="size-3.5" />
            Back to portfolio
          </Link>
        }
      >
        <div className="flex flex-col gap-5">
          <MeSectionNav active="portfolio" />
          <EmptyState
            title="We couldn't find that project"
            description={`No portfolio project matches “${projectId}”. It may have been removed or renamed.`}
            icon={<Search className="size-4" />}
            action={
              <Link
                to="/me/portfolio"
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
