import { ArrowUpRight } from 'lucide-react';
import {
  Badge,
  Link,
  PageShell,
  type ContentLayout,
} from '@adorzia/ui';

import type { AdminMetaField } from '../data/mock';

export interface AdminGroupCard {
  id: string;
  title: string;
  description: string;
  to: string;
  count?: string | number;
  meta?: readonly AdminMetaField[];
  tags?: readonly string[];
}

export interface AdminGroupPageProps {
  title: string;
  description: string;
  layout?: ContentLayout;
  cards: readonly AdminGroupCard[];
}

/**
 * Admin group overview scaffold: parent routes in the hierarchical navigation
 * link down to each child module with summary counts and metadata.
 */
export function AdminGroupPage({
  title,
  description,
  layout = 'wide',
  cards,
}: AdminGroupPageProps) {
  return (
    <PageShell
      title={title}
      description={description}
      layout={layout}
      meta={<Badge variant="muted">{cards.length} modules</Badge>}
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {cards.map((card) => (
          <Link
            key={card.id}
            to={card.to}
            className="group flex flex-col gap-3 rounded-card border border-border bg-card p-5 shadow-card transition-colors hover:border-accent/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  Module
                </p>
                <h2 className="mt-1 font-sans text-base font-semibold tracking-tight text-foreground group-hover:text-link">
                  {card.title}
                </h2>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                {card.count !== undefined ? (
                  <Badge variant="muted">{card.count}</Badge>
                ) : null}
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4 text-muted-foreground transition-colors group-hover:text-accent"
                />
              </div>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {card.description}
            </p>
            {card.tags && card.tags.length > 0 ? (
              <div className="flex flex-wrap gap-1.5">
                {card.tags.map((tag) => (
                  <Badge key={tag} variant="gold">
                    {tag}
                  </Badge>
                ))}
              </div>
            ) : null}
            {card.meta && card.meta.length > 0 ? (
              <dl className="mt-auto grid grid-cols-2 gap-3 text-sm">
                {card.meta.map((field) => (
                  <div
                    key={field.label}
                    className="rounded-button border border-border bg-background/60 px-3 py-2"
                  >
                    <dt className="text-[11px] uppercase tracking-wide text-muted-foreground">
                      {field.label}
                    </dt>
                    <dd className="mt-0.5 font-medium text-foreground">
                      {field.value}
                    </dd>
                  </div>
                ))}
              </dl>
            ) : null}
          </Link>
        ))}
      </div>
    </PageShell>
  );
}
