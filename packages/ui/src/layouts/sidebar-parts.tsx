import { ChevronDown } from 'lucide-react';
import { useId, useState, type ReactNode } from 'react';

import { cn } from '../utils/cn.js';
import { Link, isPathActive } from './router.js';
import { Tooltip } from './Tooltip.js';
import type { NavIcon, NavItem, SidebarFooterConfig } from './types.js';

export type SidebarSectionLayout = 'list' | 'tiles' | 'tree';

export interface SidebarSectionProps {
  title: string;
  collapsed?: boolean;
  layout?: SidebarSectionLayout;
  children: ReactNode;
  className?: string;
}

/**
 * Labelled sidebar section with a subtle heading and restrained gold marker.
 * In collapsed mode the heading becomes screen-reader-only and sections are
 * separated by a faint horizontal divider.
 */
export function SidebarSection({
  title,
  collapsed = false,
  layout = 'list',
  children,
  className,
}: SidebarSectionProps) {
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className={cn(
        collapsed
          ? 'w-full border-t border-border/70 pt-3 first:border-t-0 first:pt-0'
          : 'space-y-1.5',
        className,
      )}
    >
      <h2
        id={headingId}
        className={cn(
          collapsed
            ? 'sr-only'
            : 'flex items-center gap-2 px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground',
        )}
      >
        {collapsed ? null : (
          <span
            aria-hidden="true"
            className="size-1 shrink-0 rounded-full bg-accent/90"
          />
        )}
        {title}
      </h2>
      <div
        className={cn(
          collapsed
            ? 'flex flex-col items-center gap-1.5'
            : layout === 'tiles'
              ? 'grid grid-cols-3 gap-1.5'
              : 'flex flex-col gap-1',
        )}
      >
        {children}
      </div>
    </section>
  );
}

export interface SidebarNavItemProps {
  to: string;
  label: string;
  icon?: NavIcon;
  active?: boolean;
  count?: string | number;
  collapsed?: boolean;
  onNavigate?: (to: string) => void;
  className?: string;
}

/**
 * Shared 40px sidebar navigation row with an 18px outline icon and 13px medium
 * label. Active rows use Deep Burgundy with a restrained Champagne Gold
 * indicator; collapsed rows become an icon-only square with a tooltip.
 */
export function SidebarNavItem({
  to,
  label,
  icon: Icon,
  active = false,
  count,
  collapsed = false,
  onNavigate,
  className,
}: SidebarNavItemProps) {
  const tooltipId = useId();

  const link = (
    <Link
      to={to}
      onClick={() => onNavigate?.(to)}
      aria-current={active ? 'page' : undefined}
      aria-label={collapsed ? label : undefined}
      aria-describedby={collapsed ? tooltipId : undefined}
      className={cn(
        'group relative flex h-10 items-center gap-3 rounded-button text-[13px] font-medium transition-[background-color,color,box-shadow] duration-150 ease-out motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        collapsed ? 'w-10 justify-center px-0' : 'w-full px-3',
        active
          ? 'bg-nav-active text-nav-active-foreground shadow-sm'
          : 'text-muted-foreground hover:bg-background hover:text-foreground',
        className,
      )}
    >
      {Icon ? (
        <Icon
          aria-hidden="true"
          strokeWidth={1.75}
          className="size-[18px] shrink-0"
        />
      ) : null}
      {collapsed ? (
        active ? (
          <span
            aria-hidden="true"
            className="absolute right-1.5 top-1.5 size-1 rounded-full bg-accent"
          />
        ) : null
      ) : (
        <>
          <span className="min-w-0 flex-1 truncate">{label}</span>
          {count !== undefined ? (
            <span
              className={cn(
                'rounded-full px-1.5 py-0.5 text-[10px] font-medium leading-none',
                active
                  ? 'bg-white/15 text-nav-active-foreground'
                  : 'bg-background text-muted-foreground',
              )}
            >
              {count}
            </span>
          ) : null}
          {active ? (
            <span
              aria-hidden="true"
              className="ml-auto size-1.5 shrink-0 rounded-full bg-accent"
            />
          ) : null}
        </>
      )}
    </Link>
  );

  if (!collapsed) return link;

  return (
    <Tooltip
      id={tooltipId}
      content={label}
      side="right"
      className="w-full justify-center"
    >
      {link}
    </Tooltip>
  );
}

export interface SidebarTileNavItemProps {
  to: string;
  label: string;
  icon?: NavIcon;
  active?: boolean;
  collapsed?: boolean;
  onNavigate?: (to: string) => void;
  className?: string;
}

/**
 * Compact icon tile for quick-link sections.
 * Expanded: stacked icon and label tile sized for a three-column row.
 * Collapsed: 40px icon-only square with an accessible tooltip.
 */
export function SidebarTileNavItem({
  to,
  label,
  icon: Icon,
  active = false,
  collapsed = false,
  onNavigate,
  className,
}: SidebarTileNavItemProps) {
  const tooltipId = useId();

  if (collapsed) {
    const square = (
      <Link
        to={to}
        onClick={() => onNavigate?.(to)}
        aria-current={active ? 'page' : undefined}
        aria-label={label}
        aria-describedby={tooltipId}
        className={cn(
          'relative inline-flex size-10 items-center justify-center rounded-button transition-[background-color,color,box-shadow] duration-150 ease-out motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
          active
            ? 'bg-nav-active text-nav-active-foreground shadow-sm'
            : 'text-muted-foreground hover:bg-background hover:text-foreground',
          className,
        )}
      >
        {Icon ? (
          <Icon
            aria-hidden="true"
            strokeWidth={1.75}
            className="size-[18px] shrink-0"
          />
        ) : null}
        {active ? (
          <span
            aria-hidden="true"
            className="absolute right-1.5 top-1.5 size-1 rounded-full bg-accent"
          />
        ) : null}
      </Link>
    );

    return (
      <Tooltip
        id={tooltipId}
        content={label}
        side="right"
        className="w-full justify-center"
      >
        {square}
      </Tooltip>
    );
  }

  return (
    <Link
      to={to}
      onClick={() => onNavigate?.(to)}
      aria-current={active ? 'page' : undefined}
      className={cn(
        'group relative flex flex-col items-center justify-center gap-1.5 rounded-card border px-1 py-2.5 text-center transition-[background-color,border-color,color,box-shadow,transform] duration-150 ease-out hover:-translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transform-none motion-reduce:transition-none',
        active
          ? 'border-transparent bg-nav-active text-nav-active-foreground shadow-sm'
          : 'border-border bg-background/60 text-muted-foreground hover:border-accent/60 hover:bg-background hover:text-foreground',
        className,
      )}
    >
      {Icon ? (
        <Icon
          aria-hidden="true"
          strokeWidth={1.75}
          className="size-[18px] shrink-0"
        />
      ) : null}
      <span className="max-w-full truncate text-[11px] font-medium leading-none tracking-tight">
        {label}
      </span>
      {active ? (
        <span
          aria-hidden="true"
          className="absolute right-1.5 top-1.5 size-1 rounded-full bg-accent"
        />
      ) : null}
    </Link>
  );
}

function hasActiveDescendant(
  items: readonly NavItem[] | undefined,
  path: string,
): boolean {
  if (!items) return false;
  return items.some(
    (child) =>
      isPathActive(path, child.to) || hasActiveDescendant(child.children, path),
  );
}

export interface SidebarTreeGroupProps {
  item: NavItem;
  activePath: string;
  collapsed?: boolean;
  onNavigate?: (to: string) => void;
  depth?: number;
}

/**
 * Hierarchical navigation group: an expandable parent that reveals nested
 * routes (used by grouped navigation such as the Admin control center).
 */
export function SidebarTreeGroup({
  item,
  activePath,
  collapsed = false,
  onNavigate,
  depth = 0,
}: SidebarTreeGroupProps) {
  const children = item.children ?? [];
  const childActive = hasActiveDescendant(children, activePath);
  const selfActive = isPathActive(activePath, item.to);
  const [expanded, setExpanded] = useState<boolean>(
    item.defaultExpanded ?? childActive,
  );
  const panelId = useId();

  if (collapsed || children.length === 0) {
    return (
      <SidebarNavItem
        to={item.to}
        label={item.label}
        icon={item.icon}
        count={item.badge}
        active={selfActive || childActive}
        collapsed={collapsed}
        onNavigate={onNavigate}
      />
    );
  }

  const isExpanded = expanded || childActive;

  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center gap-1">
        <SidebarNavItem
          to={item.to}
          label={item.label}
          icon={item.icon}
          count={item.badge}
          active={selfActive && !childActive}
          onNavigate={onNavigate}
          className="min-w-0 flex-1"
        />
        <button
          type="button"
          onClick={() => setExpanded((value) => !value)}
          aria-expanded={isExpanded}
          aria-controls={panelId}
          aria-label={`${isExpanded ? 'Collapse' : 'Expand'} ${item.label}`}
          className="inline-flex size-8 shrink-0 items-center justify-center rounded-button text-muted-foreground transition-colors hover:bg-background hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ChevronDown
            aria-hidden="true"
            strokeWidth={1.75}
            className={cn(
              'size-4 transition-transform duration-150 ease-out motion-reduce:transition-none',
              isExpanded && 'rotate-180',
            )}
          />
        </button>
      </div>
      {isExpanded ? (
        <div
          id={panelId}
          className={cn(
            'flex flex-col gap-1 border-l border-border/70 pl-2',
            depth > 0 && 'pl-3',
          )}
        >
          {children.map((child) => (
            <SidebarTreeGroup
              key={child.id}
              item={child}
              activePath={activePath}
              collapsed={false}
              onNavigate={onNavigate}
              depth={depth + 1}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}

export interface SidebarFooterProps {
  config: SidebarFooterConfig;
  collapsed?: boolean;
  activePath?: string;
  onNavigate?: (to: string) => void;
  className?: string;
}

/** Bottom-anchored configuration-driven sidebar footer navigation. */
export function SidebarFooter({
  config,
  collapsed = false,
  activePath = '',
  onNavigate,
  className,
}: SidebarFooterProps) {
  const headingId = useId();

  return (
    <footer
      className={cn(
        'mt-auto shrink-0 border-t border-border',
        collapsed ? 'px-4 pb-4 pt-3' : 'px-3 pb-4 pt-3',
        className,
      )}
    >
      {collapsed ? (
        <h2 id={headingId} className="sr-only">
          {config.title}
        </h2>
      ) : (
        <div className="px-3 pb-1.5">
          <h2
            id={headingId}
            className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground"
          >
            {config.title}
          </h2>
        </div>
      )}
      <nav
        aria-labelledby={headingId}
        className={cn('flex flex-col gap-1', collapsed && 'items-center')}
      >
        {config.items.map((link) => (
          <SidebarNavItem
            key={link.id}
            to={link.to}
            icon={link.icon}
            label={link.label}
            active={isPathActive(activePath, link.to)}
            collapsed={collapsed}
            onNavigate={onNavigate}
          />
        ))}
      </nav>
    </footer>
  );
}
