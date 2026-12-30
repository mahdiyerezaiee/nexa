import { summarizeUsage } from "./summarize-usage";

interface CompareUsagePeriodsProps {
  readings:readonly number[];
  days: number;
}

export function compareUsagePeriods({
  readings,
  days,
}: CompareUsagePeriodsProps) {
    if (readings.length <days * 2) return null
    const current =readings.slice(-days)
    const previous = readings.slice(-2* days , -days)

    const currentTotal = summarizeUsage({readings:current}).totalGB
    const previousTotal = summarizeUsage({readings:previous}).totalGB

    const difference = currentTotal - previousTotal

    return difference

}
