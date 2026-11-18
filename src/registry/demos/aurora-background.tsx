import { AuroraBackground } from "@/registry/ui/aurora-background";

export default function AuroraBackgroundDemo() {
  return (
    <AuroraBackground className="flex h-72 w-full items-center justify-center rounded-2xl">
      <div className="text-center">
        <h3 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-white">Northern lights</h3>
        <p className="mt-2 text-sm text-zinc-700 dark:text-zinc-300">A living gradient for your hero section.</p>
      </div>
    </AuroraBackground>
  );
}
