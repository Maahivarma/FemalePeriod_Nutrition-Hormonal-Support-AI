export function calculateCycle(startDate, cycleLength = 28, periodLength = 5) {
  const start = new Date(startDate);
  const today = new Date();

  const dayDiff = Math.floor((today - start) / (1000 * 60 * 60 * 24));
  const cycleDay = (dayDiff % cycleLength + cycleLength) % cycleLength + 1;

  let phase = "Follicular";
  if (cycleDay <= periodLength) phase = "Menstrual";
  else if (cycleDay <= 14) phase = "Follicular";
  else if (cycleDay <= 16) phase = "Ovulation";
  else phase = "Luteal";

  const nextPeriod = new Date(start);
  nextPeriod.setDate(start.getDate() + cycleLength);

  let confidence = "High";
  if (cycleLength > 30) confidence = "Medium";
  if (cycleLength >= 35) confidence = "Low";

  return {
    cycleDay,
    phase,
    nextPeriod: nextPeriod.toDateString(),
    confidence,
  };
}
