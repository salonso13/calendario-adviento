export interface MadridDateParts {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  second: number;
}

const MADRID_TIMEZONE = "Europe/Madrid";

export function getMadridDateParts(date: Date = new Date()): MadridDateParts {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: MADRID_TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });

  const parts = formatter.formatToParts(date);
  const map: Record<string, string> = {};
  for (const part of parts) {
    if (part.type !== "literal") {
      map[part.type] = part.value;
    }
  }

  return {
    year: Number(map.year),
    month: Number(map.month),
    day: Number(map.day),
    hour: Number(map.hour) % 24,
    minute: Number(map.minute),
    second: Number(map.second),
  };
}

/**
 * Returns true if day `dayNumber` (1..31) is unlocked in Europe/Madrid.
 * In December, any day <= current Madrid day is available.
 * Outside December, returns false (unless year > 2026 if revisited later? No, keep strict: December only, or if year > 2026 in Jan+ all 2026 days are past? Wait: prompt says "si la fecha actual en diciembre es igual o mayor a N").
 */
export function isDayAvailable(
  dayNumber: number,
  madridNow: MadridDateParts = getMadridDateParts()
): boolean {
  if (dayNumber < 1 || dayNumber > 31) return false;
  if (madridNow.month === 12) {
    return madridNow.day >= dayNumber;
  }
  return false;
}

export function isTodayInDecember(
  dayNumber: number,
  madridNow: MadridDateParts = getMadridDateParts()
): boolean {
  return madridNow.month === 12 && madridNow.day === dayNumber;
}

/**
 * Computes the UTC timestamp (ms) when December `dayNumber` 00:00:00 starts in Europe/Madrid.
 * In winter (December), Europe/Madrid is CET (UTC+1), so 00:00:00 Madrid == 23:00:00 UTC of the previous day.
 */
export function getUnlockTimestampMs(
  dayNumber: number,
  referenceDate: Date = new Date()
): number {
  const madridNow = getMadridDateParts(referenceDate);
  const targetYear = madridNow.year;
  // Dec N 00:00:00 CET (UTC+1) -> Date.UTC(year, 11, dayNumber, -1, 0, 0)
  return Date.UTC(targetYear, 11, dayNumber, -1, 0, 0, 0);
}

export function formatCountdownToDay(
  dayNumber: number,
  nowMs: number = Date.now()
): { days: number; hours: number; minutes: number; seconds: number; totalMs: number } {
  const targetMs = getUnlockTimestampMs(dayNumber, new Date(nowMs));
  const diff = Math.max(0, targetMs - nowMs);

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds, totalMs: diff };
}
