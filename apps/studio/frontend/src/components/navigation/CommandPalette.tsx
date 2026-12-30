import { CornerDownLeft, Search } from 'lucide-react';
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from 'react';
import { cn, useNavigate } from '@adorzia/ui';

import { COMMAND_GROUPS, filterCommands, type CommandItem } from './data';

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

const KEY_HINT_CLASS =
  'inline-flex min-w-5 items-center justify-center rounded-md border border-border bg-card px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground';

/** Command palette with live filtering and keyboard navigation (Ctrl/Cmd + K). */
export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setActiveIndex(0);
    const previousFocus =
      typeof document !== 'undefined'
        ? (document.activeElement as HTMLElement | null)
        : null;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 0);
    function handleEscape(event: globalThis.KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current();
        return;
      }
      if (event.key !== 'Tab') return;
      const dialog = dialogRef.current;
      if (!dialog) return;
      const focusables = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (focusables.length === 0) {
        event.preventDefault();
        dialog.focus();
        return;
      }
      const first = focusables[0]!;
      const last = focusables[focusables.length - 1]!;
      const active = document.activeElement;
      if (event.shiftKey) {
        if (active === first || !dialog.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last || !dialog.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    }
    window.addEventListener('keydown', handleEscape);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleEscape);
      previousFocus?.focus?.();
    };
  }, [open]);

  const filtered = useMemo(() => filterCommands(query), [query]);
  const activePosition =
    filtered.length === 0 ? -1 : Math.min(activeIndex, filtered.length - 1);

  const selectItem = useCallback(
    (item: CommandItem) => {
      navigate(item.href);
      setQuery('');
      setActiveIndex(0);
      onClose();
    },
    [navigate, onClose],
  );

  function handleKeyDown(event: ReactKeyboardEvent<HTMLDivElement>) {
    if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (filtered.length === 0) return;
      setActiveIndex(
        (index) => (Math.min(index, filtered.length - 1) + 1) % filtered.length,
      );
      return;
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (filtered.length === 0) return;
      setActiveIndex((index) =>
        index <= 0 || index > filtered.length - 1
          ? filtered.length - 1
          : index - 1,
      );
      return;
    }

    if (event.key === 'Enter') {
      event.preventDefault();
      const item = activePosition >= 0 ? filtered[activePosition] : undefined;
      if (item) selectItem(item);
    }
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-start justify-center px-4 pt-[10vh] sm:pt-[14vh]"
      role="presentation"
    >
      <div
        className="fixed inset-0 bg-black/35 backdrop-blur-[2px] animate-[backdrop-enter_140ms_ease-out]"
        aria-hidden="true"
        onClick={onClose}
      />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        tabIndex={-1}
        onKeyDown={handleKeyDown}
        className="relative z-10 w-full max-w-2xl overflow-hidden rounded-card border border-border bg-card text-foreground shadow-card-hover animate-[palette-enter_160ms_ease-out]"
      >
        <div className="flex items-center gap-3 border-b border-border px-4">
          <Search
            aria-hidden="true"
            className="size-4 shrink-0 text-muted-foreground"
          />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            placeholder="Search designs, collections, brands, pages and actions…"
            aria-label="Search Studio"
            role="combobox"
            aria-expanded="true"
            aria-controls="command-palette-results"
            aria-autocomplete="list"
            aria-activedescendant={
              activePosition >= 0
                ? `command-option-${filtered[activePosition]?.id}`
                : undefined
            }
            className="h-14 min-w-0 flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
          <kbd className={cn(KEY_HINT_CLASS, 'shrink-0')}>Esc</kbd>
        </div>

        <div
          id="command-palette-results"
          role="listbox"
          aria-label="Search results"
          className="max-h-[min(24rem,55vh)] overflow-y-auto p-2"
        >
          {filtered.length === 0 ? (
            <div className="px-3 py-10 text-center text-sm text-muted-foreground">
              No results for “{query}”. Try a designer, collection or action.
            </div>
          ) : (
            COMMAND_GROUPS.map((group) => {
              const items = filtered.filter((item) => item.group === group);
              if (items.length === 0) return null;
              return (
                <div key={group} className="pb-1 last:pb-0">
                  <p className="px-3 pb-1.5 pt-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                    {group}
                  </p>
                  <div
                    role="group"
                    aria-label={group}
                    className="flex flex-col gap-0.5"
                  >
                    {items.map((item) => {
                      const index = filtered.indexOf(item);
                      const isActive = index === activePosition;
                      const Icon = item.icon;
                      return (
                        <button
                          key={item.id}
                          id={`command-option-${item.id}`}
                          type="button"
                          role="option"
                          aria-selected={isActive}
                          onMouseEnter={() => setActiveIndex(index)}
                          onClick={() => selectItem(item)}
                          className={cn(
                            'flex w-full items-center gap-3 rounded-button px-3 py-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                            isActive ? 'bg-background' : 'hover:bg-background',
                          )}
                        >
                          <span
                            className={cn(
                              'inline-flex size-8 shrink-0 items-center justify-center rounded-button border border-border bg-card text-muted-foreground transition-colors',
                              isActive && 'border-accent/50 text-accent',
                            )}
                          >
                            <Icon aria-hidden="true" className="size-4" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-sm font-medium text-foreground">
                              {item.label}
                            </span>
                            <span className="block truncate text-xs text-muted-foreground">
                              {item.description}
                            </span>
                          </span>
                          {isActive ? (
                            <CornerDownLeft
                              aria-hidden="true"
                              className="size-3.5 shrink-0 text-muted-foreground"
                            />
                          ) : null}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-background/50 px-4 py-2 text-[11px] text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <kbd className={KEY_HINT_CLASS}>↑</kbd>
            <kbd className={KEY_HINT_CLASS}>↓</kbd>
            Navigate
          </span>
          <span className="flex items-center gap-1.5">
            <kbd className={KEY_HINT_CLASS}>↵</kbd>
            Select
          </span>
          <span className="flex items-center gap-1.5">
            <kbd className={KEY_HINT_CLASS}>Esc</kbd>
            Close
          </span>
        </div>
      </div>
    </div>
  );
}
