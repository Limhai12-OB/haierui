import { SpotlightCard } from "@/registry/ui/spotlight-card";

export default function SpotlightCardDemo() {
  return (
    <SpotlightCard className="w-full max-w-sm">
      <p className="text-sm font-medium text-orange-600 dark:text-orange-300">Lightning fast</p>
      <h3 className="mt-2 text-xl font-semibold text-zinc-900 dark:text-white">Move your cursor here</h3>
      <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
        A soft spotlight follows the pointer, making cards feel alive without
        getting in the way of the content.
      </p>
    </SpotlightCard>
  );
}
