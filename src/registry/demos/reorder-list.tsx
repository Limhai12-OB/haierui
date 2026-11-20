import { ReorderList } from "@/registry/ui/reorder-list";

export default function ReorderListDemo() {
  return (
    <div className="w-full max-w-xs">
      <ReorderList
        items={[
          { id: "design", label: "Design review", description: "Mon · 10:00" },
          { id: "launch", label: "Launch checklist", description: "Tue · 14:30" },
          { id: "retro", label: "Sprint retro", description: "Thu · 16:00" },
          { id: "hiring", label: "Hiring sync", description: "Fri · 11:00" },
        ]}
      />
    </div>
  );
}
