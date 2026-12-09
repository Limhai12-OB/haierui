import { RetroGrid } from "@/registry/ui/retro-grid";

export default function RetroGridDemo() {
  return (
    <RetroGrid className="h-72 w-full rounded-2xl border border-zinc-200 bg-white text-pink-500 dark:border-white/10 dark:bg-zinc-950 dark:text-fuchsia-400">
      <div className="flex h-full flex-col items-center justify-start pt-14 text-center">
        <h3 className="bg-gradient-to-b from-orange-400 to-pink-600 bg-clip-text text-4xl font-bold tracking-tight text-transparent">
          Back to the future
        </h3>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">Ride the grid into the horizon.</p>
      </div>
    </RetroGrid>
  );
}
