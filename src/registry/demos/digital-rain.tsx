import { DigitalRain } from "@/registry/ui/digital-rain";

export default function DigitalRainDemo() {
  return (
    <DigitalRain className="h-72 w-full rounded-2xl border border-zinc-200 bg-white dark:border-white/10 dark:bg-zinc-950">
      <div className="pointer-events-none flex h-full items-center justify-center">
        <div className="rounded-2xl bg-white/80 px-6 py-4 text-center backdrop-blur-sm dark:bg-zinc-950/80">
          <h3 className="text-2xl font-semibold text-zinc-900 dark:text-white">Wake up</h3>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Follow the falling code.</p>
        </div>
      </div>
    </DigitalRain>
  );
}
