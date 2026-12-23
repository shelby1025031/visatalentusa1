// Real U.S. Department of State Visa Bulletin data, copied exactly as published
// on travel.state.gov. Last updated: January 2027 bulletin (Number 22, Volume XI),
// cross-checked against multiple law-firm summaries of the same bulletin on 23 Dec 2026.
// Format: dd-mmm-yy. "C" = Current, "U" = Unavailable.
// DO NOT edit these values by hand — update only from a newly published bulletin.

export const BULLETIN = {
  month: "January 2027",
  number: "Number 22, Volume XI",
  url: "https://travel.state.gov/content/travel/en/legal/visa-law0/visa-bulletin/2027/visa-bulletin-for-january-2027.html",
  archiveUrl: "https://travel.state.gov/content/travel/en/legal/visa-law0/visa-bulletin.html",
};

export type Category = "EB-1" | "EB-2" | "EB-3";
export type Country = "India" | "China" | "ROW" | "Mexico" | "Philippines";

export const CATEGORIES: Category[] = ["EB-1", "EB-2", "EB-3"];
export const COUNTRIES: Country[] = ["India", "China", "ROW", "Mexico", "Philippines"];

export const COUNTRY_LABELS: Record<Country, string> = {
  India: "India",
  China: "China (mainland-born)",
  ROW: "Rest of World",
  Mexico: "Mexico",
  Philippines: "Philippines",
};

// Final Action Dates — January 2027 bulletin, employment-based
export const FINAL_ACTION: Record<Category, Record<Country, string>> = {
  "EB-1": { ROW: "C", China: "01OCT23", India: "01JUN23", Mexico: "C", Philippines: "C" },
  "EB-2": { ROW: "01JAN26", China: "01APR22", India: "01MAR14", Mexico: "01JAN26", Philippines: "01JAN26" },
  "EB-3": { ROW: "15AUG24", China: "22JUN23", India: "22MAY14", Mexico: "15AUG24", Philippines: "15NOV23" },
};

// Dates for Filing — January 2027 bulletin, employment-based
export const DATES_FOR_FILING: Record<Category, Record<Country, string>> = {
  "EB-1": { ROW: "C", China: "01JUL24", India: "01JUL24", Mexico: "C", Philippines: "C" },
  "EB-2": { ROW: "15AUG26", China: "01JAN23", India: "15JAN15", Mexico: "15AUG26", Philippines: "15AUG26" },
  "EB-3": { ROW: "01NOV24", China: "01APR24", India: "15JAN15", Mexico: "01NOV24", Philippines: "01JAN24" },
};

export interface HistoryRow {
  month: string;
  India: string;
  China: string;
  ROW: string;
}

// EB-2 Final Action Dates history, Apr 2026–Jan 2027 (from monthly bulletins)
export const EB2_HISTORY: HistoryRow[] = [
  { month: "Apr 2026", India: "15JUL14", China: "01SEP21", ROW: "C" },
  { month: "May 2026", India: "15JUL14", China: "01SEP21", ROW: "C" },
  { month: "Jun 2026", India: "01SEP13", China: "01SEP21", ROW: "C" },
  { month: "Jul 2026", India: "U", China: "01SEP21", ROW: "C" },
  { month: "Aug 2026", India: "U", China: "01SEP21", ROW: "C" },
  { month: "Sep 2026", India: "U", China: "01SEP21", ROW: "C" },
  { month: "Oct 2026", India: "01NOV13", China: "01OCT21", ROW: "01JAN25" },
  { month: "Nov 2026", India: "01NOV13", China: "01OCT21", ROW: "01APR25" },
  { month: "Dec 2026", India: "01NOV13", China: "01OCT21", ROW: "01APR25" },
  { month: "Jan 2027", India: "01MAR14", China: "01APR22", ROW: "01JAN26" },
];

// Recent pace of cutoff advancement, derived from the history above.
// EB-2 India: 01SEP13 (Jun 2026) -> 01MAR14 (Jan 2027) = 181 days over 7 months (~26/month).
//   Includes a 3-month Unavailable stretch and a single 4-month jump in Jan 2027,
//   so treat the pace as a rough average, not a trend.
// EB-2 China: 01SEP21 (Sep 2026) -> 01APR22 (Jan 2027) = 212 days over 4 months (~53/month),
//   driven by a single 6-month jump in Jan 2027 after three frozen months.
// ROW has no pace number: it was Current until Sep 2026, then 01JAN25 (Oct),
//   01APR25 (Nov-Dec), then 01JAN26 (Jan 2027).
export const RECENT_PACE_DAYS_PER_MONTH: Record<string, number | null> = {
  India: 26,
  China: 53,
  ROW: null,
};

const MONTHS: Record<string, number> = {
  JAN: 0, FEB: 1, MAR: 2, APR: 3, MAY: 4, JUN: 5,
  JUL: 6, AUG: 7, SEP: 8, OCT: 9, NOV: 10, DEC: 11,
};

/** Parse "01NOV13" -> Date. Returns null for "C"/"U"/invalid. */
export function parseBulletinDate(s: string): Date | null {
  if (s === "C" || s === "U") return null;
  const m = /^(\d{2})([A-Z]{3})(\d{2})$/.exec(s.trim());
  if (!m) return null;
  const day = Number(m[1]);
  const mon = MONTHS[m[2]];
  const yr = 2000 + Number(m[3]);
  if (mon === undefined || Number.isNaN(day)) return null;
  return new Date(yr, mon, day);
}

/** "01NOV13" -> "Nov 1, 2013" */
export function formatBulletinDate(s: string): string {
  if (s === "C") return "Current";
  if (s === "U") return "Unavailable";
  const d = parseBulletinDate(s);
  if (!d) return s;
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function monthsBetween(a: Date, b: Date): number {
  return (
    (b.getFullYear() - a.getFullYear()) * 12 +
    (b.getMonth() - a.getMonth()) +
    (b.getDate() - a.getDate()) / 30.44
  );
}

export function formatDuration(totalMonths: number): string {
  const m = Math.max(0, Math.round(totalMonths));
  const y = Math.floor(m / 12);
  const rem = m % 12;
  if (y === 0) return `${rem} month${rem === 1 ? "" : "s"}`;
  if (rem === 0) return `${y} year${y === 1 ? "" : "s"}`;
  return `${y} year${y === 1 ? "" : "s"} ${rem} month${rem === 1 ? "" : "s"}`;
}
