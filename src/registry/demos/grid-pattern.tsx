import { GridPattern } from "@/registry/ui/grid-pattern";

export default function GridPatternDemo() {
  return (
    <GridPattern className="flex h-72 w-full items-center justify-center rounded-2xl border border-zinc-200 bg-white dark:border-white/10 dark:bg-zinc-950">
      <div className="text-center">
        <h3 className="text-2xl font-semibold text-zinc-900 dark:text-white">Built on a grid</h3>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Squares softly light up at random.</p>
      </div>
    </GridPattern>
  );
}
