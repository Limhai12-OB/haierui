import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import { SiteHeader } from "@/components/site/site-header";
import { ThemeScript } from "@/components/site/theme-script";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "HaierUI – Animated React components",
    template: "%s – HaierUI",
  },
  description:
    "Beautifully animated React & Next.js components built with Tailwind CSS and Motion. Copy, paste, and make them yours.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <ThemeScript />
        <SiteHeader />
        <div className="flex-1">{children}</div>
        <footer className="border-t border-zinc-200 dark:border-white/10 py-8 text-center text-sm text-zinc-500">
          HaierUI · Components are{" "}
          <Link href="/license" className="underline underline-offset-4 transition hover:text-zinc-900 dark:hover:text-white">
            MIT licensed
          </Link>
          .
        </footer>
      </body>
    </html>
  );
}
