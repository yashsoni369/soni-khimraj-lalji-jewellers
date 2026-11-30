// IBJA benchmark gold & silver rates: shapes and helpers shared by server and browser.
// Fetching is server-only (lib/goldRateSource.ts). To switch to IBJA's official paid API,
// replace fetchRateData() there; the UI only depends on the GoldRate shape.

/** IBJA publishes an opening (AM, around noon) and a closing (PM, evening) rate. */
export type RateSession = 'AM' | 'PM';

export interface MetalPrice {
  /** INR */
  price: number;
  /** % change vs the previous trading day, if known */
  changePct: number | null;
}

export interface GoldRate {
  /** ISO date (YYYY-MM-DD) the rate applies to */
  date: string;
  session: RateSession;
  /** when our server read this rate from the source (ms since epoch) */
  checkedAt: number;
  /** per 10 grams */
  gold: { k24: MetalPrice; k22: MetalPrice; k18: MetalPrice };
  /** per kilogram */
  silver: MetalPrice | null;
  /** up to 5 published days including this rate's, newest first (the today + last 4 days table) */
  recent: GoldHistoryDay[];
  /** the date IBJA's page marked as a holiday, if it did when checked; it only counts on that date */
  holiday: string | null;
  source: 'IBJA';
  via: string;
}

/** One trading day of IBJA gold rates, per 10 grams. */
export interface GoldHistoryDay {
  date: string;
  k24: number;
  k22: number;
  k18: number;
}

/** Sorts rates by when IBJA published them ("2026-11-27PM" > "2026-11-27AM"). */
export const rateKey = (r: Pick<GoldRate, 'date' | 'session'>) => r.date + r.session;

const withoutCheckTime = (r: GoldRate) => JSON.stringify({ ...r, checkedAt: 0 });

/**
 * The later-published rate; for the same one, the copy our server checked last. If only the
 * check time differs, `a` itself is returned, so React has nothing to re-render.
 */
export function newerRate(a: GoldRate | null, b: GoldRate | null): GoldRate | null {
  if (!a || !b) return a ?? b;
  if (a === b || withoutCheckTime(a) === withoutCheckTime(b)) return a;
  if (rateKey(a) !== rateKey(b)) return rateKey(a) > rateKey(b) ? a : b;
  return b.checkedAt > a.checkedAt ? b : a;
}

export const PAST_DAYS = 4;

export interface RecentDays {
  today: string;
  /** today's published rate, or null when there is none (never an older day's prices) */
  todayRate: GoldHistoryDay | null;
  /** no rate is due today: a weekend, or a holiday marked by IBJA */
  closed: boolean;
  /** published days before today, newest first (may hold one more than PAST_DAYS, for its change) */
  past: GoldHistoryDay[];
}

/** Splits the rate's recent days into today and the days before it. */
export function todayAndPast(rate: GoldRate, indiaToday: string): RecentDays {
  // A visitor's clock can be behind; a published rate's date is never in the future.
  const today = rate.date > indiaToday ? rate.date : indiaToday;
  const weekday = new Date(`${today}T00:00:00Z`).getUTCDay();
  return {
    today,
    todayRate: rate.recent.find((d) => d.date === today) ?? null,
    closed: weekday === 0 || weekday === 6 || rate.holiday === today,
    past: rate.recent.filter((d) => d.date < today),
  };
}

/** Today's date in India (YYYY-MM-DD), the calendar IBJA publishes on. */
export function todayInIndia(now = new Date()): string {
  return new Date(now.getTime() + 5.5 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

/** "20 Nov" from an ISO date (UTC, so server and client agree). */
export const formatDayMonth = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', timeZone: 'UTC' });

const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });
export const formatInr = (n: number) => inr.format(n);

export const formatRateDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
