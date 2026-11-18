import { DotGrid } from "@/registry/ui/dot-grid";

export default function DotGridDemo() {
  return (
    <DotGrid className="h-72 w-full rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-950">
      <div className="pointer-events-none flex h-full flex-col items-center justify-center text-center">
        <h3 className="text-2xl font-semibold text-zinc-900 dark:text-white">Move your cursor</h3>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">The dots light up and push away.</p>
      </div>
    </DotGrid>
  );
}
