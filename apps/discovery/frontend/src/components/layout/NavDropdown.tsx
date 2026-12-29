import { ChevronDown } from 'lucide-react';
import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { cn } from '@adorzia/ui';

import type { NavMenuItem } from './siteNavigation';

export const NAV_LINK_CLASS = cn(
  'group inline-flex h-12 items-center gap-1 whitespace-nowrap',
  'border-b-2 border-transparent px-3.5 text-[13px] font-medium tracking-[0.01em]',
  'transition-colors duration-200 motion-reduce:transition-none',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-inset',
);

export interface NavDropdownProps {
  label: string;
  href: string;
  items: readonly NavMenuItem[];
  active: boolean;
  currentPage: boolean;
}

/**
 * Contextual main-navigation item with an accessible dropdown menu.
 *
 * The top-level link remains a real link. Hover opens the menu for pointer
 * users; keyboard users open it with ArrowDown / ArrowUp, cycle with arrow
 * keys, and close with Escape. Outside presses and focus loss dismiss it.
 */
export function NavDropdown({
  label,
  href,
  items,
  active,
  currentPage,
}: NavDropdownProps) {
  const [open, setOpen] = useState(false);
  const [pendingFocus, setPendingFocus] = useState<number | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLAnchorElement>(null);
  const itemRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const triggerId = useId();
  const panelId = useId();

  const focusMenuItem = (index: number) => {
    const count = items.length;
    if (count === 0) return;
    const normalized = ((index % count) + count) % count;
    if (!open) {
      setOpen(true);
      setPendingFocus(normalized);
      return;
    }
    itemRefs.current[normalized]?.focus();
  };

  useEffect(() => {
    if (!open || pendingFocus === null) return;
    itemRefs.current[pendingFocus]?.focus();
    setPendingFocus(null);
  }, [open, pendingFocus]);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const handleTriggerKeyDown = (event: KeyboardEvent<HTMLAnchorElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      focusMenuItem(0);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      focusMenuItem(items.length - 1);
    } else if (event.key === 'Escape' && open) {
      event.preventDefault();
      setOpen(false);
    }
  };

  const handleItemKeyDown = (
    event: KeyboardEvent<HTMLAnchorElement>,
    index: number,
  ) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      focusMenuItem(index + 1);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      focusMenuItem(index - 1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      focusMenuItem(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      focusMenuItem(items.length - 1);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      setOpen(false);
      triggerRef.current?.focus();
    }
  };

  return (
    <div
      ref={rootRef}
      onPointerEnter={(event) => {
        if (event.pointerType !== 'touch') setOpen(true);
      }}
      onPointerLeave={() => {
        if (!rootRef.current?.contains(document.activeElement)) {
          setOpen(false);
        }
      }}
      onBlur={(event) => {
        if (!rootRef.current?.contains(event.relatedTarget as Node | null)) {
          setOpen(false);
        }
      }}
    >
      <a
        ref={triggerRef}
        id={triggerId}
        href={href}
        aria-current={active ? (currentPage ? 'page' : 'location') : undefined}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-controls={panelId}
        aria-keyshortcuts="ArrowDown"
        onKeyDown={handleTriggerKeyDown}
        onClick={() => setOpen(false)}
        className={cn(
          NAV_LINK_CLASS,
          active
            ? 'border-brand-burgundy text-brand-burgundy'
            : 'text-brand-charcoal hover:border-brand-gold hover:text-brand-burgundy',
        )}
      >
        {label}
        <ChevronDown
          aria-hidden="true"
          strokeWidth={1.75}
          className={cn(
            'size-3.5 shrink-0 text-brand-gold transition-transform duration-200 motion-reduce:transition-none',
            open && 'rotate-180',
          )}
        />
      </a>

      {open ? (
        <div
          id={panelId}
          role="menu"
          aria-labelledby={triggerId}
          className="absolute left-0 top-full z-50 w-80 rounded-md border border-border bg-brand-white p-2 text-brand-charcoal shadow-card-hover animate-[dropdown-enter_140ms_ease-out] motion-reduce:animate-none"
        >
          {items.map((item, index) => (
            <a
              key={`${item.href}-${item.label}`}
              ref={(node) => {
                itemRefs.current[index] = node;
              }}
              href={item.href}
              role="menuitem"
              tabIndex={-1}
              onClick={() => setOpen(false)}
              onKeyDown={(event) => handleItemKeyDown(event, index)}
              className="group flex flex-col gap-0.5 rounded-[4px] px-3 py-2.5 transition-colors duration-150 hover:bg-[#faf7f1] focus-visible:bg-[#faf7f1] focus-visible:outline-none motion-reduce:transition-none"
            >
              <span className="text-[13px] font-medium leading-snug text-brand-charcoal transition-colors group-hover:text-brand-burgundy">
                {item.label}
              </span>
              <span className="text-xs leading-relaxed text-muted-foreground">
                {item.description}
              </span>
            </a>
          ))}
        </div>
      ) : null}
    </div>
  );
}
