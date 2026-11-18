import { Sidebar } from "@/components/site/sidebar";

export default function ComponentsLayout({ children }: LayoutProps<"/components">) {
  return (
    <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[220px_minmax(0,1fr)]">
      <aside className="hidden lg:block">
        <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pb-6">
          <Sidebar />
        </div>
      </aside>
      <details className="rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-zinc-900/40 p-4 lg:hidden">
        <summary className="cursor-pointer text-sm font-medium text-zinc-900 dark:text-white">Browse components</summary>
        <div className="mt-4">
          <Sidebar />
        </div>
      </details>
      <main className="min-w-0">{children}</main>
    </div>
  );
}
