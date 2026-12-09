"use client";

import { motion } from "motion/react";
import { useState, type ReactNode } from "react";

export type Column<Row> = {
  key: keyof Row & string;
  header: string;
  /** Custom cell content. Sorting still uses the raw value. */
  render?: (row: Row) => ReactNode;
  align?: "left" | "right";
  sortable?: boolean;
};

type SortableTableProps<Row> = {
  columns: Column<Row>[];
  rows: Row[];
  /** Field that uniquely identifies a row. */
  rowKey: keyof Row & string;
  defaultSort?: { key: keyof Row & string; direction: "asc" | "desc" };
  className?: string;
};

/** A data table whose rows glide to their new places when you sort by a column. */
export function SortableTable<Row extends Record<string, unknown>>({ columns, rows, rowKey, defaultSort, className = "" }: SortableTableProps<Row>) {
  const [sort, setSort] = useState(defaultSort);

  const sorted = sort
    ? [...rows].sort((a, b) => {
        const x = a[sort.key];
        const y = b[sort.key];
        const result = typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y), undefined, { numeric: true });
        return sort.direction === "asc" ? result : -result;
      })
    : rows;

  function toggle(key: keyof Row & string) {
    setSort((s) => (s?.key === key ? { key, direction: s.direction === "asc" ? "desc" : "asc" } : { key, direction: "asc" }));
  }

  return (
    <div className={`overflow-x-auto rounded-2xl border border-zinc-200 bg-white dark:border-white/10 dark:bg-zinc-900 ${className}`}>
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-zinc-200 dark:border-white/10">
            {columns.map((col) => {
              const active = sort?.key === col.key;
              const right = col.align === "right";
              return (
                <th
                  key={col.key}
                  scope="col"
                  aria-sort={active ? (sort.direction === "asc" ? "ascending" : "descending") : undefined}
                  className={`px-4 py-2.5 font-medium text-zinc-500 ${right ? "text-right" : "text-left"}`}
                >
                  {col.sortable === false ? (
                    col.header
                  ) : (
                    <button
                      type="button"
                      onClick={() => toggle(col.key)}
                      className={`inline-flex items-center gap-1 rounded outline-none transition-colors hover:text-zinc-900 focus-visible:ring-2 focus-visible:ring-orange-500 dark:hover:text-white ${
                        right ? "flex-row-reverse" : ""
                      } ${active ? "text-zinc-900 dark:text-white" : ""}`}
                    >
                      {col.header}
                      <motion.svg
                        viewBox="0 0 12 12"
                        aria-hidden
                        className={`size-3 fill-none stroke-current ${active ? "opacity-100" : "opacity-30"}`}
                        animate={{ rotate: active && sort.direction === "desc" ? 180 : 0 }}
                      >
                        <path d="M6 9.5V2.5M3 5.5l3-3 3 3" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
                      </motion.svg>
                    </button>
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {sorted.map((row) => (
            <motion.tr
              key={String(row[rowKey])}
              layout="position"
              transition={{ type: "spring", stiffness: 500, damping: 40 }}
              className="border-b border-zinc-100 last:border-0 dark:border-white/5"
            >
              {columns.map((col) => (
                <td key={col.key} className={`px-4 py-2.5 text-zinc-700 dark:text-zinc-300 ${col.align === "right" ? "text-right tabular-nums" : ""}`}>
                  {col.render ? col.render(row) : String(row[col.key])}
                </td>
              ))}
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
