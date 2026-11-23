import { RadarChart } from "@/registry/ui/radar-chart";

export default function RadarChartDemo() {
  return (
    <RadarChart
      axes={["Speed", "Battery", "Camera", "Display", "Price", "Storage"]}
      max={10}
      series={[
        { name: "Phone A", values: [8, 6, 9, 7, 4, 8], color: "#f97316" },
        { name: "Phone B", values: [6, 9, 6, 8, 8, 5], color: "#0ea5e9" },
      ]}
    />
  );
}
