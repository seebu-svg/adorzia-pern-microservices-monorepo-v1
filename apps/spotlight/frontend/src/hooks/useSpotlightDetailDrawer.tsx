import { ArrowUpRight } from 'lucide-react';
import { useCallback } from 'react';
import {
  Badge,
  Link,
  buttonVariants,
  useAppDrawer,
  type ContextualDrawerContent,
} from '@adorzia/ui';

import type { SpotlightDrawerRecord } from '../data/mock';

/**
 * Opens the Spotlight contextual right drawer for an entry, judge or event
 * record. Shared by the stage board, overview and event profile.
 */
export function useSpotlightDetailDrawer() {
  const { openDrawer, closeDrawer } = useAppDrawer();

  return useCallback(
    (record: SpotlightDrawerRecord) => {
      const content: ContextualDrawerContent = {
        title: record.title,
        subtitle: record.subtitle,
        description: record.description,
        width: 'md',
        content: (
          <div className="flex flex-col gap-4">
            <dl className="grid grid-cols-2 gap-3 text-sm">
              {record.meta.map((field) => (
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
            {record.tags && record.tags.length > 0 ? (
              <div className="flex flex-wrap gap-1.5">
                {record.tags.map((tag) => (
                  <Badge key={tag} variant="gold">
                    {tag}
                  </Badge>
                ))}
              </div>
            ) : null}
            <p className="text-xs leading-relaxed text-muted-foreground">
              Contextual event details appear in this panel. Live Spotlight data
              will be connected in a later milestone.
            </p>
          </div>
        ),
        footer: (
          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={closeDrawer}
              className={buttonVariants({ variant: 'secondary', size: 'sm' })}
            >
              Close
            </button>
            {record.footerHref ? (
              <Link
                to={record.footerHref}
                onClick={closeDrawer}
                className={buttonVariants({ variant: 'primary', size: 'sm' })}
              >
                {record.footerLabel ?? 'Open module'}
                <ArrowUpRight aria-hidden="true" className="size-3.5" />
              </Link>
            ) : null}
          </div>
        ),
      };

      openDrawer(content);
    },
    [closeDrawer, openDrawer],
  );
}
