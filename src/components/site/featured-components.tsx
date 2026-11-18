import { connection } from "next/server";
import { components } from "@/registry/meta";
import { ComponentGrid } from "./component-grid";

export const FEATURED_COUNT = 9;

// A fresh random selection for every visitor.
export async function FeaturedComponents() {
  // Stops prerendering here so Math.random() runs per request,
  // not once at build time (which would freeze the "random" pick).
  await connection();

  return <ComponentGrid items={pickRandom(components, FEATURED_COUNT)} />;
}

// Fisher–Yates shuffle, then take the first `count`.
function pickRandom<T>(items: T[], count: number) {
  const shuffled = [...items];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled.slice(0, count);
}

export function FeaturedComponentsSkeleton() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3" aria-hidden>
      {Array.from({ length: FEATURED_COUNT }, (_, i) => (
        <div
          key={i}
          className="overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50 dark:border-white/10 dark:bg-zinc-900/40"
        >
          <div className="h-72 animate-pulse border-b border-zinc-200 bg-white dark:border-white/10 dark:bg-zinc-950" />
          <div className="space-y-2 p-5">
            <div className="h-4 w-1/3 animate-pulse rounded bg-zinc-200 dark:bg-white/10" />
            <div className="h-3 w-4/5 animate-pulse rounded bg-zinc-200 dark:bg-white/10" />
          </div>
        </div>
      ))}
    </div>
  );
}
