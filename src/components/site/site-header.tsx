import Link from "next/link";
import { ThemeToggle } from "@/registry/ui/theme-toggle";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight text-zinc-900 dark:text-white">
      <span className="grid size-7 place-items-center rounded-lg bg-gradient-to-br from-orange-400 to-rose-500 text-sm font-bold text-zinc-950">
        H
      </span>
      HaierUI
    </Link>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 dark:border-white/10 bg-white/70 dark:bg-zinc-950/70 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Logo />
        <nav className="flex items-center gap-5 text-sm text-zinc-600 dark:text-zinc-400">
          <Link href="/components" className="transition hover:text-zinc-900 dark:hover:text-white">
            Components
          </Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
