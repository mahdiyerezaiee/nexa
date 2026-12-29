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
      className="space-y-4 min-w-0 rounded-[1.35rem] border p-[clamp(1.15rem,2vw,2rem)] shadow-[0_5px_20px_rgb(19_25_64/.045)] backdrop-blur-[14px] border-transparent text-white accent-[#cbbcff] [background:radial-gradient(ellipse_at_100%_0%,#7052bc_0%,transparent_65%),linear-gradient(125deg,#1d305d,#393678)]"
    >
      <h2 className="text-[.95rem] leading-[1.4] font-[550]">Internet usage</h2>

      <p>
        <span className="text-[clamp(2.6rem,4vw,4rem)] leading-none font-semibold tracking-[-.055em]">{remainingGB} GB</span>
        {" remaining"}

      </p>

      {totalGB > 0 ? (
        <div className="space-y-2">
          <progress
            aria-label="Internet allowance used"
            value={Math.min(usagePercent, 100)}
            max={100}
            className="block h-2 w-full accent-[#cbbcff]"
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