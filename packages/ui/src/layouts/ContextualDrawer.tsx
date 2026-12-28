import { X } from 'lucide-react';
import { useEffect, useId } from 'react';

import { cn } from '../utils/cn.js';
import type { ContextualDrawerContent } from './types.js';

const WIDTH_CLASS = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-xl',
} as const;

export interface ContextualDrawerProps {
  open: boolean;
  content: ContextualDrawerContent | null;
  onClose: () => void;
}

/**
 * Optional right-hand contextual drawer for detail and inspection panels.
 * Dismissible via the close button, overlay click, or Escape.
 */
export function ContextualDrawer({
  open,
  content,
  onClose,
}: ContextualDrawerProps) {
  const titleId = useId();

  useEffect(() => {
    if (!open) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open || !content) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="presentation"
    >
      <div
        className="fixed inset-0 bg-black/35 backdrop-blur-[2px] animate-[backdrop-enter_140ms_ease-out]"
        aria-hidden="true"
        onClick={onClose}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={cn(
          'relative z-10 flex h-full w-full flex-col border-l border-border bg-card text-foreground shadow-card-hover animate-[drawer-enter_180ms_ease-out] motion-reduce:animate-none',
          WIDTH_CLASS[content.width ?? 'md'],
        )}
      >
        <header className="flex items-start justify-between gap-3 border-b border-border px-5 py-4">
          <div className="min-w-0">
            <h2
              id={titleId}
              className="font-sans text-base font-semibold tracking-tight text-foreground"
            >
              {content.title}
            </h2>
            {content.subtitle ? (
              <p className="mt-0.5 text-xs text-muted-foreground">
                {content.subtitle}
              </p>
            ) : null}
            {content.description ? (
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {content.description}
              </p>
            ) : null}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="inline-flex size-8 shrink-0 items-center justify-center rounded-button text-muted-foreground transition-colors hover:bg-background hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <X aria-hidden="true" className="size-4" />
          </button>
        </header>
        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4">
          {content.content}
        </div>
        {content.footer ? (
          <footer className="border-t border-border px-5 py-3">
            {content.footer}
          </footer>
        ) : null}
      </aside>
    </div>
  );
}
