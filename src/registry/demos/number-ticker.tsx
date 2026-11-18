import { NumberTicker } from "@/registry/ui/number-ticker";

export default function NumberTickerDemo() {
  return (
    <div className="flex flex-wrap items-end justify-center gap-10 text-center">
      <div>
        <NumberTicker value={12840} className="text-4xl font-semibold text-zinc-900 dark:text-white" />
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Downloads</p>
      </div>
      <div>
        <NumberTicker value={99.9} decimals={1} className="text-4xl font-semibold text-zinc-900 dark:text-white" />
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Uptime %</p>
      </div>
    </div>
  );
}
