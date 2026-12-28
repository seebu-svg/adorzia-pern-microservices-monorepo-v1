import type { ReactNode } from 'react';

import { cn } from '../utils/cn.js';
import { EmptyState } from './states.js';

export interface DataTableColumn<T> {
  key: string;
  header: ReactNode;
  render: (row: T) => ReactNode;
  align?: 'left' | 'center' | 'right';
  className?: string;
  headerClassName?: string;
}

export interface DataTableProps<T> {
  columns: readonly DataTableColumn<T>[];
  rows: readonly T[];
  getRowKey: (row: T, index: number) => string;
  ariaLabel?: string;
  caption?: string;
  emptyState?: ReactNode;
  className?: string;
  tableClassName?: string;
}

const ALIGN_CLASS: Record<'left' | 'center' | 'right', string> = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
};

/**
 * Reusable responsive data table with horizontal overflow, dense workspace
 * typography and a built-in empty state.
 */
export function DataTable<T>({
  columns,
  rows,
  getRowKey,
  ariaLabel,
  caption,
  emptyState,
  className,
  tableClassName,
}: DataTableProps<T>) {
  return (
    <div
      className={cn(
        'overflow-x-auto rounded-button border border-border',
        className,
      )}
    >
      <table
        aria-label={ariaLabel}
        className={cn(
          'w-full min-w-[560px] border-collapse text-left text-[13px]',
          tableClassName,
        )}
      >
        {caption ? <caption className="sr-only">{caption}</caption> : null}
        <thead className="bg-background/60">
          <tr className="border-b border-border">
            {columns.map((column) => (
              <th
                key={column.key}
                scope="col"
                className={cn(
                  'px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground',
                  ALIGN_CLASS[column.align ?? 'left'],
                  column.headerClassName,
                )}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="px-3 py-5">
                {emptyState ?? (
                  <EmptyState
                    compact
                    title="No records found"
                    description="Try adjusting the filters or check back soon."
                  />
                )}
              </td>
            </tr>
          ) : (
            rows.map((row, index) => (
              <tr
                key={getRowKey(row, index)}
                className="border-b border-border/70 transition-colors last:border-b-0 hover:bg-background/50"
              >
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className={cn(
                      'px-3 py-2.5 align-middle text-foreground',
                      ALIGN_CLASS[column.align ?? 'left'],
                      column.className,
                    )}
                  >
                    {column.render(row)}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
