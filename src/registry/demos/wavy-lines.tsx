import { WavyLines } from "@/registry/ui/wavy-lines";

export default function WavyLinesDemo() {
  return (
    <WavyLines className="h-72 w-full rounded-2xl border border-zinc-200 bg-white dark:border-white/10 dark:bg-zinc-950">
      <div className="pointer-events-none flex h-full flex-col items-center justify-center text-center">
        <h3 className="text-2xl font-semibold text-zinc-900 dark:text-white">Go with the flow</h3>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Silky ribbons of color.</p>
      </div>
    </WavyLines>
  );
}
