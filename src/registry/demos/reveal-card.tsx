import { RevealCard } from "@/registry/ui/reveal-card";

export default function RevealCardDemo() {
  return (
    <RevealCard
      cover="linear-gradient(160deg, #38bdf8 0%, #6366f1 55%, #1e1b4b 100%)"
      title="Glacier Lake"
      subtitle="Hover to reveal"
    >
      A three-day hike through alpine meadows to a turquoise lake fed by ancient ice. Best from July to
      September.
    </RevealCard>
  );
}
