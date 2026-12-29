import { BillingSummary } from "@/features/billing/BillingSummary";
import { SubscriptionSummary } from "@/features/subscriptions/SubscriptionSummary";
import { UsageSummary } from "@/features/usage/UsageSummary";
import { summarizeUsage } from "@/features/usage/summarize-usage";
import styles from "./dashboard.module.css";
import { dailyUsage, demoDashboard } from "./dashboard-data";

export default function DashboardPage() {
  const { totalGB, averageGB, peakDay } = summarizeUsage({ readings: dailyUsage });
  return (
    <section className={styles.board}>

      <div className={styles.cards}>
        <UsageSummary {...demoDashboard.usage} />
        <SubscriptionSummary {...demoDashboard.subscription} />
        <BillingSummary {...demoDashboard.billing} />
      </div>
      <div className={styles.details}>
        <section className={styles.panel} aria-labelledby="usage-history">
          <h2 id="usage-history">Daily data usage</h2>
          <p className="text-sm opacity-75">January 1–7 · GB</p>
          <ol className={styles.chart}>
            {dailyUsage.map((gb, index) => (
              <li key={index} aria-label={`January ${index + 1}: ${gb} GB`}>
                <strong>{gb}</strong>
                <span style={{ height: `${gb / Math.max(...dailyUsage, 1) * 6}rem` }} />
                <small>Jan {index + 1}</small>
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

        <section className={styles.panel}>
          <h2>Upcoming dates</h2>
          <ul className={styles.dates}>
            {[
              ["Payment due", demoDashboard.billing.dueOn],
              ["Plan expires", demoDashboard.subscription.expiresOn],
            ].map(([label, date]) => (
              <li key={label}>
                <span>{label}</span>
                <time dateTime={date}>{new Intl.DateTimeFormat("en-CA", {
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
