import { BarChart } from "@/registry/ui/bar-chart";

const data = [
  { label: "Mon", value: 1240 },
  { label: "Tue", value: 1980 },
  { label: "Wed", value: 1610 },
  { label: "Thu", value: 2450 },
  { label: "Fri", value: 2130 },
  { label: "Sat", value: 980 },
  { label: "Sun", value: 760 },
];

export default function BarChartDemo() {
  return (
    <div className="w-full max-w-md">
      <p className="mb-6 text-sm font-medium text-zinc-900 dark:text-white">Weekly visitors</p>
      <BarChart data={data} height={180} />
    </div>
  );
}
