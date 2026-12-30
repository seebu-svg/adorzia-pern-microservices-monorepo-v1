import {
  Bookmark,
  Building2,
  CalendarClock,
  Check,
  Compass,
  Euro,
  MapPin,
  Send,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  Badge,
  Button,
  DashboardCard,
  DashboardGrid,
  MetricCard,
  PageShell,
  Tabs,
  cn,
} from '@adorzia/ui';

import { DonutChart, FunnelChart } from '../components/charts';
import {
  EditorialCard,
  EditorialEmpty,
  StudioPageBanner,
  SwatchRibbon,
} from '../components/editorial';
import {
  buildOpportunityFunnel,
  buildOpportunityStatusSegments,
} from '../data/studioAnalytics';
import {
  STUDIO_HEROES,
  STUDIO_ILLUSTRATIONS,
  getBrandImagery,
  stableHash,
} from '../data/studioImagery';
import {
  OPPORTUNITY_STATUS_BADGE,
  type OpportunityType,
} from '../data/studioModules';
import { useCareerStore } from '../stores/useCareerStore';

type OpportunityFilter = 'all' | 'saved' | OpportunityType;

const OPPORTUNITY_SWATCHES: readonly (readonly string[])[] = [
  ['#800020', '#c6a76d', '#1c1c1c', '#f4efe6'],
  ['#6d1a2b', '#d8c3a5', '#2f3a34', '#efe7d9'],
  ['#c6a76d', '#7a1c2b', '#1c1c1c', '#f7f2e8'],
];

const OPPORTUNITY_TYPES: readonly OpportunityType[] = [
  'Open call',
  'Collaboration',
  'Editorial',
  'Commission',
];

/** Opportunities: commercial creative briefs matched to the designer's studio. */
export function OpportunitiesPage() {
  const listings = useCareerStore((state) => state.opportunities);
  const toggleOpportunitySaved = useCareerStore(
    (state) => state.toggleOpportunitySaved,
  );
  const applyToOpportunity = useCareerStore(
    (state) => state.applyToOpportunity,
  );
  const [filter, setFilter] = useState<OpportunityFilter>('all');

  const visibleListings = useMemo(() => {
    if (filter === 'all') return listings;
    if (filter === 'saved') return listings.filter((listing) => listing.saved);
    return listings.filter((listing) => listing.type === filter);
  }, [filter, listings]);

  const savedCount = listings.filter((listing) => listing.saved).length;
  const appliedCount = listings.filter(
    (listing) =>
      listing.applicationStatus === 'Applied' ||
      listing.applicationStatus === 'Shortlisted',
  ).length;
  const shortlistedCount = listings.filter(
    (listing) => listing.applicationStatus === 'Shortlisted',
  ).length;

  const funnel = buildOpportunityFunnel(listings);
  const statusSegments = buildOpportunityStatusSegments(listings);

  const tabs = [
    { id: 'all', label: 'All', badge: listings.length },
    ...OPPORTUNITY_TYPES.map((type) => ({
      id: type,
      label: type,
      badge: listings.filter((listing) => listing.type === type).length,
    })),
    { id: 'saved', label: 'Saved', badge: savedCount },
  ];

  function toggleSaved(id: string) {
    toggleOpportunitySaved(id);
  }

  function applyToListing(id: string) {
    applyToOpportunity(id);
  }

  return (
    <PageShell title="Opportunities" layout="wide" hideHeader>
      <div className="flex flex-col gap-5">
        <StudioPageBanner
          image={STUDIO_HEROES.opportunities.src}
          imageAlt={STUDIO_HEROES.opportunities.alt}
          breadcrumbs={[{ label: 'Career' }, { label: 'Opportunities' }]}
          eyebrow="Career · Commercial briefs"
          title="Opportunities"
          description="Commercial creative opportunities from brands, publications and ateliers looking for your point of view."
          meta={<Badge variant="gold">{listings.length} open briefs</Badge>}
        />
        <DashboardGrid>
          <MetricCard
            className="sm:col-span-1 lg:col-span-3"
            label="Open briefs"
            value={listings.length}
            icon={<Compass aria-hidden="true" className="size-4" />}
            tone="primary"
            context="Across open calls and commissions"
          />
          <MetricCard
            className="sm:col-span-1 lg:col-span-3"
            label="Applications"
            value={appliedCount}
            icon={<Send aria-hidden="true" className="size-4" />}
            tone="info"
            context={`${shortlistedCount} shortlisted`}
          />
          <MetricCard
            className="sm:col-span-1 lg:col-span-3"
            label="Saved briefs"
            value={savedCount}
            icon={<Bookmark aria-hidden="true" className="size-4" />}
            tone="accent"
            context="Shortlisted for review"
          />
          <MetricCard
            className="sm:col-span-1 lg:col-span-3"
            label="Top budget"
            value="€9,000"
            icon={<Euro aria-hidden="true" className="size-4" />}
            tone="success"
            context="Resort capsules 2027"
          />

          <DashboardCard
            span={6}
            eyebrow="Application funnel"
            title="Opportunity pipeline"
            description="How live briefs move from saved to shortlisted."
          >
            <FunnelChart
              stages={funnel}
              ariaLabel="Opportunity application funnel by stage"
              emptyTitle="No opportunities in your feed"
              emptyDescription="Open briefs will appear here as they are matched to your studio."
            />
          </DashboardCard>
          <DashboardCard
            span={6}
            eyebrow="Status mix"
            title="Brief status distribution"
            description="Current status of every opportunity in your workspace."
          >
            <DonutChart
              segments={statusSegments}
              ariaLabel="Opportunity briefs grouped by application status"
              centerLabel="Briefs"
              centerValue={String(listings.length)}
            />
          </DashboardCard>

          <DashboardCard
            span={12}
            eyebrow="Opportunity board"
            title="Commercial briefs"
            description="Apply with your portfolio, or save a brief to review later."
            actions={
              <Tabs
                ariaLabel="Filter opportunities by type"
                value={filter}
                onChange={(value) => setFilter(value as OpportunityFilter)}
                items={tabs}
              />
            }
          >
            {visibleListings.length === 0 ? (
              <EditorialEmpty
                compact
                illustration={STUDIO_ILLUSTRATIONS.emptyLibrary}
                title="No opportunities match this view"
                description="Try another brief type or clear the saved filter to see every open call."
              />
            ) : (
              <ul className="grid gap-3 lg:grid-cols-2">
                {visibleListings.map((listing, index) => {
                  const applied =
                    listing.applicationStatus === 'Applied' ||
                    listing.applicationStatus === 'Shortlisted';
                  const image = getBrandImagery(listing.id);
                  const swatches =
                    OPPORTUNITY_SWATCHES[
                      stableHash(listing.brand) % OPPORTUNITY_SWATCHES.length
                    ]!;
                  return (
                    <li key={listing.id} className="min-w-0">
                      <EditorialCard
                        image={image.src}
                        imageAlt={image.alt}
                        aspectClassName="aspect-[16/9]"
                        eyebrow={listing.brand}
                        title={listing.title}
                        description={listing.summary}
                        revealDelay={Math.min(index, 6) * 40}
                        badge={<Badge variant="gold">{listing.type}</Badge>}
                        overlayCaption={
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/35 px-2.5 py-1 text-[10px] font-medium text-white backdrop-blur-sm">
                              <Euro aria-hidden="true" className="size-3" />
                              <span className="font-semibold">
                                {listing.budget}
                              </span>
                            </span>
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/35 px-2.5 py-1 text-[10px] font-medium text-white backdrop-blur-sm">
                              <CalendarClock
                                aria-hidden="true"
                                className="size-3"
                              />
                              Closes {listing.deadline}
                            </span>
                          </div>
                        }
                        footer={
                          <div className="flex flex-col gap-2.5">
                            <div className="flex items-center justify-between gap-2">
                              <SwatchRibbon colors={swatches} size="xs" />
                              <div className="flex flex-wrap gap-1.5">
                                {listing.deliverables.map((deliverable) => (
                                  <Badge key={deliverable} variant="muted">
                                    {deliverable}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              {applied ? (
                                <p className="inline-flex items-center gap-1.5 text-xs font-medium text-success-text">
                                  <Check
                                    aria-hidden="true"
                                    className="size-3.5"
                                  />
                                  {listing.applicationStatus === 'Shortlisted'
                                    ? 'Shortlisted by the brand'
                                    : 'Application submitted'}
                                </p>
                              ) : (
                                <Button
                                  type="button"
                                  variant="primary"
                                  size="sm"
                                  onClick={() => applyToListing(listing.id)}
                                >
                                  <Send
                                    aria-hidden="true"
                                    className="size-3.5"
                                  />
                                  Apply with portfolio
                                </Button>
                              )}
                              <Badge
                                variant={
                                  OPPORTUNITY_STATUS_BADGE[
                                    listing.applicationStatus
                                  ]
                                }
                              >
                                {listing.applicationStatus}
                              </Badge>
                            </div>
                          </div>
                        }
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="inline-flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
                            <Building2
                              aria-hidden="true"
                              className="size-3.5"
                            />
                            {listing.brand}
                            <span aria-hidden="true">·</span>
                            <MapPin aria-hidden="true" className="size-3.5" />
                            {listing.location}
                          </p>
                          <button
                            type="button"
                            onClick={() => toggleSaved(listing.id)}
                            aria-pressed={listing.saved}
                            aria-label={
                              listing.saved
                                ? `Remove ${listing.title} from saved`
                                : `Save ${listing.title}`
                            }
                            className={cn(
                              'inline-flex size-8 shrink-0 items-center justify-center rounded-button border border-border bg-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                              listing.saved
                                ? 'border-accent/50 bg-accent/10 text-gold-text'
                                : 'text-muted-foreground hover:text-foreground',
                            )}
                          >
                            <Bookmark
                              aria-hidden="true"
                              className={cn(
                                'size-4',
                                listing.saved && 'fill-current',
                              )}
                            />
                          </button>
                        </div>
                      </EditorialCard>
                    </li>
                  );
                })}
              </ul>
            )}
          </DashboardCard>
        </DashboardGrid>
      </div>
    </PageShell>
  );
}
