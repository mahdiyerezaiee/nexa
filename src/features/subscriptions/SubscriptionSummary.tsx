type SubscriptionSummaryProps = {
  planName: string;
  expiresOn: string;
};

const dateFormatter = new Intl.DateTimeFormat("en-CA", {
  dateStyle: "long",
  timeZone: "UTC",
});

export function SubscriptionSummary({
  planName,
  expiresOn,
}: SubscriptionSummaryProps) {
  const expiryLabel = dateFormatter.format(new Date(expiresOn));

  return (
    <section
      id="plan"
      aria-label="Current plan"
      className="space-y-4 rounded-xl border border-border bg-surface p-6"
    >
      <h2 className="text-xl font-semibold">Current plan</h2>

      <p className="text-2xl font-semibold">{planName}</p>

      <p className="text-sm">
        Valid until <time dateTime={expiresOn}>{expiryLabel}</time>
      </p>
    </section>
  );
}