import type { ReactNode } from 'react';
import {
  Badge,
  PageShell,
  buttonVariants,
  cn,
  type ContentLayout,
} from '@adorzia/ui';

import type { AdminDrawerRecord } from '../data/mock';
import { useAdminInspectorDrawer } from '../hooks/useAdminInspectorDrawer';

export interface AdminTableColumn<T> {
  key: string;
  header: string;
  render: (row: T) => ReactNode;
  className?: string;
}

export interface AdminTablePageProps<T extends { id: string }> {
  title: string;
  description: string;
  layout?: ContentLayout;
  columns: readonly AdminTableColumn<T>[];
  rows: readonly T[];
  drawerFor: (row: T) => AdminDrawerRecord;
  inspectLabel: (row: T) => string;
  actionLabel?: string;
  toolbar?: ReactNode;
}

/**
 * Generic Admin data table scaffold: dense, scannable rows with an "Inspect"
 * action that opens the contextual inspection drawer for the selected record.
 */
export function AdminTablePage<T extends { id: string }>({
  title,
  description,
  layout = 'wide',
  columns,
  rows,
  drawerFor,
  inspectLabel,
  actionLabel,
  toolbar,
}: AdminTablePageProps<T>) {
  const openInspector = useAdminInspectorDrawer();

  return (
    <PageShell
      title={title}
      description={description}
      layout={layout}
      meta={<Badge variant="muted">{rows.length} records</Badge>}
      actions={
        actionLabel ? (
          <button
            type="button"
            className={buttonVariants({ variant: 'primary', size: 'sm' })}
          >
            {actionLabel}
          </button>
        ) : undefined
      }
    >
      {toolbar ? <div className="mb-4">{toolbar}</div> : null}
      <div className="overflow-hidden rounded-card border border-border bg-card shadow-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] border-collapse text-left text-[13px]">
            <thead className="border-b border-border bg-background/60">
              <tr>
                {columns.map((column) => (
                  <th
                    key={column.key}
                    scope="col"
                    className={cn(
                      'px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground',
                      column.className,
                    )}
                  >
                    {column.header}
                  </th>
                ))}
                <th
                  scope="col"
                  className="px-4 py-2.5 text-right text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground"
                >
                  Review
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr
                  key={row.id}
                  className="border-b border-border/70 transition-colors last:border-b-0 hover:bg-background/50"
                >
                  {columns.map((column) => (
                    <td
                      key={column.key}
                      className={cn(
                        'px-4 py-2.5 align-middle text-foreground',
                        column.className,
                      )}
                    >
                      {column.render(row)}
                    </td>
                  ))}
                  <td className="px-4 py-2.5 text-right">
                    <button
                      type="button"
                      onClick={() => openInspector(drawerFor(row))}
                      aria-label={inspectLabel(row)}
                      className={buttonVariants({
                        variant: 'secondary',
                        size: 'sm',
                      })}
                    >
                      Inspect
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {rows.length === 0 ? (
        <p className="mt-4 text-sm text-muted-foreground">
          No records match this view.
        </p>
      ) : null}
    </PageShell>
  );
}
