import { Particles } from "@/registry/ui/particles";

export default function ParticlesDemo() {
  return (
    <Particles className="h-72 w-full rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-950">
      <div className="pointer-events-none flex h-full flex-col items-center justify-center text-center">
        <h3 className="text-2xl font-semibold text-zinc-900 dark:text-white">Everything is connected</h3>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Move your cursor through the network.</p>
      </div>
    </Particles>
  );
}
