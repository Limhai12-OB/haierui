import { GradientBorderButton } from "@/registry/ui/gradient-border-button";

export default function GradientBorderButtonDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <GradientBorderButton>Get started</GradientBorderButton>
      <GradientBorderButton colors={["#22d3ee", "#a78bfa", "#22d3ee"]} duration={5} borderWidth={1.5}>
        Join the beta
      </GradientBorderButton>
    </div>
  );
}
