import Link from "next/link";
import { Suspense } from "react";
import { FeaturedComponents, FeaturedComponentsSkeleton } from "@/components/site/featured-components";
import { ArrowRightIcon } from "@/components/site/icons";
import { components } from "@/registry/meta";
import { BlurText } from "@/registry/ui/blur-text";
import { DotGrid } from "@/registry/ui/dot-grid";
import { Marquee } from "@/registry/ui/marquee";

const stack = ["React", "Next.js", "Tailwind CSS", "Motion", "TypeScript", "Copy & paste", "No lock-in"];

export default function Home() {
  return (
    <main>
      <DotGrid
        className="border-b border-zinc-200/70 text-zinc-900/10 dark:border-white/5 dark:text-white/[0.07]"
        radius={160}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 -top-40 mx-auto h-[480px] max-w-3xl rounded-full bg-gradient-to-r from-orange-500/25 via-rose-500/20 to-fuchsia-500/20 blur-3xl"
        />
        <div className="relative mx-auto max-w-4xl px-4 pb-16 pt-24 text-center sm:px-6 sm:pt-32">
          <p className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-zinc-200 dark:border-white/10 bg-zinc-900/[0.04] dark:bg-white/5 px-3 py-1 text-xs text-zinc-700 dark:text-zinc-300">
            <span className="size-1.5 rounded-full bg-orange-400" />
            {components.length} animated components · free forever
          </p>
          <BlurText
            as="h1"
            text="Animated components you can copy and paste."
            className="text-balance text-4xl font-semibold tracking-tight text-zinc-900 dark:text-white sm:text-6xl"
          />
          <p className="mx-auto mt-6 max-w-xl text-pretty text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
            Polished, motion-rich UI for React and Next.js. No package to install — grab the code,
            drop it in your project, and make it yours.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/components"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition hover:bg-zinc-700 bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
            >
              Browse components <ArrowRightIcon />
            </Link>
            <Link
              href={`/components/${components[0].slug}`}
              className="rounded-full border border-zinc-300 dark:border-white/15 px-6 py-3 text-sm font-medium text-zinc-900 dark:text-white transition hover:bg-zinc-900/5 dark:hover:bg-white/5"
            >
              See an example
            </Link>
          </div>
        </div>
        <Marquee className="mx-auto max-w-3xl pb-20" duration={30}>
          {stack.map((item) => (
            <span key={item} className="whitespace-nowrap text-sm font-medium text-zinc-500">
              {item} <span className="ml-4 text-zinc-300 dark:text-zinc-700">✦</span>
            </span>
          ))}
        </Marquee>
      </DotGrid>

      <section className="mx-auto max-w-7xl px-4 pb-24 pt-16 sm:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-white">Featured components</h2>
            <p className="mt-1 text-zinc-600 dark:text-zinc-400">
              A random handful, new every visit. Try them right here, or click a card for the code.
            </p>
          </div>
          <Link href="/components" className="hidden items-center gap-2 rounded-full border border-zinc-300 px-5 py-2.5 text-sm font-medium text-zinc-900 transition hover:bg-zinc-900/5 dark:border-white/15 dark:text-white dark:hover:bg-white/5 sm:inline-flex">
            See all {components.length} <ArrowRightIcon />
          </Link>
        </div>
        <Suspense fallback={<FeaturedComponentsSkeleton />}>
          <FeaturedComponents />
        </Suspense>
        <div className="mt-12 flex justify-center">
          <Link
            href="/components"
            className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition hover:bg-zinc-700 bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
          >
            See all {components.length} components <ArrowRightIcon />
          </Link>
        </div>
      </section>
    </main>
  );
}
