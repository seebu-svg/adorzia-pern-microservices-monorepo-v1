import type { ReactNode } from 'react';
import { cn } from '@adorzia/ui';

export interface EditorialEmptyProps {
  illustration: string;
  illustrationAlt?: string;
  title: string;
  description?: string;
  action?: ReactNode;
  tone?: 'empty' | 'error';
  compact?: boolean;
  className?: string;
}

/** Illustration-led empty or error state for use inside data state slots. */
export function EditorialEmpty({
  illustration,
  illustrationAlt,
  title,
  description,
  action,
  tone = 'empty',
  compact = false,
  className,
}: EditorialEmptyProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center rounded-card border border-dashed text-center',
        tone === 'error'
          ? 'border-error/40 bg-error/5'
          : 'border-border bg-card/60',
        compact ? 'gap-2 px-4 py-6' : 'gap-3 px-6 py-10',
        className,
      )}
    >
      <img
        src={illustration}
        alt={illustrationAlt ?? ''}
        aria-hidden={illustrationAlt ? undefined : 'true'}
        loading="lazy"
        decoding="async"
        className={cn(
          'w-auto opacity-90',
          compact ? 'h-20' : 'h-28',
          tone === 'error' && 'opacity-80',
        )}
      />
      <div className="max-w-md">
        <p className="text-sm font-semibold text-foreground">{title}</p>
        {description ? (
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="mt-1">{action}</div> : null}
    </div>
  );
}
