"use client";

import React from "react";

type Align = "left" | "center" | "right";

export type CommonTableColumn<T> = {
  key: string;
  title: React.ReactNode;
  width?: number | string;
  minWidth?: number | string;
  align?: Align;
  sortable?: boolean;
  headerClassName?: string;
  cellClassName?: string;
  render: (row: T, rowIndex: number) => React.ReactNode;
};

export type CommonTableToolbarAction = {
  key: string;
  label: string;
  onClick?: () => void;
  disabled?: boolean;
  variant?: "primary" | "default" | "ghost";
};

type CommonTableProps<T> = {
  title?: string;
  count?: number;
  columns: CommonTableColumn<T>[];
  data: T[];
  rowKey: (row: T, index: number) => string;

  searchValue?: string;
  onSearchChange?: (value: string) => void;
  searchPlaceholder?: string;

  sortKey?: string;
  sortOrder?: "asc" | "desc";
  onSort?: (key: string) => void;

  toolbarActions?: CommonTableToolbarAction[];

  selectedRowKeys?: string[];
  onToggleRow?: (rowKey: string, checked: boolean) => void;
  onToggleAllRows?: (checked: boolean) => void;

  maxHeight?: number | string;
  minTableWidth?: number | string;

  emptyMessage?: string;
  className?: string;
  tableClassName?: string;
  rowClassName?: (row: T, index: number) => string;

  loading?: boolean;
  page?: number;
  pageSize?: number;
  totalCount?: number;
  onPageChange?: (page: number) => void;

  expandable?: {
    expandedRowRender: (record: T, index: number) => React.ReactNode;
    rowExpandable?: (record: T) => boolean;
  };
};

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export default function CommonTable<T>({
  title,
  count,
  columns,
  data,
  rowKey,
  searchValue = "",
  onSearchChange,
  searchPlaceholder = "Search",
  sortKey,
  sortOrder,
  onSort,
  toolbarActions = [],
  selectedRowKeys = [],
  onToggleRow,
  onToggleAllRows,
  maxHeight = 520,
  minTableWidth = 1200,
  emptyMessage = "No records found.",
  className,
  tableClassName,
  rowClassName,
  loading = false,
  page = 1,
  pageSize = 10,
  totalCount = 0,
  onPageChange,
  expandable,
}: CommonTableProps<T>) {
  const hasSelection = !!onToggleRow;
  const allSelected =
    data.length > 0 &&
    data.every((row, index) => selectedRowKeys.includes(rowKey(row, index)));

  const [expandedKeys, setExpandedKeys] = React.useState<string[]>([]);
  const toggleRowExpanded = (key: string) => {
    setExpandedKeys((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key],
    );
  };

  return (
    <div
      className={cn(
        "flex flex-col overflow-hidden rounded-[6px] border border-[#cfd6dd] bg-white",
        className,
      )}
    >
      <div className="flex min-h-[44px] items-center justify-between gap-4 border-b border-[#cfd6dd] bg-[#f7f8fa] px-4">
        <div className="flex items-center gap-2">
          {title ? (
            <h2 className="text-[16px] font-[700] text-[#1f2d3d]">
              {title}
              {typeof count === "number" ? ` (${count})` : ""}
            </h2>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2 py-1">
          {typeof onSearchChange === "function" && (
            <div className="relative min-w-[220px] max-w-[280px] flex-1">
              <input
                value={searchValue}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={searchPlaceholder}
                className="h-[34px] w-full rounded-[18px] border-0 border-b border-b-[#8998a8] bg-[#eef2f5] px-4 pr-10 text-[15px] italic text-[#475569] outline-none placeholder:text-[#64748b]"
              />
              <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#111827]">
                <SearchIcon />
              </div>
            </div>
          )}

          {toolbarActions.map((action) => (
            <button
              key={action.key}
              type="button"
              onClick={action.onClick}
              disabled={action.disabled}
              className={cn(
                "inline-flex h-[30px] items-center justify-center rounded-[8px] px-3 text-[14px] font-[700] transition",
                action.variant === "primary" &&
                  "bg-[#0a6ed1] text-white hover:brightness-105 disabled:opacity-50",
                action.variant === "ghost" &&
                  "bg-transparent text-[#0a6ed1] hover:bg-[#edf5ff] disabled:opacity-50",
                (!action.variant || action.variant === "default") &&
                  "bg-transparent text-[#0a6ed1] hover:bg-[#edf5ff] disabled:opacity-50",
              )}
            >
              {action.label}
            </button>
          ))}
        </div>
      </div>

      <div
        className="w-full overflow-auto bg-white"
        style={{ maxHeight, overscrollBehavior: "contain" }}
      >
        <table
          className={cn(
            "w-full border-separate border-spacing-0",
            tableClassName,
          )}
          style={{ minWidth: minTableWidth }}
        >
          <thead className="sticky top-0 z-10 bg-[#eef2f5]">
            <tr>
              {expandable && (
                <th className="sticky top-0 border-b border-[#cfd6dd] bg-[#eef2f5] px-3 w-[40px] text-center" />
              )}
              {hasSelection && (
                <th className="sticky top-0 border-b border-r border-[#cfd6dd] bg-[#eef2f5] px-3 py-2 text-left w-[40px]">
                  <input
                    type="checkbox"
                    checked={allSelected}
                    onChange={(e) => onToggleAllRows?.(e.target.checked)}
                    className="h-[18px] w-[18px] rounded-[4px] border border-[#7b8a99] accent-[#0a6ed1]"
                  />
                </th>
              )}

              {columns.map((column) => (
                <th
                  key={column.key}
                  onClick={() => column.sortable && onSort?.(column.key)}
                  className={cn(
                    "group sticky top-0 border-b border-r border-[#cfd6dd] bg-[#eef2f5] px-3 py-2 text-[14px] font-[700] text-[#1f2d3d]",
                    column.sortable &&
                      "cursor-pointer select-none hover:bg-[#e4e9ef]",
                    !column.align || column.align === "left" ? "text-left" : "",
                    column.align === "center" ? "text-center" : "",
                    column.align === "right" ? "text-right" : "",
                    column.headerClassName,
                  )}
                  style={{
                    width: column.width,
                    minWidth: column.minWidth,
                  }}
                >
                  <div
                    className={cn(
                      "flex items-center gap-1.5",
                      column.align === "center" && "justify-center",
                      column.align === "right" && "justify-end",
                    )}
                  >
                    {column.title}
                    {column.sortable && (
                      <div className="flex flex-col text-[#8998a8]">
                        <SortIcon
                          active={sortKey === column.key}
                          order={sortKey === column.key ? sortOrder : undefined}
                        />
                      </div>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {loading ? (
              Array.from({ length: pageSize }).map((_, i) => (
                <SkeletonRow
                  key={`skeleton-${i}`}
                  columns={columns}
                  hasSelection={hasSelection}
                  hasExpandable={!!expandable}
                />
              ))
            ) : data.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length + (hasSelection ? 1 : 0)}
                  className="px-4 py-10 text-center text-[14px] text-[#64748b]"
                >
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              data.map((row, rowIndex) => {
                const key = rowKey(row, rowIndex);
                const checked = selectedRowKeys.includes(key);

                return (
                  <React.Fragment key={key}>
                    <tr
                      className={cn(
                        "bg-white hover:bg-[#f8fbff] transition-colors",
                        rowClassName?.(row, rowIndex),
                      )}
                    >
                      {expandable && (
                        <td className="border-b border-[#d8dee5] px-2 py-2 align-middle text-center">
                          {(!expandable.rowExpandable ||
                            expandable.rowExpandable(row)) && (
                            <button
                              type="button"
                              onClick={() => toggleRowExpanded(key)}
                              className="inline-flex items-center justify-center h-[24px] w-[24px] rounded hover:bg-slate-100 text-slate-500"
                            >
                              <ChevronRightIcon
                                className={cn(
                                  "h-4 w-4 transition-transform",
                                  expandedKeys.includes(key) && "rotate-90",
                                )}
                              />
                            </button>
                          )}
                        </td>
                      )}

                      {hasSelection && (
                        <td className="border-b border-r border-[#d8dee5] px-3 py-2 align-middle">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={(e) =>
                              onToggleRow?.(key, e.target.checked)
                            }
                            className="h-[18px] w-[18px] rounded-[4px] border border-[#7b8a99] accent-[#0a6ed1]"
                          />
                        </td>
                      )}

                      {columns.map((column) => (
                        <td
                          key={column.key}
                          className={cn(
                            "border-b border-[#d8dee5] px-3 py-2 text-[14px] text-[#1f2937] align-middle",
                            !column.align || column.align === "left"
                              ? "text-left"
                              : "",
                            column.align === "center" ? "text-center" : "",
                            column.align === "right" ? "text-right" : "",
                            column.cellClassName,
                          )}
                          style={{
                            width: column.width,
                            minWidth: column.minWidth,
                          }}
                        >
                          <div
                            className={cn(
                              "flex",
                              column.align === "center" && "justify-center",
                              column.align === "right" && "justify-end",
                            )}
                          >
                            {column.render(row, rowIndex)}
                          </div>
                        </td>
                      ))}
                    </tr>

                    {expandable && expandedKeys.includes(key) && (
                      <tr className="bg-[#fbfcff]">
                        <td
                          colSpan={columns.length + (hasSelection ? 1 : 0) + 1}
                          className="border-b border-[#d8dee5] p-0"
                        >
                          <div className="overflow-hidden border-2 border-[#0a6ed1] bg-[#fdfdff] p-4 m-2 shadow-inner rounded-xl">
                            {expandable.expandedRowRender(row, rowIndex)}
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {onPageChange && totalCount > 0 && (
        <div className="flex items-center justify-between border-t border-[#cfd6dd] bg-[#f9fafb] px-4 py-3">
          <div className="text-[14px] text-[#64748b]">
            Showing{" "}
            <span className="font-semibold text-[#1f2937]">
              {Math.min((page - 1) * pageSize + 1, totalCount)}
            </span>{" "}
            to{" "}
            <span className="font-semibold text-[#1f2937]">
              {Math.min(page * pageSize, totalCount)}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-[#1f2937]">{totalCount}</span>{" "}
            results
          </div>
          <div className="flex items-center gap-2">
            <button
              disabled={page === 1}
              onClick={() => onPageChange(page - 1)}
              className="inline-flex h-[32px] w-[32px] items-center justify-center rounded-[6px] border border-[#cfd6dd] bg-white text-slate-600 transition hover:bg-[#f1f5f9] disabled:opacity-40"
            >
              <ChevronLeftIcon />
            </button>
            <div className="flex items-center gap-1">
              <span className="px-2 text-[14px] font-medium text-[#1f2937]">
                Page {page}
              </span>
            </div>
            <button
              disabled={page * pageSize >= totalCount}
              onClick={() => onPageChange(page + 1)}
              className="inline-flex h-[32px] w-[32px] items-center justify-center rounded-[6px] border border-[#cfd6dd] bg-white text-slate-600 transition hover:bg-[#f1f5f9] disabled:opacity-40"
            >
              <ChevronRightIcon />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function SkeletonRow({
  columns,
  hasSelection,
  hasExpandable,
}: {
  columns: CommonTableColumn<any>[];
  hasSelection: boolean;
  hasExpandable?: boolean;
}) {
  return (
    <tr className="animate-pulse">
      {hasExpandable && (
        <td className="border-b border-r border-[#d8dee5] px-3 py-4 w-[40px]">
          <div className="h-4 w-4 rounded bg-slate-200" />
        </td>
      )}
      {hasSelection && (
        <td className="border-b border-r border-[#d8dee5] px-3 py-2">
          <div className="h-4 w-4 rounded bg-slate-200" />
        </td>
      )}
      {columns.map((column) => (
        <td
          key={column.key}
          className="border-b border-r border-[#d8dee5] px-3 py-4"
          style={{ width: column.width }}
        >
          <div className="h-4 w-full rounded bg-slate-200" />
        </td>
      ))}
    </tr>
  );
}

function ChevronLeftIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
    >
      <path d="M15 18l-6-6 6-6" />
    </svg>
  );
}

function ChevronRightIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("h-4 w-4", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
    >
      <path d="M9 18l6-6-6-6" />
    </svg>
  );
}
function SearchIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-3.5-3.5" />
    </svg>
  );
}

function SortIcon({
  active,
  order,
}: {
  active?: boolean;
  order?: "asc" | "desc";
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
    >
      {order === "asc" ? (
        <path d="M12 19V5M5 12l7-7 7 7" />
      ) : order === "desc" ? (
        <path d="M12 5v14M5 12l7 7 7-7" />
      ) : (
        <>
          <path
            d="M7 10l5-5 5 5"
            className={active ? "opacity-100" : "opacity-40"}
          />
          <path
            d="M7 14l5 5 5-5"
            className={active ? "opacity-100" : "opacity-40"}
          />
        </>
      )}
    </svg>
  );
}
