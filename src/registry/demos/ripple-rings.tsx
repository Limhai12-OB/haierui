import { RippleRings } from "@/registry/ui/ripple-rings";

export default function RippleRingsDemo() {
  return (
    <RippleRings className="h-72 w-full rounded-2xl border border-zinc-200 bg-white dark:border-white/10 dark:bg-zinc-950">
      <div className="text-center">
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-zinc-900 text-2xl text-white shadow-lg dark:bg-white dark:text-zinc-900">
          📡
        </span>
        <p className="mt-3 text-sm font-medium text-zinc-700 dark:text-zinc-300">Searching for devices…</p>
      </div>
    </RippleRings>
  );
}
