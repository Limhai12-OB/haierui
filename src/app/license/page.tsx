import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "License",
  description: "HaierUI components are free to use under the MIT License.",
};

// Keep in sync with the LICENSE file at the repo root.
const LICENSE_TEXT = `MIT License

Copyright (c) 2026 Limhai12-OB

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.`;

const can = [
  "Use the components in personal and commercial projects",
  "Modify them however you like",
  "Use them in client work and products you sell",
];

export default function LicensePage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <p className="text-sm text-zinc-500">
        <Link href="/" className="hover:text-zinc-700 dark:hover:text-zinc-300">
          Home
        </Link>{" "}
        / License
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-900 dark:text-white">License</h1>
      <p className="mt-3 text-lg text-zinc-600 dark:text-zinc-400">
        Every HaierUI component is free and open source under the MIT License.
      </p>

      <section className="mt-10 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5 dark:border-white/10 dark:bg-zinc-900/40">
          <h2 className="font-medium text-zinc-900 dark:text-white">You can</h2>
          <ul className="mt-3 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
            {can.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="text-emerald-500">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5 dark:border-white/10 dark:bg-zinc-900/40">
          <h2 className="font-medium text-zinc-900 dark:text-white">Please note</h2>
          <ul className="mt-3 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
            <li className="flex gap-2">
              <span className="text-orange-500">•</span>
              If you redistribute the components themselves (for example, in your own component library), keep the
              license notice below with them.
            </li>
            <li className="flex gap-2">
              <span className="text-orange-500">•</span>
              The components come as-is, with no warranty.
            </li>
          </ul>
        </div>
      </section>

      <p className="mt-4 text-xs text-zinc-500">
        This summary is for convenience only. The full license text below is what applies.
      </p>

      <section className="mt-10">
        <h2 className="text-xl font-semibold text-zinc-900 dark:text-white">Full license text</h2>
        <pre className="mt-4 overflow-x-auto whitespace-pre-wrap rounded-xl border border-zinc-200 bg-white p-5 font-mono text-[13px] leading-relaxed text-zinc-700 dark:border-white/10 dark:bg-zinc-950 dark:text-zinc-300">
          {LICENSE_TEXT}
        </pre>
      </section>
    </main>
  );
}
