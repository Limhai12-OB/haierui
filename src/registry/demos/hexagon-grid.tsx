import { HexagonGrid } from "@/registry/ui/hexagon-grid";

export default function HexagonGridDemo() {
  return (
    <HexagonGrid className="h-72 w-full rounded-2xl border border-zinc-200 bg-white text-orange-500 dark:border-white/10 dark:bg-zinc-950 dark:text-orange-400">
      <div className="pointer-events-none flex h-full flex-col items-center justify-center text-center">
        <h3 className="text-2xl font-semibold text-zinc-900 dark:text-white">Move your cursor</h3>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">The honeycomb lights up wherever you go.</p>
      </div>
    </HexagonGrid>
  );
}
