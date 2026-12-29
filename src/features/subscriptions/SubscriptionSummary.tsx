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
      className="space-y-4 min-w-0 rounded-[1.35rem] border p-[clamp(1.15rem,2vw,2rem)] shadow-[0_5px_20px_rgb(19_25_64/.045)] backdrop-blur-[14px] border-[color:light-dark(#d9dfec,#414963)] [background:light-dark(rgb(255_255_255/.78),rgb(28_33_52/.85))]"
    >
      <h2 className="text-[.95rem] leading-[1.4] font-[550]">Current plan</h2>

      <p className="text-2xl font-semibold">{planName}</p>

      <p className="text-sm">
        Valid until <time dateTime={expiresOn}>{expiryLabel}</time>
      </p>
    </section>
  );
}