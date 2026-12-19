import { BillingSummary } from "@/features/billing/BillingSummary";
import { SubscriptionSummary } from "@/features/subscriptions/SubscriptionSummary";
import { UsageSummary } from "@/features/usage/UsageSummary";
import styles from "./dashboard.module.css";
import { dailyUsage, demoDashboard } from "./dashboard-data";

export default function DashboardPage() {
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
