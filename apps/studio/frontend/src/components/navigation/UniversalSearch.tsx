import { Search } from 'lucide-react';
import { useEffect, useState } from 'react';
import { cn } from '@adorzia/ui';

export interface UniversalSearchProps {
  onOpen: () => void;
  className?: string;
}

/** Desktop search trigger that advertises the Ctrl/Cmd + K command palette shortcut. */
export function UniversalSearch({ onOpen, className }: UniversalSearchProps) {
  const [shortcut, setShortcut] = useState('Ctrl K');

  useEffect(() => {
    if (typeof navigator === 'undefined') return;
    const platform = navigator.platform || navigator.userAgent;
    if (/Mac|iPhone|iPad|iPod/i.test(platform)) setShortcut('⌘ K');
  }, []);

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label="Search Studio (Ctrl/Cmd + K)"
      className={cn(
        'group hidden h-10 w-full max-w-xl items-center gap-3 rounded-button border border-border bg-input px-3.5 text-left text-sm font-medium text-muted-foreground transition-colors hover:border-accent/60 hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:flex',
        className,
      )}
    >
      <Search
        aria-hidden="true"
        className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-accent"
      />
      <span className="min-w-0 flex-1 truncate">
        Search designs, collections, brands…
      </span>
      <kbd className="hidden shrink-0 items-center rounded-md border border-border bg-background px-1.5 py-0.5 text-[10px] font-medium tracking-wide text-muted-foreground sm:inline-flex">
        {shortcut}
      </kbd>
    </button>
  );
}
