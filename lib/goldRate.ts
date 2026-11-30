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

/** The later-published rate; for the same one, the copy our server checked last. */
export function newerRate(a: GoldRate | null, b: GoldRate | null): GoldRate | null {
  if (!a || !b) return a ?? b;
  if (rateKey(a) !== rateKey(b)) return rateKey(a) > rateKey(b) ? a : b;
  return b.checkedAt > a.checkedAt ? b : a;
}

/** History with the current rate as its newest row, so the table always agrees with the card. */
export function historyWithRate(history: GoldHistoryDay[], rate: GoldRate | null): GoldHistoryDay[] {
  if (!rate || (history.length > 0 && rate.date < history[0].date)) return history;
  const { k24, k22, k18 } = rate.gold;
  const row = { date: rate.date, k24: k24.price, k22: k22.price, k18: k18.price };
  return [row, ...history.filter((d) => d.date !== rate.date)];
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
