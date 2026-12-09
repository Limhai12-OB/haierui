"use client";

import { SortableTable, type Column } from "@/registry/ui/sortable-table";

type Person = { name: string; role: string; commits: number; status: "Active" | "Away" };

const people: Person[] = [
  { name: "Maya Chen", role: "Design", commits: 312, status: "Active" },
  { name: "Sokha Lim", role: "Frontend", commits: 1084, status: "Active" },
  { name: "Jonas Weber", role: "Backend", commits: 765, status: "Away" },
  { name: "Ana Souza", role: "Product", commits: 94, status: "Active" },
  { name: "Ravi Patel", role: "Infra", commits: 521, status: "Away" },
];

const columns: Column<Person>[] = [
  { key: "name", header: "Name", render: (p) => <span className="font-medium text-zinc-900 dark:text-white">{p.name}</span> },
  { key: "role", header: "Team" },
  {
    key: "status",
    header: "Status",
    render: (p) => (
      <span className="inline-flex items-center gap-1.5 text-xs">
        <span className={`size-1.5 rounded-full ${p.status === "Active" ? "bg-emerald-500" : "bg-amber-500"}`} />
        {p.status}
      </span>
    ),
  },
  { key: "commits", header: "Commits", align: "right" },
];

export default function SortableTableDemo() {
  return <SortableTable columns={columns} rows={people} rowKey="name" defaultSort={{ key: "commits", direction: "desc" }} className="w-full max-w-xl" />;
}
