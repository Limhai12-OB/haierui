import { FloatingBubbles } from "@/registry/ui/floating-bubbles";

export default function FloatingBubblesDemo() {
  return (
    <FloatingBubbles className="h-72 w-full rounded-2xl border border-zinc-200 bg-orange-50/50 dark:border-white/10 dark:bg-zinc-950">
      <div className="flex h-full flex-col items-center justify-center text-center">
        <h3 className="text-2xl font-semibold text-zinc-900 dark:text-white">Take a breath</h3>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Calm, slow motion for quiet pages.</p>
      </div>
    </FloatingBubbles>
  );
}
