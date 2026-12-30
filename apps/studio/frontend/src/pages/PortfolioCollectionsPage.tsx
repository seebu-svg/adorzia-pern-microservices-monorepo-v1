import { Globe, Layers, Plus, ShieldCheck } from 'lucide-react';
import { useMemo } from 'react';
import {
  Badge,
  DashboardCard,
  DashboardGrid,
  Link,
  PageShell,
  buttonVariants,
} from '@adorzia/ui';

import { Moodboard, StudioPageBanner } from '../components/editorial';
import {
  STUDIO_HEROES,
  STUDIO_MOODBOARD_TILES,
} from '../data/studioImagery';
import { PORTFOLIO_COLLECTIONS } from '../data/portfolioPassport';
import { PortfolioSectionNav } from '../features/portfolio/components/PortfolioSectionNav';
import { PortfolioCollectionsPanel } from '../features/profile/components/PortfolioWorkPanels';
import { PublishedCollectionsPanel } from '../features/profile/components/DigitalPassportPanels';

const LINK_ACTION_CLASS =
  'inline-flex items-center gap-1 text-xs font-medium text-link underline-offset-4 hover:underline';

/**
 * Collections: curated bodies of work, moodboards and concepts with public and
 * private visibility context linking back to All Designs.
 */
export function PortfolioCollectionsPage() {
  const visibilityCounts = useMemo(() => {
    const counts = { Public: 0, Private: 0, Mixed: 0 };
    for (const collection of PORTFOLIO_COLLECTIONS) {
      counts[collection.visibility] += 1;
    }
    return counts;
  }, []);

  return (
    <PageShell title="Collections" layout="wide" hideHeader>
      <div className="flex flex-col gap-5">
        <StudioPageBanner
          image={STUDIO_HEROES.portfolio.src}
          imageAlt={STUDIO_HEROES.portfolio.alt}
          breadcrumbs={[
            { label: 'Workspace', to: '/dashboard' },
            { label: 'Portfolio', to: '/portfolio/designs' },
            { label: 'Collections' },
          ]}
          eyebrow="Portfolio · Collections"
          title="Collections"
          description="Group related designs into seasonal collections, moodboards and concepts, then decide what stays public or private."
          meta={
            <Badge variant="gold">
              {PORTFOLIO_COLLECTIONS.length} collections
            </Badge>
          }
          actions={
            <>
              <Link
                to="/portfolio/designs"
                className={buttonVariants({ variant: 'secondary', size: 'sm' })}
              >
                <Layers aria-hidden="true" className="size-3.5" />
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
        <PortfolioSectionNav active="collections" />

        <DashboardGrid>
          <PortfolioCollectionsPanel />
          <DashboardCard
            span={4}
            eyebrow="Visibility"
            title="Collection visibility"
            description="Collection visibility follows the designs inside it. Keep work private until it is ready to publish."
            actions={
              <Badge variant="muted">
                {PORTFOLIO_COLLECTIONS.length} curated
              </Badge>
            }
            footer={
              <Link
                to="/portfolio/designs"
                className={LINK_ACTION_CLASS}
              >
                Manage design visibility
              </Link>
            }
          >
            <div className="grid gap-2">
              {(
                [
                  {
                    id: 'Public',
                    label: 'Public collections',
                    icon: Globe,
                    tone: 'text-success-text',
                  },
                  {
                    id: 'Private',
                    label: 'Private collections',
                    icon: ShieldCheck,
                    tone: 'text-muted-foreground',
                  },
                  {
                    id: 'Mixed',
                    label: 'Mixed visibility',
                    icon: Layers,
                    tone: 'text-info-text',
                  },
                ] as const
              ).map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-2 rounded-button border border-border bg-background/60 px-3 py-2"
                  >
                    <span className="inline-flex items-center gap-2 text-xs font-medium text-foreground">
                      <Icon
                        aria-hidden="true"
                        className={`size-3.5 ${item.tone}`}
                      />
                      {item.label}
                    </span>
                    <span className="text-sm font-semibold text-foreground">
                      {visibilityCounts[item.id]}
                    </span>
                  </div>
                );
              })}
            </div>
          </DashboardCard>

          <DashboardCard
            span={12}
            eyebrow="Atelier moodboard"
            title="Moodboards & concepts"
            description="Fabric studies, croquis and colour direction behind the current collections."
            actions={
              <Link
                to="/creative/design-library"
                className={LINK_ACTION_CLASS}
              >
                Open design library
              </Link>
            }
          >
            <Moodboard
              tiles={STUDIO_MOODBOARD_TILES.map((tile) => ({
                image: tile.image.src,
                alt: tile.image.alt,
                label: tile.label,
              }))}
              variant="collage"
            />
          </DashboardCard>

          <PublishedCollectionsPanel />
          <DashboardCard
            span={8}
            eyebrow="Next steps"
            title="Grow your collections"
            description="Add designs to a collection, review visibility or check how your work is performing."
          >
            <div className="grid gap-3 sm:grid-cols-3">
              <Link
                to="/portfolio/designs/new"
                className="flex min-w-0 flex-col gap-1.5 rounded-button border border-border bg-background/60 p-3.5 transition-colors hover:border-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="text-sm font-medium text-foreground">
                  New design
                </span>
                <span className="text-[11px] leading-relaxed text-muted-foreground">
                  Start a new piece and add it to a collection.
                </span>
              </Link>
              <Link
                to="/portfolio/designs"
                className="flex min-w-0 flex-col gap-1.5 rounded-button border border-border bg-background/60 p-3.5 transition-colors hover:border-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="text-sm font-medium text-foreground">
                  All Designs
                </span>
                <span className="text-[11px] leading-relaxed text-muted-foreground">
                  Filter the catalogue by collection, discipline or visibility.
                </span>
              </Link>
              <Link
                to="/portfolio/insights"
                className="flex min-w-0 flex-col gap-1.5 rounded-button border border-border bg-background/60 p-3.5 transition-colors hover:border-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="text-sm font-medium text-foreground">
                  Portfolio Insights
                </span>
                <span className="text-[11px] leading-relaxed text-muted-foreground">
                  See performance, reach and discipline distribution.
                </span>
              </Link>
            </div>
          </DashboardCard>
        </DashboardGrid>
      </div>
    </PageShell>
  );
}
