import { DashboardSidebar } from "./_components/DashboardSidebar";
import type { ReactNode } from "react";
import { ThemeSelector } from "@/components/ui/ThemeSelector";

export default function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className=" background-dashbaord sm:min-h-dvh text-foreground md:grid md:grid-cols-[15rem_minmax(0,1fr)]">
      <DashboardSidebar />

      <div className="min-w-0">
        <header className="flex flex-wrap items-center justify-between gap-3  px-4 py-3 md:px-8">
          <span className="font-medium">Subscriber portal</span>
          <ThemeSelector />
        </header>

        <main className="mx-auto w-full  px-4 py-6 md:px-0 md:py-0">
          {children}
        </main>
      </div>
    </div>
  );
}