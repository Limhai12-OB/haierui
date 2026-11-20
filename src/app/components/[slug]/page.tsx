import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import { CodeBlock } from "@/components/site/code-block";
import { ComponentView } from "@/components/site/component-view";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/site/icons";
import { CliCommand, InstallCommand } from "@/components/site/install-command";
import { InstallTabs } from "@/components/site/install-tabs";
import { registryCode } from "@/registry/__generated__/code";
import { demos } from "@/registry/demos";
import { components, getComponent } from "@/registry/meta";

export function generateStaticParams() {
  return components.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/components/[slug]">): Promise<Metadata> {
  const meta = getComponent((await params).slug);
  return meta ? { title: meta.name, description: meta.description } : {};
}

export default function ComponentPage({ params }: PageProps<"/components/[slug]">) {
  return (
    <Suspense fallback={<div className="h-[480px] animate-pulse rounded-xl bg-zinc-900/[0.04] dark:bg-white/5" />}>
      <ComponentDetail params={params} />
    </Suspense>
  );
}

async function ComponentDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const meta = getComponent(slug);
  const code = registryCode[slug];
  const Demo = demos[slug];
  if (!meta || !code || !Demo) notFound();

  const index = components.indexOf(meta);
  const prev = components[index - 1];
  const next = components[index + 1];

  return (
    <article className="space-y-12">
      <header>
        <p className="text-sm text-zinc-500">
          <Link href="/components" className="hover:text-zinc-700 dark:hover:text-zinc-300">
            Components
          </Link>{" "}
          / {meta.category}
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-900 dark:text-white">{meta.name}</h1>
        <p className="mt-2 text-lg text-zinc-600 dark:text-zinc-400">{meta.description}</p>
      </header>

      <ComponentView preview={<Demo />} code={code} />

      <section>
        <h2 className="text-xl font-semibold text-zinc-900 dark:text-white">Installation</h2>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Requires React 18+ and Tailwind CSS.</p>
        <InstallTabs
          cli={
            <div>
              <CliCommand slug={slug} />
              <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
                Run it from your project&apos;s root. It saves the component to{" "}
                <InlineCode>components/ui/{code.fileName}</InlineCode>
                {meta.dependencies.length ? (
                  <>
                    {" "}and installs <InlineCode>{meta.dependencies.join(" ")}</InlineCode> for you
                  </>
                ) : null}
                .
              </p>
            </div>
          }
          manual={
            <ol className="space-y-8 border-l border-zinc-200 dark:border-white/10 pl-6">
              <li className="relative">
                <Step n={1} />
                <h3 className="mb-3 font-medium text-zinc-900 dark:text-white">Install dependencies</h3>
                {meta.dependencies.length ? (
                  <InstallCommand packages={meta.dependencies} />
                ) : (
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">None. This component only needs React and Tailwind.</p>
                )}
              </li>
              <li className="relative">
                <Step n={2} />
                <h3 className="mb-3 font-medium text-zinc-900 dark:text-white">Add the component</h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  Copy the code from the <strong className="text-zinc-800 dark:text-zinc-200">Code</strong> tab above into{" "}
                  <InlineCode>components/ui/{code.fileName}</InlineCode>.
                </p>
              </li>
            </ol>
          }
        />
      </section>

      {code.usage.code && (
        <section>
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-white">Usage</h2>
          <div className="mt-4">
            <CodeBlock code={code.usage.code} html={code.usage.html} title="example.tsx" />
          </div>
        </section>
      )}

      <section>
        <h2 className="text-xl font-semibold text-zinc-900 dark:text-white">Props</h2>
        <div className="mt-4 overflow-x-auto rounded-xl border border-zinc-200 dark:border-white/10">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="bg-zinc-50 dark:bg-white/[0.03] text-zinc-600 dark:text-zinc-400">
              <tr>
                <th className="px-4 py-3 font-medium">Prop</th>
                <th className="px-4 py-3 font-medium">Type</th>
                <th className="px-4 py-3 font-medium">Default</th>
                <th className="px-4 py-3 font-medium">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-white/10">
              {meta.props.map((p) => (
                <tr key={p.name}>
                  <td className="px-4 py-3 font-mono text-[13px] text-orange-600 dark:text-orange-300">{p.name}</td>
                  <td className="px-4 py-3 font-mono text-[13px] text-zinc-700 dark:text-zinc-300">{p.type}</td>
                  <td className="px-4 py-3 font-mono text-[13px] text-zinc-500">{p.default ?? "—"}</td>
                  <td className="px-4 py-3 text-zinc-600 dark:text-zinc-400">{p.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <nav className="flex justify-between gap-4 border-t border-zinc-200 dark:border-white/10 pt-6 text-sm">
        {prev ? (
          <Link href={`/components/${prev.slug}`} className="inline-flex items-center gap-2 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white">
            <ArrowLeftIcon /> {prev.name}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={`/components/${next.slug}`} className="inline-flex items-center gap-2 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white">
            {next.name} <ArrowRightIcon />
          </Link>
        )}
      </nav>
    </article>
  );
}

function Step({ n }: { n: number }) {
  return (
    <span className="absolute -left-[37px] top-0 grid size-6 place-items-center rounded-full border border-zinc-300 dark:border-white/15 bg-white dark:bg-zinc-950 text-xs font-medium text-zinc-700 dark:text-zinc-300">
      {n}
    </span>
  );
}

function InlineCode({ children }: { children: ReactNode }) {
  return (
    <code className="rounded bg-zinc-900/[0.06] dark:bg-white/10 px-1.5 py-0.5 text-zinc-800 dark:text-zinc-200">{children}</code>
  );
}
