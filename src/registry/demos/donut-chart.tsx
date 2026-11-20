import { DonutChart } from "@/registry/ui/donut-chart";

export default function DonutChartDemo() {
  return (
    <DonutChart
      size={168}
      thickness={18}
      centerLabel="Visitors"
      data={[
        { label: "Direct", value: 4820, color: "#f97316" },
        { label: "Search", value: 3240, color: "#f43f5e" },
        { label: "Social", value: 1910, color: "#a855f7" },
        { label: "Email", value: 860, color: "#0ea5e9" },
      ]}
    />
  );
}
