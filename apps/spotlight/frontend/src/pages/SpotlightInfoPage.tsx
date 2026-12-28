import {
  Badge,
  PageShell,
  buttonVariants,
  type ContentLayout,
} from '@adorzia/ui';

import type { SpotlightInfoCard } from '../data/mock';

export interface SpotlightInfoPageProps {
  title: string;
  description: string;
  layout?: ContentLayout;
  items: readonly SpotlightInfoCard[];
  actionLabel?: string;
}

/** Generic card scaffold for Spotlight settings and support destinations. */
export function SpotlightInfoPage({
  title,
  description,
  layout = 'centered',
  items,
  actionLabel,
}: SpotlightInfoPageProps) {
  return (
    <PageShell
      title={title}
      description={description}
      layout={layout}
      meta={<Badge variant="muted">{items.length} sections</Badge>}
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
      <div className="grid gap-4 sm:grid-cols-2">
        {items.map((item) => (
          <section
            key={item.id}
            className="flex flex-col gap-3 rounded-card border border-border bg-card p-5 shadow-card"
          >
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                {item.subtitle}
              </p>
              <h2 className="mt-1 font-sans text-base font-semibold tracking-tight text-foreground">
                {item.title}
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {item.description}
              </p>
            </div>
            {item.tags && item.tags.length > 0 ? (
              <div className="flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <Badge key={tag} variant="gold">
                    {tag}
                  </Badge>
                ))}
              </div>
            ) : null}
            <dl className="mt-auto grid grid-cols-2 gap-3 text-sm">
              {item.meta.map((field) => (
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
          </section>
        ))}
      </div>
    </PageShell>
  );
}
