type UsageSummaryProps = {
  usedGB: number;
  totalGB: number;
};

export function UsageSummary({ usedGB, totalGB }: UsageSummaryProps) {
  const remainingGB = Math.max(0, totalGB - usedGB);
  const usagePercent = totalGB > 0 ? (usedGB / totalGB) * 100 : 0;

 return (
    <section
      id="usage"
      aria-label="Internet usage"
      className="space-y-4 rounded-xl border border-border bg-surface p-6"
    >
      <h2 className="text-xl font-semibold">Internet usage</h2>

      <p>
        <span className="text-4xl font-semibold tracking-tight">{remainingGB} GB</span>
        {" remaining"}

      </p>

      {totalGB > 0 ? (
        <div className="space-y-2">
          <progress
            aria-label="Internet allowance used"
            value={Math.min(usagePercent, 100)}
            max={100}
            className="block h-2 w-full accent-primary"
          />
          <p className="text-sm">{Math.round(usagePercent)}% used</p>
        </div>
      ) : (
        <p className="text-sm">No data allowance</p>
      )}

      <p className="text-sm">{usedGB} GB used of {totalGB} GB</p>
    </section>
  );
}