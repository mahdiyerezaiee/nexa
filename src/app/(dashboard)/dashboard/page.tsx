import { BillingSummary } from "@/features/billing/BillingSummary";
import { SubscriptionSummary } from "@/features/subscriptions/SubscriptionSummary";
import { UsageSummary } from "@/features/usage/UsageSummary";
import { UsagePeriodChart } from "./UsagePeriodChart";

import { dailyUsage, demoDashboard } from "./dashboard-data";

const panelClass = "min-w-0 rounded-[1.35rem] border p-[clamp(1.15rem,2vw,2rem)] shadow-[0_5px_20px_rgb(19_25_64/.045)] backdrop-blur-[14px] border-[color:light-dark(#d9dfec,#414963)] [background:light-dark(rgb(255_255_255/.78),rgb(28_33_52/.85))]";

export default function DashboardPage() {
  return (
    <section className="mx-auto p-4 tabular-nums [--muted:light-dark(#475571,#bdc7dc)] [--line:light-dark(#d9dfec,#414963)] [--violet:light-dark(#6541c3,#c2aaff)] [color:light-dark(#233250,#edf0ff)]">
      <h1 className="mb-[clamp(1rem,2vw,1.75rem)] text-[clamp(1.8rem,3.2vw,3rem)] leading-[1.12] font-[650] tracking-[-.045em]">Account overview</h1>

      <div className="grid grid-cols-1 gap-4 min-[68rem]:grid-cols-[minmax(0,1.25fr)_repeat(2,minmax(0,1fr))]">
        <UsageSummary {...demoDashboard.usage} />
        <SubscriptionSummary {...demoDashboard.subscription} />
        <BillingSummary {...demoDashboard.billing} />
      </div>
      <div className="mt-4 grid grid-cols-1 gap-4 min-[68rem]:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
        <section className={panelClass} aria-labelledby="usage-history">
          <h2 className="text-xl leading-normal font-[650] tracking-tight" id="usage-history">Daily data usage</h2>
          <UsagePeriodChart dailyUsage={dailyUsage} />
        </section>

        <section className={panelClass}>
          <h2 className="text-xl leading-normal font-[650] tracking-tight">Upcoming dates</h2>
          <ul className="mt-4">
            {[
              ["Payment due", demoDashboard.billing.dueOn],
              ["Plan expires", demoDashboard.subscription.expiresOn],
            ].map(([label, date]) => (
              <li key={label} className="flex flex-wrap items-center justify-between gap-2 py-4 not-first:border-t not-first:border-[var(--line)]">
                <span>{label}</span>
                <time className="rounded-[.6rem] bg-[color-mix(in_srgb,var(--violet)_10%,transparent)] px-[.7rem] py-[.35rem] text-sm leading-normal font-semibold text-[var(--violet)]" dateTime={date}>{new Intl.DateTimeFormat("en-CA", {
                  month: "short", day: "numeric", year: "numeric", timeZone: "UTC",
                }).format(new Date(date))}</time>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}
