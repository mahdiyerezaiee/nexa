interface summarizeUsageProps{
readings: readonly number[]
}

export function summarizeUsage({ readings }: summarizeUsageProps) {
  let totalGB = 0;
  let peakDay: { day: number; usageGB: number } | null = null;

  for (const [index, usageGB] of readings.entries()) {
    totalGB += usageGB;

    if (peakDay === null || usageGB > peakDay.usageGB) {
      peakDay = { day: index + 1, usageGB };
    }
  }

  const averageGB = readings.length === 0 ? 0 : totalGB / readings.length;

  return { totalGB, averageGB, peakDay };
}