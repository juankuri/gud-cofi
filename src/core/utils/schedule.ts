import type { ScheduleEntry } from '../../types/content';

const DAY_NAMES: Record<string, number> = {
  domingo: 0,
  lunes: 1,
  martes: 2,
  miercoles: 3,
  jueves: 4,
  viernes: 5,
  sabado: 6,
};

function stripAccents(text: string): string {
  return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

/** Parses free-text day labels like "Lunes a Sábado", "Domingo", "Sábado"
 * into a set of weekday numbers (0=Sunday..6=Saturday). Returns null if
 * the text doesn't match a recognized pattern — callers should skip the
 * entry rather than guess. */
function parseDayRange(day: string): Set<number> | null {
  const normalized = stripAccents(day.trim().toLowerCase());
  const rangeMatch = normalized.match(/^(\w+)\s+a\s+(\w+)$/);

  if (rangeMatch) {
    const start = DAY_NAMES[rangeMatch[1]];
    const end = DAY_NAMES[rangeMatch[2]];
    if (start === undefined || end === undefined) return null;
    const days = new Set<number>();
    let d = start;
    while (true) {
      days.add(d);
      if (d === end) break;
      d = (d + 1) % 7;
    }
    return days;
  }

  const single = DAY_NAMES[normalized];
  return single === undefined ? null : new Set([single]);
}

/** Parses a single clock time like "8:00 AM", "10:00 PM", "21:00" into
 * minutes since midnight. Returns null if unrecognized. */
function parseClockTime(text: string): number | null {
  const match = text
    .trim()
    .toLowerCase()
    .match(/^(\d{1,2}):(\d{2})\s*(a\.?m\.?|p\.?m\.?)?$/);
  if (!match) return null;

  let hours = parseInt(match[1], 10);
  const minutes = parseInt(match[2], 10);
  const meridiem = match[3]?.replace(/\./g, '');

  if (meridiem === 'pm' && hours !== 12) hours += 12;
  if (meridiem === 'am' && hours === 12) hours = 0;

  return hours * 60 + minutes;
}

/** Parses an hours range like "8:00 AM – 10:00 PM" or "7:00 — 21:00" into
 * [startMinutes, endMinutes]. Returns null if unrecognized. */
function parseHoursRange(hours: string): [number, number] | null {
  const [rawStart, rawEnd] = hours.split(/[-–—]/).map((s) => s.trim());
  if (!rawStart || !rawEnd) return null;
  const start = parseClockTime(rawStart);
  const end = parseClockTime(rawEnd);
  if (start === null || end === null) return null;
  return [start, end];
}

/** Whether the business is open right now, based on free-text schedule
 * entries. Returns null (never a guess) if the schedule is empty or none
 * of its entries could be parsed. `timeZone` defaults to Ciudad del
 * Carmen so the result doesn't depend on the visitor's or server's clock. */
export function isOpenNow(
  schedule: ScheduleEntry[],
  timeZone = 'America/Merida'
): boolean | null {
  if (schedule.length === 0) return null;

  const now = new Date();
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    weekday: 'short',
    hour: 'numeric',
    minute: 'numeric',
    hourCycle: 'h23',
  }).formatToParts(now);

  const weekdayShort = parts.find((p) => p.type === 'weekday')?.value ?? '';
  const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? NaN);
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? NaN);
  const weekdayMap: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  const today = weekdayMap[weekdayShort];

  if (today === undefined || Number.isNaN(hour) || Number.isNaN(minute)) return null;
  const nowMinutes = hour * 60 + minute;

  let matchedAnyEntry = false;

  for (const entry of schedule) {
    const days = parseDayRange(entry.day);
    const range = parseHoursRange(entry.hours);
    if (!days || !range) continue;
    matchedAnyEntry = true;

    if (!days.has(today)) continue;
    const [start, end] = range;
    const isOpen = end > start ? nowMinutes >= start && nowMinutes < end : nowMinutes >= start || nowMinutes < end;
    if (isOpen) return true;
  }

  return matchedAnyEntry ? false : null;
}
