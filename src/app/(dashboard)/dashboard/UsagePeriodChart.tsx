"use client";

import { useSyncExternalStore } from "react";
import { summarizeUsage } from "@/features/usage/summarize-usage";
import { compareUsagePeriods } from "@/features/usage/compare-usage-periods";
import { createLocalStorageStore } from "@/stores/createLocalStorageStore";

type Period = 2 | 3 | 5 | 7;

function useExternalStore(store: Pick<typeof periodStore, "subscribe" | "getSnapshot">
) {
  return useSyncExternalStore(store.subscribe, store.getSnapshot, () => 7);
}

function isPeriod(value: unknown): value is Period {
  return value === 2 || value === 3 || value === 5 || value === 7;
}

const periodStore = createLocalStorageStore<Period>({
  key: "nexa-usage-date",
  initialValue: 7,
  isValid: isPeriod,
});

export function UsagePeriodChart({
  dailyUsage,
}: {
  dailyUsage: readonly number[];
}) {
  const days = useExternalStore(periodStore) ;

  const readings = dailyUsage.slice(-Number(days));
  const offset = dailyUsage.length - readings.length;
  const { totalGB, averageGB, peakDay } = summarizeUsage({ readings });
  const difference = compareUsagePeriods({
    readings: dailyUsage,
    days: Number(days),
  });

  return (
    <>
      <label className="my-2 inline-flex items-center gap-2 text-sm">
        Period
        <select
          className="rounded border border-border bg-surface p-1"
          value={Number(days)}
          onChange={(event) => {
            const value = Number(event.target.value);
            if (isPeriod(value)) periodStore.setValue(value);
          }}>
          <option value={2}>Last 2 days</option>
          <option value={3}>Last 3 days</option>
          <option value={5}>Last 5 days</option>
          <option value={7}>Last 7 days</option>
        </select>
      </label>
      <p className="text-sm opacity-75">
        {readings.length > 0 &&
          `January ${offset + 1}–${dailyUsage.length} · GB`}
      </p>
      <ol className="mt-4 flex items-end gap-[.35rem] pt-4 [background:repeating-linear-gradient(to_top,transparent_0_1.95rem,color-mix(in_srgb,var(--line)_60%,transparent)_1.95rem_2rem)]">
        {readings.map((gb, index) => (
          <li
            className="group grid min-w-0 flex-1 justify-items-center gap-[.3rem]"
            key={index}
            data-peak={peakDay?.day === index + 1}
            aria-label={`January ${offset + index + 1}: ${gb} GB`}>
            <strong className="group-data-[peak=true]:text-[var(--violet)]">
              {gb}
            </strong>
            <span
              className="w-[65%] max-w-12 rounded-t-[.45rem] [background:light-dark(#b7c7ed,#526695)] group-data-[peak=true]:[background:linear-gradient(#9070eb,#5546a8)]"
              style={{ height: `${(gb / (peakDay?.usageGB || 1)) * 7}rem` }}
            />
            <small className="text-center text-[.72rem] text-[var(--muted)]">
              Jan {offset + index + 1}
            </small>
          </li>
        ))}
      </ol>

      {peakDay ? (
        <dl className="mt-5 flex flex-wrap gap-x-6 gap-y-3 border-t border-border pt-4 text-sm">
          <div>
            <dt className="text-[var(--muted)]">Period total</dt>
            <dd className="mt-[.2rem] text-base leading-[inherit] font-semibold">
              {totalGB} GB
            </dd>
          </div>
          <div>
            <dt className="text-[var(--muted)]">Daily average</dt>
            <dd className="mt-[.2rem] text-base leading-[inherit] font-semibold">
              {averageGB.toFixed(1)} GB
            </dd>
          </div>
          <div>
            <dt className="text-[var(--muted)]">Peak usage</dt>
            <dd className="mt-[.2rem] text-base leading-[inherit] font-semibold">
              Jan {offset + peakDay.day} · {peakDay.usageGB} GB
            </dd>
          </div>

          {difference !== null ? (
            <div>
              {" "}
              <dt className="text-[var(--muted)]">
                Compared with the previous {Number(days)} days{" "}
              </dt>
              {difference < 0 ? (
                <dd className="mt-[.2rem] text-base leading-[inherit] font-semibold">
                  {Math.abs(difference)} GB less
                </dd>
              ) : difference === 0 ? (
                <dd className="mt-[.2rem] text-base leading-[inherit] font-semibold">
                  No Change
                </dd>
              ) : (
                <dd className="mt-[.2rem] text-base leading-[inherit] font-semibold">
                  {difference} GB more
                </dd>
              )}{" "}
            </div>
          ) : null}
        </dl>
      ) : (
        <p className="mt-4 text-sm">No usage readings for this period.</p>
      )}
    </>
  );
}
