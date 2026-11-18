import { AnimatedTooltip } from "@/registry/ui/animated-tooltip";

const team = [
  { id: 1, name: "Alex Kim", role: "Designer", color: "#f97316" },
  { id: 2, name: "Sam Rivera", role: "Engineer", color: "#e11d48" },
  { id: 3, name: "Jordan Lee", role: "Product", color: "#a855f7" },
  { id: 4, name: "Taylor Chen", role: "Marketing", color: "#0ea5e9" },
  { id: 5, name: "Morgan Diaz", role: "Founder", color: "#10b981" },
];

export default function AnimatedTooltipDemo() {
  return <AnimatedTooltip people={team} className="pt-16" />;
}
