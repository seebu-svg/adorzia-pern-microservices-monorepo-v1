import { useContext, type ReactNode } from 'react';

import { cn } from '../utils/cn.js';
import { AppShellContext } from './context.js';
import { PageHeader } from './PageHeader.js';
import { buildBreadcrumbs } from './router.js';
import type { BreadcrumbItem, ContentLayout } from './types.js';

const LAYOUT_WIDTH_CLASS: Record<ContentLayout, string> = {
  centered: 'mx-auto w-full max-w-6xl',
  wide: 'mx-auto w-full max-w-[1400px]',
  full: 'w-full',
};

export interface PageShellProps {
  title: ReactNode;
  description?: ReactNode;
  breadcrumbs?: readonly BreadcrumbItem[];
  actions?: ReactNode;
  meta?: ReactNode;
  /** Content width override for page-specific layouts. */
  layout?: ContentLayout;
  className?: string;
  headerClassName?: string;
  contentClassName?: string;
  /** Hide the contextual header when a page renders its own. */
  hideHeader?: boolean;
  children: ReactNode;
}

/**
 * Page-level layout wrapper rendered inside the AppShell's scrolling main
 * region. Supplies the contextual page header, auto-derived breadcrumbs from
 * the navigation hierarchy, and a per-page width override.
 */
export function PageShell({
  title,
  description,
  breadcrumbs,
  actions,
  meta,
  layout = 'centered',
  className,
  headerClassName,
  contentClassName,
  hideHeader = false,
  children,
}: PageShellProps) {
  const shell = useContext(AppShellContext);
  const resolvedBreadcrumbs =
    breadcrumbs ??
    (shell
      ? buildBreadcrumbs(
          shell.navigation.sections,
          shell.path,
          typeof title === 'string' ? title : undefined,
        )
      : undefined);

  return (
    <div
      className={cn(
        LAYOUT_WIDTH_CLASS[layout],
        'px-4 py-6 sm:px-6 sm:py-8',
        className,
      )}
    >
      {hideHeader ? null : (
        <PageHeader
          title={title}
          description={description}
          breadcrumbs={resolvedBreadcrumbs}
          actions={actions}
          meta={meta}
          className={cn('mb-6', headerClassName)}
        />
      )}
      <div className={contentClassName}>{children}</div>
    </div>
  );
}
