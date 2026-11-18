import { ThemeToggle } from "@/registry/ui/theme-toggle";

export default function ThemeToggleDemo() {
  return (
    <div className="flex flex-col items-center gap-3">
      <ThemeToggle />
      <p className="text-sm text-zinc-600 dark:text-zinc-400">Click to switch the whole site&apos;s theme</p>
    </div>
  );
}
