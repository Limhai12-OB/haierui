import Link from "next/link";
import { demos } from "@/registry/demos";
import { components, type ComponentMeta } from "@/registry/meta";
import { ArrowRightIcon } from "./icons";

export function ComponentGrid({ items = components }: { items?: ComponentMeta[] }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {items.map((c) => {
        const Demo = demos[c.slug];
        return (
          <article
            key={c.slug}
            className="group overflow-hidden rounded-2xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-zinc-900/40 transition hover:border-zinc-300 dark:hover:border-white/20"
          >
            <div
              className={`bg-dots flex h-72 items-center justify-center overflow-hidden border-b border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-950 ${
                // Backgrounds fill the whole preview edge to edge.
                c.category === "Backgrounds"
                  ? "[&>*]:h-full! [&>*]:rounded-none! [&>*]:border-0!"
                  : "p-4"
              }`}
            >
              {Demo && <Demo />}
            </div>
            <Link href={`/components/${c.slug}`} className="flex items-start justify-between gap-4 p-5">
              <div>
                <h3 className="flex items-center gap-2 font-medium text-zinc-900 dark:text-white">
                  {c.name}
                  {c.isNew && (
                    <span className="rounded-full bg-orange-400/15 px-1.5 py-px text-[10px] font-semibold text-orange-600 dark:text-orange-300">
                      New
                    </span>
                  )}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{c.description}</p>
              </div>
              <ArrowRightIcon className="mt-1 shrink-0 text-zinc-500 transition group-hover:translate-x-0.5 group-hover:text-zinc-900 dark:group-hover:text-white" />
            </Link>
          </article>
        );
      })}
    </div>
  );
}
