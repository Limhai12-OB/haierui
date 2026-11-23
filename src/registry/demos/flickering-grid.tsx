import { FlickeringGrid } from "@/registry/ui/flickering-grid";

export default function FlickeringGridDemo() {
  return (
    <FlickeringGrid className="h-72 w-full rounded-2xl border border-zinc-200 bg-white text-orange-500 dark:border-white/10 dark:bg-zinc-950 dark:text-orange-400">
      <div className="pointer-events-none flex h-full flex-col items-center justify-center bg-[radial-gradient(circle,white_20%,transparent_70%)] text-center dark:bg-[radial-gradient(circle,#09090b_20%,transparent_70%)]">
        <h3 className="text-2xl font-semibold text-zinc-900 dark:text-white">Always on</h3>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Thousands of tiny lights, never in sync.</p>
      </div>
    </FlickeringGrid>
  );
}
