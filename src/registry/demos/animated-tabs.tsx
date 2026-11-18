import { AnimatedTabs } from "@/registry/ui/animated-tabs";

export default function AnimatedTabsDemo() {
  return (
    <AnimatedTabs
      tabs={[
        { id: "overview", label: "Overview" },
        { id: "analytics", label: "Analytics" },
        { id: "reports", label: "Reports" },
        { id: "settings", label: "Settings" },
      ]}
    />
  );
}
