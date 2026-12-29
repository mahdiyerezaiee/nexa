"use client";

import { useEffect, useState } from "react";
import { summarizeUsage } from "@/features/usage/summarize-usage";

export function UsagePeriodChart({
  dailyUsage,
}: {
  dailyUsage: readonly number[];
}) {
  const [days, setDays] = useState(7);
  const readings = dailyUsage.slice(-days);
  const offset = dailyUsage.length - readings.length;
  const { totalGB, averageGB, peakDay } = summarizeUsage({ readings });

  useEffect(() => {
    const savedDate = window.localStorage.getItem("nexa-usage-date");
    if(savedDate === "3" || savedDate === "7")
    setDays( Number(savedDate));
  }, []);

  return (
    <>
      <label className="my-2 inline-flex items-center gap-2 text-sm">
        Period
        <select
          className="rounded border border-border bg-surface p-1"
          value={days}
          onChange={(event) => {
            setDays(Number(event.target.value));
            window.localStorage.setItem("nexa-usage-date", event.target.value);
          }}>
          <option value={3}>Last 3 days</option>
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
        </dl>
      ) : (
        <p className="mt-4 text-sm">No usage readings for this period.</p>
      )}
    </>
  );
}
