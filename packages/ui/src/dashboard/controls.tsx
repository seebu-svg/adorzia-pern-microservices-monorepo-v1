import type { ReactNode } from 'react';

import { cn } from '../utils/cn.js';

export interface TabItem {
  id: string;
  label: ReactNode;
  badge?: ReactNode;
}

export interface TabsProps {
  items: readonly TabItem[];
  value: string;
  onChange: (value: string) => void;
  ariaLabel: string;
  className?: string;
}

/** Controlled tab list used for client-side dashboard filtering. */
export function Tabs({
  items,
  value,
  onChange,
  ariaLabel,
  className,
}: TabsProps) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn(
        'inline-flex flex-wrap items-center gap-1 rounded-button border border-border bg-background/60 p-1',
        className,
      )}
    >
      {items.map((item) => {
        const active = item.id === value;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(item.id)}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-button px-2.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              active
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'text-muted-foreground hover:bg-background hover:text-foreground',
            )}
          >
            {item.label}
            {item.badge !== undefined && item.badge !== null ? (
              <span
                className={cn(
                  'rounded-full px-1.5 text-[10px] font-semibold leading-4',
                  active
                    ? 'bg-primary-foreground/20 text-primary-foreground'
                    : 'bg-border/70 text-muted-foreground',
                )}
              >
                {item.badge}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

export interface SelectFieldOption {
  value: string;
  label: string;
}

export interface SelectFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: readonly SelectFieldOption[];
  ariaLabel?: string;
  hideLabel?: boolean;
  className?: string;
  selectClassName?: string;
}

/** Compact labelled native select for dashboard filters. */
export function SelectField({
  label,
  value,
  onChange,
  options,
  ariaLabel,
  hideLabel = false,
  className,
  selectClassName,
}: SelectFieldProps) {
  return (
    <label className={cn('inline-flex flex-col gap-1', className)}>
      <span
        className={cn(
          'text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground',
          hideLabel && 'sr-only',
        )}
      >
        {label}
      </span>
      <select
        aria-label={ariaLabel ?? label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={cn(
          'h-8 rounded-button border border-border bg-background px-2.5 text-xs font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
          selectClassName,
        )}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
