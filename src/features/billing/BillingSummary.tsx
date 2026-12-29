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
      className="space-y-4 rounded-xl border border-border bg-surface p-6"
    >
      <h2 className="text-xl font-semibold">Billing</h2>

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