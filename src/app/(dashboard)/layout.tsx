import Link from "next/link";
import type { ReactNode } from "react";
import { ThemeSelector } from "@/shared/ui/ThemeSelector";

export default function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="min-h-dvh bg-background text-foreground md:grid md:grid-cols-[15rem_minmax(0,1fr)]">
      <aside className="border-b border-border bg-surface p-4 md:border-r md:border-b-0 md:p-6">
        <Link
          href="/dashboard"
          className="text-xl font-semibold tracking-tight"
        >
          Nexa
        </Link>

        <nav aria-label="Subscriber navigation" className="mt-4 md:mt-8">
          <Link
            href="/dashboard"
            className="inline-flex rounded-lg px-3 py-2 font-medium text-primary hover:bg-background focus-visible:outline-2 focus-visible:outline-primary"
          >
            Dashboard
          </Link>
        </nav>
      </aside>

      <div className="min-w-0">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-surface px-4 py-3 md:px-8">
          <span className="font-medium">Subscriber portal</span>
          <ThemeSelector />
        </header>

        <main className="mx-auto w-full max-w-6xl px-4 py-6 md:px-8 md:py-10">
          {children}
        </main>
      </div>
    </div>
  );
}