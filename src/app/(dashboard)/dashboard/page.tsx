import { BillingSummary } from "@/features/billing/BillingSummary";
import { SubscriptionSummary } from "@/features/subscriptions/SubscriptionSummary";
import { UsageSummary } from "@/features/usage/UsageSummary";

export default function DashboardPage() {
  return (
    <section className="space-y-5">
      <h1 className="text-3xl font-semibold tracking-tight">Dashboard</h1>

      <div className="grid gap-4 lg:grid-cols-2">
        <UsageSummary usedGB={82} totalGB={100} />
        <SubscriptionSummary
          planName="Home Internet 100"
          expiresOn="2027-01-31"
        />
        <BillingSummary amountDueCents={4580} dueOn="2027-01-15" />
      </div>
    </section>
  );
}
