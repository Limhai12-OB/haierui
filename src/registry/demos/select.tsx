"use client";

import { Select } from "@/registry/ui/select";

const dot = (color: string) => <span className="size-2.5 shrink-0 rounded-full" style={{ backgroundColor: color }} />;

const options = [
  { value: "todo", label: "To do", icon: dot("#a1a1aa") },
  { value: "progress", label: "In progress", icon: dot("#f59e0b") },
  { value: "review", label: "In review", icon: dot("#8b5cf6") },
  { value: "done", label: "Done", icon: dot("#22c55e") },
  { value: "cancelled", label: "Cancelled", icon: dot("#ef4444") },
];

export default function SelectDemo() {
  return (
    <div className="h-80 pt-4">
      <Select label="Status" options={options} defaultValue="progress" />
    </div>
  );
}
