import { useCallback } from 'react';
import {
  Badge,
  Link,
  buttonVariants,
  useAppDrawer,
  type ContextualDrawerContent,
} from '@adorzia/ui';

import type { StudioCardItem } from '../data/mock';
import { SwatchRibbon } from '../components/editorial';

export interface StudioDetailDrawerOptions {
  /** Route the drawer footer links to, e.g. the full workspace module. */
  href?: string;
  footerLabel?: string;
  /** Optional editorial cover image shown above the detail list. */
  coverImage?: { src: string; alt: string };
  /** Optional palette swatches shown beneath the cover. */
  swatches?: readonly string[];
}

/**
 * Opens the Studio contextual drawer for a creative record: used by both the
 * dashboard bento previews and the section scaffolds.
 */
export function useStudioDetailDrawer() {
  const { openDrawer, closeDrawer } = useAppDrawer();

  return useCallback(
    (item: StudioCardItem, options: StudioDetailDrawerOptions = {}) => {
      const footer = options.href ? (
        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={closeDrawer}
            className={buttonVariants({ variant: 'secondary', size: 'sm' })}
          >
            Close
          </button>
          <Link
            to={options.href}
            onClick={closeDrawer}
            className={buttonVariants({ variant: 'primary', size: 'sm' })}
          >
            {options.footerLabel ?? 'Open module'}
          </Link>
        </div>
      ) : (
        <div className="flex items-center justify-end">
          <button
            type="button"
            onClick={closeDrawer}
            className={buttonVariants({ variant: 'primary', size: 'sm' })}
          >
            {options.footerLabel ?? 'Close details'}
          </button>
        </div>
      );

      const content: ContextualDrawerContent = {
        title: item.title,
        subtitle: item.subtitle,
        description: item.description,
        width: 'md',
        content: (
          <div className="flex flex-col gap-4">
            {options.coverImage ? (
              <div className="group relative aspect-[16/9] overflow-hidden rounded-button border border-border bg-muted">
                <img
                  src={options.coverImage.src}
                  alt={options.coverImage.alt}
                  loading="lazy"
                  decoding="async"
                  className="img-zoom absolute inset-0 size-full object-cover"
                />
              </div>
            ) : null}
            {options.swatches && options.swatches.length > 0 ? (
              <SwatchRibbon colors={options.swatches} />
            ) : null}
            <dl className="grid grid-cols-2 gap-3 text-sm">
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
            {item.tags && item.tags.length > 0 ? (
              <div className="flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <Badge key={tag} variant="gold">
                    {tag}
                  </Badge>
                ))}
              </div>
            ) : null}
            <p className="text-xs leading-relaxed text-muted-foreground">
              Contextual creative details appear in this panel. Live Studio data
              will be connected in a later milestone.
            </p>
          </div>
        ),
        footer,
      };

      openDrawer(content);
    },
    [closeDrawer, openDrawer],
  );
}
