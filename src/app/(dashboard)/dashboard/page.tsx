import { BillingSummary } from "@/features/billing/BillingSummary";
import { SubscriptionSummary } from "@/features/subscriptions/SubscriptionSummary";
import { UsageSummary } from "@/features/usage/UsageSummary";
import { summarizeUsage } from "@/features/usage/summarize-usage";

import { dailyUsage, demoDashboard } from "./dashboard-data";

const panelClass = "min-w-0 rounded-[1.35rem] border p-[clamp(1.15rem,2vw,2rem)] shadow-[0_5px_20px_rgb(19_25_64/.045)] backdrop-blur-[14px] border-[color:light-dark(#d9dfec,#414963)] [background:light-dark(rgb(255_255_255/.78),rgb(28_33_52/.85))]";

export default function DashboardPage() {
  const { totalGB, averageGB, peakDay } = summarizeUsage({ readings: dailyUsage });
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
          <p className="text-sm opacity-75">January 1–7 · GB</p>
          <ol className="mt-4 flex items-end gap-[.35rem] pt-4 [background:repeating-linear-gradient(to_top,transparent_0_1.95rem,color-mix(in_srgb,var(--line)_60%,transparent)_1.95rem_2rem)]">
            {dailyUsage.map((gb, index) => (
              <li className="group grid min-w-0 flex-1 justify-items-center gap-[.3rem]" key={index} data-peak={peakDay?.day === index + 1} aria-label={`January ${index + 1}: ${gb} GB`}>
                <strong className="group-data-[peak=true]:text-[var(--violet)]">{gb}</strong>
                <span className="w-[65%] max-w-12 rounded-t-[.45rem] [background:light-dark(#b7c7ed,#526695)] group-data-[peak=true]:[background:linear-gradient(#9070eb,#5546a8)]" style={{ height: `${gb / (peakDay?.usageGB || 1) * 7}rem` }} />
                <small className="text-center text-[.72rem] text-[var(--muted)]">Jan {index + 1}</small>
              </li>
            ))}
          </ol>
          {peakDay ? (
            <dl className="mt-5 flex flex-wrap gap-x-6 gap-y-3 border-t border-border pt-4 text-sm">
              <div><dt className="text-[var(--muted)]">Period total</dt><dd className="mt-[.2rem] text-base leading-[inherit] font-semibold">{totalGB} GB</dd></div>
              <div><dt className="text-[var(--muted)]">Daily average</dt><dd className="mt-[.2rem] text-base leading-[inherit] font-semibold">{averageGB.toFixed(1)} GB</dd></div>
              <div><dt className="text-[var(--muted)]">Peak usage</dt><dd className="mt-[.2rem] text-base leading-[inherit] font-semibold">Jan {peakDay.day} · {peakDay.usageGB} GB</dd></div>
            </dl>
          ) : (
            <p className="mt-4 text-sm">No usage readings for this period.</p>
          )}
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
