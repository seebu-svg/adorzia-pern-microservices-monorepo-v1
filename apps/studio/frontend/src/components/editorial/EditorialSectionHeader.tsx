import type { ReactNode } from 'react';
import { cn } from '@adorzia/ui';

export interface EditorialSectionHeaderProps {
  title: ReactNode;
  description?: ReactNode;
  eyebrow?: ReactNode;
  action?: ReactNode;
  align?: 'left' | 'center';
  className?: string;
}

/**
 * Display-serif section heading that replaces repeated card eyebrows with a
 * lighter visual hierarchy.
 */
export function EditorialSectionHeader({
  title,
  description,
  eyebrow,
  action,
  align = 'left',
  className,
}: EditorialSectionHeaderProps) {
  return (
    <div
      className={cn(
        'flex flex-wrap items-end justify-between gap-3',
        align === 'center' && 'flex-col items-center text-center',
        className,
      )}
    >
      <div className={cn('min-w-0', align === 'center' && 'max-w-2xl')}>
        {eyebrow ? (
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-text">
            {eyebrow}
          </p>
        ) : null}
        <h2 className="mt-0.5 font-display text-xl font-semibold leading-tight tracking-tight text-foreground sm:text-2xl">
          {title}
        </h2>
        {description ? (
          <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-muted-foreground sm:text-sm">
            {description}
          </p>
        ) : null}
      </div>
      {action ? (
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {action}
        </div>
      ) : null}
    </div>
  );
}
