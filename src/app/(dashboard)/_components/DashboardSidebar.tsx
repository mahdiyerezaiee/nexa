"use client";

import { ChartPie, Gauge, LayoutDashboard, Package, ReceiptText } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useSyncExternalStore } from "react";



const navigation = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard#usage", label: "Internet usage", icon: Gauge },
  { href: "/dashboard#plan", label: "My plan", icon: Package },
  { href: "/dashboard#billing", label: "Billing", icon: ReceiptText },
  { href: "/dashboard#usage-history", label: "Reports", icon: ChartPie },
] as const;

function subscribeToHash(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

const readHash = () => window.location.hash;
const initialHash = () => "";

export function DashboardSidebar() {
  const pathname = usePathname();
  const hash = useSyncExternalStore(subscribeToHash, readHash, initialHash);
  const [isOpen, setIsOpen] = useState(false);

  return (
    <aside className="p-4 md:p-6">
      <div className="flex items-center justify-between">
        <Link href="/dashboard" className="text-xl font-semibold tracking-tight">
          Nexa
        </Link>
        <button
          type="button"
          aria-controls="subscriber-navigation"
          aria-expanded={isOpen}
          className="rounded-lg border border-border px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-primary md:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          Menu
        </button>
      </div>

      <nav
        id="subscriber-navigation"
        aria-label="Subscriber navigation"
        className={`mt-4 md:mt-8 md:block ${isOpen ? "block" : "hidden"}`}
      >
        <ul className="space-y-2.5">
          {navigation.map(({ href, label, icon: Icon }) => {
            const isSection = href.includes("#");
            const current = pathname + hash === href;

            return (
              <li key={href}>
                <a
                  href={href}
                  aria-current={current ? (isSection ? "location" : "page") : undefined}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-2.5 rounded-full  font-medium hover:bg-background focus-visible:outline-2 focus-visible:outline-primary aria-[current]:bg-primary/10 aria-[current]:text-primary"
                >
                <div className="bg-white text-[#5546a8] px-3 py-2 rounded-full">
                  <Icon size={18} aria-hidden="true" />

                </div>
                  {label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
