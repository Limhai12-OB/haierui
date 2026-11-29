import { GradientText } from "@/registry/ui/gradient-text";

export default function GradientTextDemo() {
  return (
    <div className="text-center">
      <h2 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl dark:text-white">
        Build something <GradientText>beautiful</GradientText>
      </h2>
      <GradientText as="p" colors={["#22d3ee", "#a78bfa", "#22d3ee"]} duration={6} className="mt-3 text-sm font-medium">
        Copy, paste, ship.
      </GradientText>
    </div>
  );
}
