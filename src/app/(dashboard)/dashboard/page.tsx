import { BillingSummary } from "@/features/billing/BillingSummary";
import { SubscriptionSummary } from "@/features/subscriptions/SubscriptionSummary";
import { UsageSummary } from "@/features/usage/UsageSummary";
import { demoDashboard } from "./dashboard-data";

export default function DashboardPage() {
  return (
    <section className="space-y-5">
      <h1 className="text-3xl font-semibold tracking-tight">Dashboard</h1>

      <div className="grid gap-4 lg:grid-cols-2">
        <UsageSummary {...demoDashboard.usage} />
        <SubscriptionSummary {...demoDashboard.subscription} />
        <BillingSummary {...demoDashboard.billing} />
      </div>
    </section>
  );
}
