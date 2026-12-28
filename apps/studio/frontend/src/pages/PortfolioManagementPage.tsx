import {
  Bookmark,
  ChartLine,
  Eye,
  Layers,
  Plus,
  Search,
  Star,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  Badge,
  Button,
  Card,
  EmptyState,
  Link,
  MetricCard,
  PageShell,
  SectionHeader,
  SelectField,
  Tabs,
  buttonVariants,
  cn,
} from '@adorzia/ui';

import { MeSectionNav } from '../features/portfolio/components/MeSectionNav';
import {
  FeaturedPortfolioCard,
  PortfolioProjectCard,
} from '../features/portfolio/components/PortfolioCards';
import {
  DEFAULT_PORTFOLIO_FILTERS,
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_SORT_OPTIONS,
  PORTFOLIO_VISIBILITY_OPTIONS,
  filterPortfolioProjects,
  formatPortfolioCount,
  getPortfolioCategoryCounts,
  getPortfolioStats,
  isPortfolioFilterActive,
  sortFeaturedProjects,
  type PortfolioCategoryFilter,
  type PortfolioFilters,
  type PortfolioSortOption,
  type PortfolioVisibilityFilter,
} from '../features/portfolio/model/portfolio';
import { usePortfolioStore } from '../features/portfolio/store/usePortfolioStore';

const VISIBILITY_FILTER_OPTIONS: readonly { value: string; label: string }[] = [
  { value: 'all', label: 'All visibility' },
  ...PORTFOLIO_VISIBILITY_OPTIONS.map((option) => ({
    value: option.id,
    label: option.label,
  })),
];

const SORT_SELECT_OPTIONS = PORTFOLIO_SORT_OPTIONS.map((option) => ({
  value: option.value,
  label: option.label,
}));

/**
 * Portfolio Management — curated catalogue of the designer's projects with
 * featured work, category tabs, search, visibility and sort controls.
 */
export function PortfolioManagementPage() {
  const projects = usePortfolioStore((state) => state.projects);
  const toggleFeatured = usePortfolioStore((state) => state.toggleFeatured);
  const deleteProject = usePortfolioStore((state) => state.deleteProject);
  const [filters, setFilters] = useState<PortfolioFilters>(
    DEFAULT_PORTFOLIO_FILTERS,
  );

  const stats = useMemo(() => getPortfolioStats(projects), [projects]);
  const categoryCounts = useMemo(
    () => getPortfolioCategoryCounts(projects),
    [projects],
  );
  const featuredProjects = useMemo(
    () => sortFeaturedProjects(projects),
    [projects],
  );
  const filteredProjects = useMemo(
    () => filterPortfolioProjects(projects, filters),
    [projects, filters],
  );
  const filtersActive = isPortfolioFilterActive(filters);

  const categoryTabs = useMemo(
    () => [
      { id: 'all', label: 'All', badge: categoryCounts.all },
      ...PORTFOLIO_CATEGORIES.map((category) => ({
        id: category.id,
        label: category.label,
        badge: categoryCounts[category.id],
      })),
    ],
    [categoryCounts],
  );

  function updateFilters(patch: Partial<PortfolioFilters>) {
    setFilters((current) => ({ ...current, ...patch }));
  }

  function clearFilters() {
    setFilters(DEFAULT_PORTFOLIO_FILTERS);
  }

  const visibilityLabel =
    filters.visibility === 'all'
      ? 'All visibility'
      : (PORTFOLIO_VISIBILITY_OPTIONS.find(
          (option) => option.id === filters.visibility,
        )?.label ?? 'All visibility');
  const categoryLabel =
    filters.categoryId === 'all'
      ? null
      : (PORTFOLIO_CATEGORIES.find(
          (category) => category.id === filters.categoryId,
        )?.label ?? null);
  const sortLabel =
    PORTFOLIO_SORT_OPTIONS.find((option) => option.value === filters.sort)
      ?.label ?? 'Recently updated';

  return (
    <PageShell
      title="Portfolio"
      description="Shape your creative identity: curate standout projects, organise them by discipline and keep your feature selection sharp."
      layout="wide"
      meta={<Badge variant="gold">{stats.total} projects</Badge>}
      breadcrumbs={[{ label: 'Me', to: '/me' }, { label: 'Portfolio' }]}
      actions={
        <>
          <Link
            to="/insights"
            className={buttonVariants({ variant: 'secondary', size: 'sm' })}
          >
            <ChartLine aria-hidden="true" className="size-3.5" />
            Portfolio insights
          </Link>
          <Link
            to="/me/portfolio/new"
            className={buttonVariants({ variant: 'primary', size: 'sm' })}
          >
            <Plus aria-hidden="true" className="size-3.5" />
            New project
          </Link>
        </>
      }
    >
      <div className="flex flex-col gap-5">
        <MeSectionNav active="portfolio" />

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <MetricCard
            label="Total projects"
            value={stats.total}
            tone="primary"
            icon={<Layers aria-hidden="true" className="size-4" />}
            context={`${stats.published} public · ${stats.drafts} drafts · ${stats.privateCount} private`}
          />
          <MetricCard
            label="Featured work"
            value={stats.featured}
            tone="accent"
            icon={<Star aria-hidden="true" className="size-4" />}
            context="Pinned at the top of your profile"
          />
          <MetricCard
            label="Portfolio views"
            value={formatPortfolioCount(stats.views)}
            tone="info"
            icon={<Eye aria-hidden="true" className="size-4" />}
            context="Across all projects"
          />
          <MetricCard
            label="Portfolio saves"
            value={formatPortfolioCount(stats.saves)}
            tone="success"
            icon={<Bookmark aria-hidden="true" className="size-4" />}
            context="Saved by brands and visitors"
          />
        </div>

        <section aria-labelledby="featured-work-heading" className="space-y-3">
          <SectionHeader
            eyebrow="Curated selection"
            title={<span id="featured-work-heading">Featured work</span>}
            description="Featured projects lead your public portfolio and profile preview."
            actions={
              <Badge variant="muted">{featuredProjects.length} featured</Badge>
            }
          />
          {featuredProjects.length === 0 ? (
            <EmptyState
              compact
              title="No featured work yet"
              description="Feature a standout project below and it will appear here first."
              icon={<Star className="size-4" />}
            />
          ) : (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {featuredProjects.map((project) => (
                <FeaturedPortfolioCard
                  key={project.id}
                  project={project}
                  onToggleFeatured={toggleFeatured}
                />
              ))}
            </div>
          )}
        </section>

        <Card className="flex flex-col gap-4 p-4 sm:p-5">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-end">
            <label className="min-w-0 flex-1 lg:max-w-sm">
              <span className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                Search projects
              </span>
              <span className="relative block">
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground"
                />
                <input
                  id="portfolio-search"
                  type="search"
                  value={filters.search}
                  onChange={(event) =>
                    updateFilters({ search: event.target.value })
                  }
                  placeholder="Search titles, clients, materials or tags"
                  className="h-8 w-full rounded-button border border-border bg-background pl-8 pr-8 text-xs text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
                {filters.search ? (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => updateFilters({ search: '' })}
                    className="absolute right-2 top-1/2 inline-flex size-5 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <X aria-hidden="true" className="size-3" />
                  </button>
                ) : null}
              </span>
            </label>

            <div className="flex flex-wrap items-end gap-2 lg:ml-auto">
              <SelectField
                label="Visibility"
                value={filters.visibility}
                onChange={(value) =>
                  updateFilters({
                    visibility: value as PortfolioVisibilityFilter,
                  })
                }
                options={VISIBILITY_FILTER_OPTIONS}
                className="min-w-[9.5rem]"
              />
              <SelectField
                label="Sort by"
                value={filters.sort}
                onChange={(value) =>
                  updateFilters({ sort: value as PortfolioSortOption })
                }
                options={SORT_SELECT_OPTIONS}
                className="min-w-[10.5rem]"
              />
              <Button
                type="button"
                variant={filters.featuredOnly ? 'secondary' : 'ghost'}
                size="sm"
                aria-pressed={filters.featuredOnly}
                onClick={() =>
                  updateFilters({ featuredOnly: !filters.featuredOnly })
                }
                className={cn(
                  'h-8',
                  filters.featuredOnly &&
                    'border-accent/50 bg-accent/10 text-gold-text',
                )}
              >
                <Star
                  aria-hidden="true"
                  className={cn(
                    'size-3.5',
                    filters.featuredOnly && 'fill-current',
                  )}
                />
                Featured only
              </Button>
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-border pt-3">
            <Tabs
              ariaLabel="Filter projects by category"
              value={filters.categoryId}
              onChange={(value) =>
                updateFilters({ categoryId: value as PortfolioCategoryFilter })
              }
              items={categoryTabs}
            />

            {filtersActive ? (
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-muted-foreground">
                <p>
                  Active filters:{' '}
                  <span className="font-medium text-foreground">
                    {[
                      categoryLabel,
                      filters.visibility !== 'all' ? visibilityLabel : null,
                      filters.featuredOnly ? 'Featured only' : null,
                      filters.search.trim()
                        ? `“${filters.search.trim()}”`
                        : null,
                      filters.sort !== DEFAULT_PORTFOLIO_FILTERS.sort
                        ? sortLabel
                        : null,
                    ]
                      .filter(Boolean)
                      .join(' · ') || 'None'}
                  </span>
                </p>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={clearFilters}
                  className="h-7 px-2 text-[11px]"
                >
                  <X aria-hidden="true" className="size-3" />
                  Clear filters
                </Button>
              </div>
            ) : null}
          </div>
        </Card>

        <section aria-labelledby="all-projects-heading" className="space-y-3">
          <SectionHeader
            eyebrow="Catalogue"
            title={<span id="all-projects-heading">All projects</span>}
            description={`Showing ${filteredProjects.length} of ${stats.total} projects. Open a project to preview it or edit its story, media and process.`}
            actions={
              <Link
                to="/me/portfolio/new"
                className={buttonVariants({ variant: 'secondary', size: 'sm' })}
              >
                <Plus aria-hidden="true" className="size-3.5" />
                Add project
              </Link>
            }
          />
          {filteredProjects.length === 0 ? (
            <EmptyState
              title="No projects match this view"
              description="Try a different search or clear the filters to see the rest of your portfolio."
              icon={<Search className="size-4" />}
              action={
                filtersActive ? (
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={clearFilters}
                  >
                    Clear filters
                  </Button>
                ) : (
                  <Link
                    to="/me/portfolio/new"
                    className={buttonVariants({
                      variant: 'primary',
                      size: 'sm',
                    })}
                  >
                    <Plus aria-hidden="true" className="size-3.5" />
                    New project
                  </Link>
                )
              }
            />
          ) : (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {filteredProjects.map((project) => (
                <PortfolioProjectCard
                  key={project.id}
                  project={project}
                  onToggleFeatured={toggleFeatured}
                  onDelete={deleteProject}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </PageShell>
  );
}
