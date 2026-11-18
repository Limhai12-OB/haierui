import { BorderBeamCard } from "@/registry/ui/border-beam-card";

export default function BorderBeamCardDemo() {
  return (
    <BorderBeamCard className="w-full max-w-sm">
      <p className="text-sm font-medium text-orange-600 dark:text-orange-300">Pro plan</p>
      <p className="mt-2 text-3xl font-semibold text-zinc-900 dark:text-white">
        $19<span className="text-base font-normal text-zinc-500">/month</span>
      </p>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">A beam of light circles the border to draw the eye.</p>
    </BorderBeamCard>
  );
}
