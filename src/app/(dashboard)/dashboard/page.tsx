import { UsageSummary } from "@/features/usage/UsageSummary";

export default function DashboardPage() {
  return (
    <section className="space-y-5">
      <h1 className="text-3xl font-semibold tracking-tight">Dashboard</h1>
      
      <UsageSummary usedGB={82} totalGB={100} />
    </section>
  );
}