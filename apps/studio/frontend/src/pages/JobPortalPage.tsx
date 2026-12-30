import {
  BriefcaseBusiness,
  Building2,
  Check,
  MapPin,
  Search,
  Send,
} from 'lucide-react';
import { useMemo, useState, type CSSProperties } from 'react';
import {
  Badge,
  Button,
  DashboardCard,
  DashboardGrid,
  DataTable,
  MetricCard,
  PageShell,
  SelectField,
  cn,
  type DataTableColumn,
} from '@adorzia/ui';

import { DonutChart, FunnelChart } from '../components/charts';
import {
  EditorialEmpty,
  IconMedallion,
  StudioPageBanner,
} from '../components/editorial';
import {
  buildJobApplicationFunnel,
  buildJobStatusSegments,
} from '../data/studioAnalytics';
import {
  STUDIO_HEROES,
  STUDIO_ILLUSTRATIONS,
  getBrandImagery,
} from '../data/studioImagery';
import {
  JOB_APPLICATION_BADGE,
  type JobEmploymentType,
  type JobWorkplace,
  type StudioJobApplication,
  type StudioJobListing,
} from '../data/studioModules';
import { useCareerStore } from '../stores/useCareerStore';

const WORKPLACE_OPTIONS: readonly {
  value: 'all' | JobWorkplace;
  label: string;
}[] = [
  { value: 'all', label: 'All workplaces' },
  { value: 'Remote', label: 'Remote' },
  { value: 'Hybrid', label: 'Hybrid' },
  { value: 'On-site', label: 'On-site' },
];

const TYPE_OPTIONS: readonly {
  value: 'all' | JobEmploymentType;
  label: string;
}[] = [
  { value: 'all', label: 'All employment types' },
  { value: 'Full-time', label: 'Full-time' },
  { value: 'Part-time', label: 'Part-time' },
  { value: 'Contract', label: 'Contract' },
  { value: 'Freelance', label: 'Freelance' },
];

function companyInitials(company: string): string {
  const parts = company
    .replace(/[^A-Za-z0-9 ]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return '??';
  if (parts.length === 1) return parts[0]!.slice(0, 2).toUpperCase();
  return `${parts[0]![0] ?? ''}${parts[1]![0] ?? ''}`.toUpperCase();
}

/** Job Portal: fashion industry employment listings and application tracking. */
export function JobPortalPage() {
  const listings = useCareerStore((state) => state.jobs);
  const applications = useCareerStore((state) => state.applications);
  const applyToJob = useCareerStore((state) => state.applyToJob);
  const [query, setQuery] = useState('');
  const [workplace, setWorkplace] = useState<'all' | JobWorkplace>('all');
  const [employmentType, setEmploymentType] = useState<
    'all' | JobEmploymentType
  >('all');

  const visibleListings = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return listings.filter((listing) => {
      if (workplace !== 'all' && listing.workplace !== workplace) return false;
      if (employmentType !== 'all' && listing.type !== employmentType) {
        return false;
      }
      if (!needle) return true;
      return `${listing.title} ${listing.company} ${listing.location} ${listing.skills.join(' ')}`
        .toLowerCase()
        .includes(needle);
    });
  }, [employmentType, listings, query, workplace]);

  const appliedCount = listings.filter((listing) => listing.applied).length;
  const funnel = buildJobApplicationFunnel(applications);
  const statusSegments = buildJobStatusSegments(applications);

  function handleApplyToJob(listing: StudioJobListing) {
    applyToJob(listing);
  }

  const applicationColumns: readonly DataTableColumn<StudioJobApplication>[] = [
    {
      key: 'role',
      header: 'Role',
      render: (application) => (
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            aria-hidden="true"
            className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-accent/50 bg-accent/10 text-[10px] font-semibold text-gold-text ring-2 ring-accent/15"
          >
            {companyInitials(application.company)}
          </span>
          <div className="min-w-0">
            <p className="font-medium text-foreground">{application.role}</p>
            <p className="text-[11px] text-muted-foreground">
              {application.company}
            </p>
          </div>
        </div>
      ),
    },
    {
      key: 'stage',
      header: 'Stage',
      render: (application) => (
        <Badge variant={JOB_APPLICATION_BADGE[application.stage]}>
          {application.stage}
        </Badge>
      ),
    },
    {
      key: 'appliedOn',
      header: 'Applied',
      render: (application) => application.appliedOn,
    },
    {
      key: 'nextStep',
      header: 'Next step',
      render: (application) => application.nextStep,
    },
  ];

  return (
    <PageShell title="Job Portal" layout="wide" hideHeader>
      <div className="flex flex-col gap-5">
        <StudioPageBanner
          image={STUDIO_HEROES.jobs.src}
          imageAlt={STUDIO_HEROES.jobs.alt}
          eyebrow="Career studio"
          title="Job Portal"
          description="Fashion industry roles from ateliers, houses and studios, with your applications tracked in one place."
          breadcrumbs={[{ label: 'Career' }, { label: 'Job Portal' }]}
          meta={<Badge variant="muted">{listings.length} open roles</Badge>}
        />
        <DashboardGrid>
          <MetricCard
            className="sm:col-span-1 lg:col-span-4"
            label="Open roles"
            value={visibleListings.length}
            icon={<BriefcaseBusiness aria-hidden="true" className="size-4" />}
            tone="primary"
            context={`${listings.length} total listings`}
          />
          <MetricCard
            className="sm:col-span-1 lg:col-span-4"
            label="Applications"
            value={applications.length}
            icon={<Send aria-hidden="true" className="size-4" />}
            tone="info"
            context={`${appliedCount} roles applied`}
          />
          <MetricCard
            className="sm:col-span-1 lg:col-span-4"
            label="Interviews"
            value={
              applications.filter((application) =>
                ['Interview', 'Offer'].includes(application.stage),
              ).length
            }
            icon={<Check aria-hidden="true" className="size-4" />}
            tone="accent"
            context="In active conversation"
          />

          <DashboardCard
            span={6}
            eyebrow="Application funnel"
            title="Job application pipeline"
            description="Where your applications sit between submission and offer."
          >
            <FunnelChart
              stages={funnel}
              ariaLabel="Job application funnel by hiring stage"
              emptyTitle="No applications yet"
              emptyDescription="Apply to a role to start tracking your hiring funnel."
            />
          </DashboardCard>
          <DashboardCard
            span={6}
            eyebrow="Status mix"
            title="Application status distribution"
            description="Current stage of every application in your tracker."
          >
            <DonutChart
              segments={statusSegments}
              ariaLabel="Job applications grouped by hiring stage"
              centerLabel="Applications"
              centerValue={String(applications.length)}
            />
          </DashboardCard>

          <DashboardCard
            span={12}
            eyebrow="Open roles"
            title="Find your next role"
            description="Filter by workplace and employment type, then apply with your Studio profile."
          >
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-3 lg:flex-row lg:items-end">
                <label className="flex min-w-0 flex-1 flex-col gap-1 text-xs">
                  <span className="font-medium text-muted-foreground">
                    Search roles
                  </span>
                  <span className="relative block">
                    <Search
                      aria-hidden="true"
                      className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground"
                    />
                    <input
                      type="search"
                      value={query}
                      onChange={(event) => setQuery(event.target.value)}
                      placeholder="Search title, company, location or skills"
                      aria-label="Search job listings"
                      className="h-8 w-full rounded-button border border-border bg-background pl-8 pr-3 text-xs text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    />
                  </span>
                </label>
                <SelectField
                  label="Workplace"
                  value={workplace}
                  onChange={(value) =>
                    setWorkplace(value as 'all' | JobWorkplace)
                  }
                  options={WORKPLACE_OPTIONS}
                  className="min-w-[10rem]"
                />
                <SelectField
                  label="Employment type"
                  value={employmentType}
                  onChange={(value) =>
                    setEmploymentType(value as 'all' | JobEmploymentType)
                  }
                  options={TYPE_OPTIONS}
                  className="min-w-[11rem]"
                />
              </div>

              {visibleListings.length === 0 ? (
                <EditorialEmpty
                  compact
                  illustration={STUDIO_ILLUSTRATIONS.emptyMessages}
                  title="No roles match these filters"
                  description="Try a broader search or clear your filters to see all open roles."
                />
              ) : (
                <ul className="flex flex-col gap-4">
                  {visibleListings.map((listing, index) => {
                    const art = getBrandImagery(listing.id);
                    return (
                      <li key={listing.id}>
                        <article
                          className="group hover-lift reveal-fade flex flex-col overflow-hidden rounded-card border border-border bg-card shadow-card hover:border-accent/50 lg:flex-row"
                          style={
                            {
                              '--reveal-delay': `${Math.min(index, 6) * 40}ms`,
                            } as CSSProperties
                          }
                        >
                          <div className="relative isolate aspect-[16/9] w-full shrink-0 overflow-hidden bg-muted lg:aspect-auto lg:w-56">
                            <img
                              src={art.src}
                              alt={art.alt}
                              loading="lazy"
                              decoding="async"
                              className="img-zoom absolute inset-0 size-full object-cover"
                            />
                            <div
                              aria-hidden="true"
                              className="scrim-bottom pointer-events-none absolute inset-0"
                            />
                            <div className="absolute left-3 top-3 z-10 flex flex-wrap gap-1.5">
                              <Badge variant="muted">{listing.type}</Badge>
                              <Badge variant="info">{listing.workplace}</Badge>
                            </div>
                          </div>
                          <div className="flex min-w-0 flex-1 flex-col gap-3 p-4 lg:flex-row lg:items-start lg:justify-between">
                            <div className="flex min-w-0 flex-1 flex-col gap-2">
                              <div className="flex flex-wrap items-center gap-2">
                                <IconMedallion
                                  icon={Building2}
                                  tone="primary"
                                  size="sm"
                                />
                                <h2 className="text-sm font-semibold text-foreground">
                                  {listing.title}
                                </h2>
                              </div>
                              <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                                <span className="inline-flex items-center gap-1.5">
                                  <Building2
                                    aria-hidden="true"
                                    className="size-3.5"
                                  />
                                  {listing.company}
                                </span>
                                <span className="inline-flex items-center gap-1.5">
                                  <MapPin
                                    aria-hidden="true"
                                    className="size-3.5"
                                  />
                                  {listing.location}
                                </span>
                                <span className="font-medium text-foreground">
                                  {listing.salary}
                                </span>
                                <span>Posted {listing.posted}</span>
                              </p>
                              <p className="text-xs leading-relaxed text-muted-foreground">
                                {listing.summary}
                              </p>
                              <div className="flex flex-wrap gap-1.5">
                                {listing.skills.map((skill) => (
                                  <Badge key={skill} variant="muted">
                                    {skill}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                            <div className="flex shrink-0 items-center gap-2 lg:pt-1">
                              {listing.applied ? (
                                <p className="inline-flex items-center gap-1.5 text-xs font-medium text-success-text">
                                  <Check
                                    aria-hidden="true"
                                    className="size-3.5"
                                  />
                                  Applied
                                </p>
                              ) : (
                                <Button
                                  type="button"
                                  variant="primary"
                                  size="sm"
                                  onClick={() => handleApplyToJob(listing)}
                                >
                                  <Send
                                    aria-hidden="true"
                                    className="size-3.5"
                                  />
                                  Apply now
                                </Button>
                              )}
                            </div>
                          </div>
                        </article>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </DashboardCard>

          <DashboardCard
            span={12}
            eyebrow="Your applications"
            title="Application tracker"
            description="Stages update as hiring teams review your portfolio."
          >
            {applications.length === 0 ? (
              <EditorialEmpty
                compact
                illustration={STUDIO_ILLUSTRATIONS.emptyMessages}
                title="No applications yet"
                description="Apply to an open role and your application stages will appear here."
              />
            ) : (
              <div className={cn('overflow-x-auto')}>
                <DataTable
                  columns={applicationColumns}
                  rows={applications}
                  getRowKey={(application) => application.id}
                  ariaLabel="Job applications"
                />
              </div>
            )}
          </DashboardCard>
        </DashboardGrid>
      </div>
    </PageShell>
  );
}
