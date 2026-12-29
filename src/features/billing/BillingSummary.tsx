type BillingSummaryProps = {
  amountDueCents: number;
  dueOn: string;
};

const currencyFormatter = new Intl.NumberFormat("en-CA", {
  style: "currency",
  currency: "CAD",
  currencyDisplay: "code",
});

const dateFormatter = new Intl.DateTimeFormat("en-CA", {
  dateStyle: "long",
  timeZone: "UTC",
});

export function BillingSummary({
  amountDueCents,
  dueOn,
}: BillingSummaryProps) {
  return (
    <section
      id="billing"
      aria-label="Billing"
      className="space-y-4 min-w-0 rounded-[1.35rem] border p-[clamp(1.15rem,2vw,2rem)] shadow-[0_5px_20px_rgb(19_25_64/.045)] backdrop-blur-[14px] border-[color:light-dark(#d9dfec,#414963)] [background:light-dark(rgb(255_255_255/.78),rgb(28_33_52/.85))]"
    >
      <h2 className="text-[.95rem] leading-[1.4] font-[550]">Billing</h2>

      {amountDueCents > 0 ? (
        <>
          <p>Amount due</p>
          <p className="text-2xl font-semibold">
            {currencyFormatter.format(amountDueCents / 100)}
          </p>
          <p className="text-sm">
            Due by{" "}
            <time dateTime={dueOn}>
              {dateFormatter.format(new Date(dueOn))}
            </time>
          </p>
        </>
      ) : (
        <p>No payment due</p>
      )}
    </section>
  );
}