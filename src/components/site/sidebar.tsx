"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { categories, components } from "@/registry/meta";
import { SearchIcon } from "./icons";

export function Sidebar() {
  const pathname = usePathname();
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const matches = components.filter(
    (c) => !q || c.name.toLowerCase().includes(q) || c.category.toLowerCase().includes(q),
  );

  return (
    <nav aria-label="Components" className="space-y-6">
      <label className="flex items-center gap-2 rounded-lg border border-zinc-200 dark:border-white/10 bg-zinc-50/80 dark:bg-zinc-900/60 px-3 py-2 text-zinc-500 focus-within:border-orange-400/60">
        <SearchIcon />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search components…"
          className="w-full bg-transparent text-sm text-zinc-900 dark:text-white outline-none placeholder:text-zinc-500"
        />
      </label>

      <Link
        href="/components"
        className={`block text-sm ${pathname === "/components" ? "text-zinc-900 dark:text-white" : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"}`}
      >
        All components
      </Link>

      {categories.map((category) => {
        const items = matches.filter((c) => c.category === category);
        if (!items.length) return null;
        return (
          <div key={category}>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-500">
              {category}
            </p>
            <ul className="space-y-0.5 border-l border-zinc-200 dark:border-white/10">
              {items.map((c) => {
                const href = `/components/${c.slug}`;
                const active = pathname === href;
                return (
                  <li key={c.slug}>
                    <Link
                      href={href}
                      className={`-ml-px flex items-center gap-2 border-l py-1 pl-3 text-sm transition ${
                        active
                          ? "border-orange-400 text-zinc-900 dark:text-white"
                          : "border-transparent text-zinc-600 dark:text-zinc-400 hover:border-zinc-400 dark:hover:border-zinc-500 hover:text-zinc-900 dark:hover:text-white"
                      }`}
                    >
                      {c.name}
                      {c.isNew && (
                        <span className="rounded-full bg-orange-400/15 px-1.5 py-px text-[10px] font-semibold text-orange-600 dark:text-orange-300">
                          New
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}

      {!matches.length && <p className="text-sm text-zinc-500">No components match “{query}”.</p>}
    </nav>
  );
}
