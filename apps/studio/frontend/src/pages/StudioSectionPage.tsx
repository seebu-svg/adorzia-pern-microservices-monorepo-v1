import { ArrowUpRight } from 'lucide-react';
import {
  Badge,
  PageShell,
  buttonVariants,
  type ContentLayout,
} from '@adorzia/ui';

import { BentoCard, BentoGrid } from '../components/bento/BentoGrid';
import type { StudioCardItem } from '../data/mock';
import { useStudioDetailDrawer } from '../hooks/useStudioDetailDrawer';

export interface StudioSectionPageProps {
  title: string;
  description: string;
  layout?: ContentLayout;
  items: readonly StudioCardItem[];
  actionLabel?: string;
  drawerHref?: string;
  drawerFooterLabel?: string;
}

/**
 * Generic Studio workspace scaffold: renders a page header and a bento grid of
 * typed mock records. Selecting a card opens the contextual right drawer.
 */
export function StudioSectionPage({
  title,
  description,
  layout = 'wide',
  items,
  actionLabel,
  drawerHref,
  drawerFooterLabel,
}: StudioSectionPageProps) {
  const openStudioDetail = useStudioDetailDrawer();

  return (
    <PageShell
      title={title}
      description={description}
      layout={layout}
      meta={<Badge variant="muted">{items.length} records</Badge>}
      actions={
        actionLabel ? (
          <button
            type="button"
            className={buttonVariants({ variant: 'primary', size: 'sm' })}
          >
            {actionLabel}
          </button>
        ) : undefined
      }
    >
      <BentoGrid>
        {items.map((item) => (
          <BentoCard
            key={item.id}
            span={item.span ?? 'sm'}
            eyebrow={item.subtitle}
            title={item.title}
            description={item.description}
            action={
              <button
                type="button"
                onClick={() =>
                  openStudioDetail(item, {
                    href: drawerHref,
                    footerLabel: drawerFooterLabel,
                  })
                }
                aria-label={`Open details for ${item.title}`}
                className="inline-flex size-8 items-center justify-center rounded-button border border-border bg-background text-muted-foreground transition-colors hover:border-accent/60 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </button>
            }
          >
            {item.tags && item.tags.length > 0 ? (
              <div className="flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <Badge key={tag} variant="muted">
                    {tag}
                  </Badge>
                ))}
              </div>
            ) : null}
            <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-[11px] text-muted-foreground">
              {item.meta.slice(0, 2).map((field) => (
                <span key={field.label}>
                  <span className="text-muted-foreground/70">
                    {field.label}:
                  </span>{' '}
                  {field.value}
                </span>
              ))}
            </div>
          </BentoCard>
        ))}
      </BentoGrid>
    </PageShell>
  );
}
