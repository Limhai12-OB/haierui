import { TiltCard } from "@/registry/ui/tilt-card";

export default function TiltCardDemo() {
  return (
    <TiltCard className="w-full max-w-xs">
      <div className="mb-4 h-28 rounded-xl bg-gradient-to-br from-orange-400 via-rose-500 to-fuchsia-600" />
      <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">Aurora Pass</h3>
      <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Tilt me around. The glare follows your cursor.</p>
    </TiltCard>
  );
}
