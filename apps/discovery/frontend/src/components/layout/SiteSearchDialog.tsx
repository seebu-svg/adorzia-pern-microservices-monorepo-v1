import { Search, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

import { filterSiteSearch } from './siteNavigation';

export interface SiteSearchDialogProps {
  open: boolean;
  onClose: () => void;
}

/** Global website search dialog with live filtering across mock directory data. */
export function SiteSearchDialog({ open, onClose }: SiteSearchDialogProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;

    setQuery('');
    const frame = window.requestAnimationFrame(() => inputRef.current?.focus());
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);

    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  const groups = filterSiteSearch(query);
  const resultCount = groups.reduce(
    (total, group) => total + group.items.length,
    0,
  );
  const trimmedQuery = query.trim();
  const searchHref = trimmedQuery
    ? `/search?q=${encodeURIComponent(trimmedQuery)}`
    : '/search';

  return (
    <div className="fixed inset-0 z-[60] flex items-start justify-center px-4 pt-20 sm:pt-28">
      <div
        className="fixed inset-0 bg-black/45 backdrop-blur-[2px] animate-[backdrop-enter_140ms_ease-out]"
        aria-hidden="true"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Global search"
        className="relative z-10 w-full max-w-2xl overflow-hidden rounded-card border border-border bg-card text-foreground shadow-card-hover animate-[palette-enter_160ms_ease-out]"
      >
        <form
          action="/search"
          method="get"
          onSubmit={onClose}
          className="flex items-center gap-3 border-b border-border px-4"
        >
          <Search
            aria-hidden="true"
            strokeWidth={1.75}
            className="size-[18px] shrink-0 text-muted-foreground"
          />
          <input
            ref={inputRef}
            name="q"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Search Adorzia"
            placeholder="Search designers, brands, collections, editorial…"
            className="h-14 w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="inline-flex size-8 shrink-0 items-center justify-center rounded-button text-muted-foreground transition-colors hover:bg-background hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <X aria-hidden="true" strokeWidth={1.75} className="size-4" />
          </button>
        </form>

        <div className="max-h-[min(60vh,28rem)] overflow-y-auto p-2">
          <p className="sr-only" role="status">
            {resultCount} {resultCount === 1 ? 'result' : 'results'}
          </p>
          {groups.length > 0 ? (
            groups.map((group) => (
              <div key={group.category} className="py-1">
                <p className="flex items-center gap-2 px-3 pb-1.5 pt-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  <span
                    aria-hidden="true"
                    className="size-1 rounded-full bg-accent/90"
                  />
                  {group.category}
                </p>
                <ul className="flex flex-col gap-0.5">
                  {group.items.map((item) => (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        onClick={onClose}
                        className="group flex items-center gap-3 rounded-button px-3 py-2.5 transition-colors duration-150 hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <span className="flex min-w-0 flex-col gap-0.5">
                          <span className="truncate text-[13px] font-medium text-foreground">
                            {item.label}
                          </span>
                          <span className="truncate text-xs text-muted-foreground">
                            {item.description}
                          </span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))
          ) : (
            <p className="px-3 py-10 text-center text-sm text-muted-foreground">
              No results for “{query.trim()}”. Try a designer, brand or
              collection.
            </p>
          )}
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-border px-4 py-2.5 text-[11px] text-muted-foreground">
          <span>Press Esc to close</span>
          <span className="inline-flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5">
              <kbd className="rounded border border-border bg-background px-1.5 py-0.5 font-sans text-[10px] font-medium leading-none">
                ↵
              </kbd>
              to search all
            </span>
            <a
              href={searchHref}
              onClick={onClose}
              className="inline-flex items-center gap-1 font-medium text-foreground transition-colors hover:text-accent"
            >
              View all results
            </a>
          </span>
        </div>
      </div>
    </div>
  );
}
