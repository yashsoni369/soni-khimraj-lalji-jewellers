// Server only: reads IBJA's published AM/PM rates.
//   1. ibjarates.com (the public page): today's table plus the 4 previous trading days
//   2. api.dharun.dev: backup for the latest rate, and the longer history. It republishes the
//      same IBJA rates as JSON, checked about every 2 hours.
// Both return the same RateDay rows, which must pass checkDay() and latestRate().
// `.js` extension: imported by server code that runs as native ESM.
import { todayInIndia, type GoldRate, type MetalPrice, type RateSession } from './goldRate.js';

const IBJA_URL = 'https://www.ibjarates.com/';
const BACKUP_URL = 'https://api.dharun.dev/v1/bullion/history';
const UPSTREAM_TIMEOUT_MS = 3000;
const BACKUP_DAYS = 25; // calendar days: enough for 11 trading days around holidays

/** One published rate. Gold per 10 g, silver per kg (INR). */
export interface RateDay {
  date: string;
  session: RateSession;
  k24: number;
  k22: number;
  k18: number;
  silver: number | null;
}

// --- Checks ------------------------------------------------------------------
const GOLD_24K = { min: 20_000, max: 500_000 };
const SILVER = { min: 20_000, max: 1_000_000 };
// Largest believable move from the previous trading day
const MAX_GOLD_MOVE = 0.15;
const MAX_SILVER_MOVE = 0.25;

const between = (v: number, min: number, max: number) => Number.isFinite(v) && v >= min && v <= max;
const move = (now: number, before: number) => Math.abs(now / before - 1);

/** The row if its date and prices make sense, otherwise null. A bad silver price only drops silver. */
export function checkDay(d: RateDay, today: string): RateDay | null {
  const parsed = new Date(`${d.date}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== d.date || d.date > today) return null;
  // IBJA works out the 916 and 750 rates from the 999 rate
  if (!between(d.k24, GOLD_24K.min, GOLD_24K.max)) return null;
  if (!between(d.k22 / d.k24, 0.9, 0.93) || !between(d.k18 / d.k24, 0.74, 0.76)) return null;
  return { ...d, silver: d.silver !== null && between(d.silver, SILVER.min, SILVER.max) ? d.silver : null };
}

/** One row per date, newest first: PM if published, otherwise AM. Earlier lists win ties. */
export function mergeDays(...lists: RateDay[][]): RateDay[] {
  const byDate = new Map<string, RateDay>();
  for (const day of lists.flat()) {
    const seen = byDate.get(day.date);
    if (!seen || day.session > seen.session) byDate.set(day.date, day);
  }
  return [...byDate.values()].sort((a, b) => (a.date < b.date ? 1 : -1));
}

// --- ibjarates.com -----------------------------------------------------------
const num = (s: string | undefined) => {
  const digits = (s ?? '').replace(/[,\s]/g, '');
  return /^\d+(\.\d+)?$/.test(digits) ? Number(digits) : NaN;
};
const numOrNull = (s: string | undefined) => {
  const n = num(s);
  return Number.isNaN(n) ? null : n;
};
const isoDate = (dmy: string) => dmy.trim().split('/').reverse().join('-');
const spanText = (html: string, id: string) => html.match(new RegExp(`id="${id}"[^>]*>([^<]*)<`))?.[1];

/** Last point of the page's 999 chart: the latest date that has a closing rate. */
function lastClose(html: string): { date: string; k24: number } | null {
  try {
    const value = html.match(/<input[^>]*id="HdnGold"[^>]*>/)?.[0].match(/value="([^"]*)"/)?.[1] ?? '';
    const chart = JSON.parse(value.replace(/&quot;/g, '"')) as { labels: string[]; purity999: number[] };
    return { date: isoDate(chart.labels.at(-1)!), k24: Number(chart.purity999.at(-1)) };
  } catch {
    return null;
  }
}

/** Rates on the IBJA page, newest first. Layouts: before noon or holiday, AM only, AM + PM. */
export function parseIbja(html: string, now = new Date()): RateDay[] {
  const today = todayInIndia(now);
  const rows: RateDay[] = [];

  // "Previous Dates Rate" tables: each row starts with a cell labelled AM or PM that holds the date.
  const rowPattern = /<tr[^>]*>\s*<td[^>]*data-label="(AM|PM)"[^>]*>\s*<strong>([^<]*)<\/strong>([\s\S]*?)<\/tr>/g;
  for (const [, session, date, cells] of html.matchAll(rowPattern)) {
    const cell = (label: string) => cells.match(new RegExp(`data-label="${label}"[^>]*>([^<]*)<`))?.[1];
    rows.push({
      date: isoDate(date),
      session: session as RateSession,
      k24: num(cell('Gold 999')),
      k22: num(cell('Gold 916')),
      k18: num(cell('Gold 750')),
      silver: numOrNull(cell('Silver 999')),
    });
  }
  const lastListed = rows.reduce((max, r) => (r.date > max ? r.date : max), '');

  // Today's table has no date of its own, so each session is dated below.
  const todayRow = (session: RateSession, date: string): RateDay => ({
    date,
    session,
    k24: num(spanText(html, `lblGold999_${session}`)),
    k22: num(spanText(html, `lblGold916_${session}`)),
    k18: num(spanText(html, `lblGold750_${session}`)),
    silver: numOrNull(spanText(html, `lblSilver999_${session}`)),
  });

  // PM: the chart has gained this closing rate, so use its date when the prices match.
  const close = lastClose(html);
  const pm = close && todayRow('PM', close.date);
  if (pm && pm.k24 === close.k24) {
    rows.push(pm, todayRow('AM', pm.date));
  } else {
    // AM only: the chart still ends on the previous trading day, so this is today's rate. Only
    // accept it when IBJA could have published it (weekday, after polling starts at 11:40 AM),
    // so a table left up past midnight never gets the next day's date.
    const india = new Date(now.getTime() + 5.5 * 60 * 60 * 1000);
    const isWeekday = india.getUTCDay() !== 0 && india.getUTCDay() !== 6;
    const pollingStarted = india.getUTCHours() * 60 + india.getUTCMinutes() >= 11 * 60 + 40;
    if (isWeekday && pollingStarted && today > lastListed) rows.push(todayRow('AM', today));
  }

  return mergeDays(rows.map((r) => checkDay(r, today)).filter((r) => r !== null));
}

async function get(url: string): Promise<Response> {
  const res = await fetch(url, { signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS) });
  if (!res.ok) throw new Error(`${new URL(url).host} ${res.status}`);
  return res;
}

// --- api.dharun.dev ----------------------------------------------------------
export interface BackupRow {
  date: string;
  session: string;
  rupees: number;
}

/** Joins the backup's one-list-per-purity answers into days, newest first. */
export function parseBackup(
  series: { k24: BackupRow[]; k22: BackupRow[]; k18: BackupRow[]; silver: BackupRow[] },
  now = new Date(),
): RateDay[] {
  const index = (list: BackupRow[]) => new Map(list.map((r) => [r.date + r.session, r.rupees]));
  const [k22, k18, silver] = [index(series.k22), index(series.k18), index(series.silver)];
  const today = todayInIndia(now);
  const rows = series.k24
    .filter((r) => r.session === 'AM' || r.session === 'PM')
    .map((r) => {
      const key = r.date + r.session;
      const day: RateDay = {
        date: r.date,
        session: r.session as RateSession,
        k24: r.rupees,
        k22: k22.get(key) ?? NaN,
        k18: k18.get(key) ?? NaN,
        silver: silver.get(key) ?? null,
      };
      return checkDay(day, today);
    });
  return mergeDays(rows.filter((r) => r !== null));
}

export async function fetchBackupDays(): Promise<RateDay[]> {
  const load = async (metal: string, purity: string) => {
    const res = await get(`${BACKUP_URL}?metal=${metal}&purity=${purity}&days=${BACKUP_DAYS}`);
    return ((await res.json()) as { data: { rates: BackupRow[] } }).data.rates;
  };
  const [k24, k22, k18, silver] = await Promise.all([
    load('gold', '999'),
    load('gold', '916'),
    load('gold', '750'),
    load('silver', '999').catch((): BackupRow[] => []),
  ]);
  const days = parseBackup({ k24, k22, k18, silver });
  if (!days.length) throw new Error('api.dharun.dev: no usable rates');
  return days;
}

// --- Latest rate -------------------------------------------------------------
export interface RateData {
  rate: GoldRate;
  /** the source's recent trading days, newest first */
  days: RateDay[];
}

/** The newest day as a GoldRate, with the change from the previous trading day. */
export function latestRate(days: RateDay[], via: string, now = new Date()): GoldRate {
  const [day, prev] = days;
  if (!day) throw new Error(`${via}: no usable rates`);
  if (prev && move(day.k24, prev.k24) > MAX_GOLD_MOVE) {
    throw new Error(`${via}: 24K moved too far (${prev.k24} to ${day.k24})`);
  }
  const price = (value: number, before?: number | null): MetalPrice => ({
    price: value,
    changePct: before ? (value / before - 1) * 100 : null,
  });
  const silverMovedTooFar = !!day.silver && !!prev?.silver && move(day.silver, prev.silver) > MAX_SILVER_MOVE;
  return {
    date: day.date,
    session: day.session,
    checkedAt: now.getTime(),
    gold: { k24: price(day.k24, prev?.k24), k22: price(day.k22, prev?.k22), k18: price(day.k18, prev?.k18) },
    silver: day.silver && !silverMovedTooFar ? price(day.silver, prev?.silver) : null,
    source: 'IBJA',
    via,
  };
}

/** IBJA's own page first; the backup only if that fails or its data doesn't pass the checks. */
export async function fetchRateData(): Promise<RateData> {
  try {
    const days = parseIbja(await (await get(IBJA_URL)).text());
    return { days, rate: latestRate(days, 'ibjarates.com') };
  } catch (err) {
    console.warn('[gold-rate] ibjarates.com failed, using the backup:', err instanceof Error ? err.message : err);
    const days = await fetchBackupDays();
    return { days, rate: latestRate(days, 'api.dharun.dev') };
  }
}
