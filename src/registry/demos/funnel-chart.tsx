import { FunnelChart } from "@/registry/ui/funnel-chart";

const data = [
  { label: "Visited site", value: 24800 },
  { label: "Viewed pricing", value: 11250 },
  { label: "Started trial", value: 4320 },
  { label: "Added a card", value: 1910 },
  { label: "Subscribed", value: 1260 },
];

export default function FunnelChartDemo() {
  return (
    <div className="w-full max-w-lg rounded-2xl border border-zinc-200 bg-white p-5 dark:border-white/10 dark:bg-zinc-900">
      <p className="mb-4 text-sm font-semibold text-zinc-900 dark:text-white">Signup funnel · last 30 days</p>
      <FunnelChart data={data} />
    </div>
  );
}
