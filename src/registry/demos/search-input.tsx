"use client";

import { useState } from "react";
import { SearchInput } from "@/registry/ui/search-input";

const fruits = ["Apple", "Apricot", "Banana", "Blueberry", "Cherry", "Grape", "Lemon", "Mango", "Peach", "Pear", "Plum"];

export default function SearchInputDemo() {
  const [query, setQuery] = useState("");
  const results = fruits.filter((f) => f.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="flex h-56 flex-col items-center gap-4">
      <SearchInput value={query} onChange={setQuery} placeholder="Search fruit…" />
      <ul className="flex max-w-xs flex-wrap justify-center gap-1.5" aria-live="polite">
        {results.map((f) => (
          <li key={f} className="rounded-full bg-zinc-100 px-2.5 py-1 text-xs text-zinc-700 dark:bg-white/10 dark:text-zinc-300">
            {f}
          </li>
        ))}
        {results.length === 0 && <li className="text-xs text-zinc-500">No matches</li>}
      </ul>
    </div>
  );
}
