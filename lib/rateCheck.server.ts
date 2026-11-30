// Scheduled rate check, served at POST /api/rate-check (app/routes/api.rate-check.ts) and called by
// Vercel Schedules (vercel.json `schedules`, path target) after each rate update on weekdays.
// Only requests with `Authorization: Bearer <CRON_SECRET>` get past the first line; everyone
// else gets 401. `.server` keeps it out of the browser bundle. Each run:
//   1. reads the rate source directly
//   2. reads the live site like a visitor (rate API + gold rate page HTML)
//   3. logs one `[rate-check]` line; a problem fails the run, so it shows in Schedules history
//   4. when today's rate is live and correct, pings IndexNow (production only)
// It only checks and reports; the site keeps reading rates on its own when someone visits.
import { timingSafeEqual } from 'node:crypto';
import { handleSchedule } from '@vercel/schedules';
import { formatInr, rateKey, todayInIndia, type GoldRate } from '../lib/goldRate.js';
import { fetchIbjaPage, type RateDay } from '../lib/goldRateSource.js';

const SITE = 'https://www.sonikhimrajlaljijewellers.com';
const RATE_PAGE = `${SITE}/gold-rate-today-ghatkopar`;
const INDEXNOW_KEY = 'fe23320e03524bf7ac7491b10dd2145c'; // public by design: public/<key>.txt
const INDEXNOW_URL = 'https://api.indexnow.org/indexnow';
const LATE_MS = 2 * 60 * 60 * 1000;
const TIMEOUT_MS = 10_000;

export type Result = 'ok' | 'holiday' | 'no-new-rate' | 'behind' | 'mismatch' | 'site-down' | 'source-down';
const PROBLEMS: Result[] = ['behind', 'mismatch', 'site-down', 'source-down'];

export interface Outcome {
  result: Result;
  detail: string;
  /** the rate date both sides agree on, when they do */
  date?: string;
}

/** Compares the source's newest day with what the site shows. No network: easy to test. */
export function decide(
  source: { days: RateDay[]; holiday: string | null } | null,
  site: { rate: GoldRate | null; pageHtml: string | null },
  now = new Date(),
): Outcome {
  if (!source || !source.days.length) return { result: 'source-down', detail: 'source page could not be read or parsed' };
  if (!site.rate || !site.pageHtml) return { result: 'site-down', detail: 'site rate API or page did not load' };
  const want = source.days[0];
  const have = site.rate;
  const wantKey = rateKey(want);
  const haveKey = rateKey({ date: have.date, session: have.session ?? 'AM' });
  const label = `source ${wantKey}, site ${have.date}${have.session ?? '?'}`;

  if (haveKey < wantKey) return { result: 'behind', detail: label };
  if (haveKey > wantKey) return { result: 'mismatch', detail: `site is ahead of the source (${label})` };

  const diffs: string[] = [];
  const cmp = (name: string, a: number | null | undefined, b: number | null | undefined) => {
    if (a != null && b != null && a !== b) diffs.push(`${name} ${b} vs ${a}`);
  };
  cmp('24K', want.k24, have.gold.k24.price);
  cmp('22K', want.k22, have.gold.k22.price);
  cmp('18K', want.k18, have.gold.k18.price);
  cmp('silver', want.silver, have.silver?.price);
  if (diffs.length) return { result: 'mismatch', detail: `${label}: ${diffs.join(', ')}` };

  // What visitors (and crawlers) get in the HTML, not just the API.
  const inPage = site.pageHtml.includes(formatInr(want.k22)) && site.pageHtml.includes(`dateTime="${want.date}"`);
  if (!inPage) return { result: 'mismatch', detail: `${label}: API matches, gold rate page does not` };

  const today = todayInIndia(now);
  if (want.date === today) return { result: 'ok', detail: label, date: want.date };
  if (source.holiday === today) return { result: 'holiday', detail: label, date: want.date };
  return { result: 'no-new-rate', detail: label, date: want.date };
}

const get = (url: string, fetchFn: typeof fetch) =>
  fetchFn(url, { headers: { 'cache-control': 'no-cache' }, signal: AbortSignal.timeout(TIMEOUT_MS) }).then((r) => {
    if (!r.ok) throw new Error(`${url} ${r.status}`);
    return r;
  });

export interface Deps {
  fetchFn?: typeof fetch;
  readSource?: () => Promise<{ days: RateDay[]; holiday: string | null }>;
  now?: () => Date;
  production?: boolean;
  log?: (level: 'info' | 'warn' | 'error', line: string) => void;
}

/** One run. Returns the outcome; the handler throws on a problem so the run shows as failed. */
export async function runCheck(name: string, scheduledAt: Date, deps: Deps = {}): Promise<Outcome & { pinged: boolean }> {
  const fetchFn = deps.fetchFn ?? fetch;
  const now = deps.now?.() ?? new Date();
  const log = deps.log ?? ((level, line) => console[level](line));
  const production = deps.production ?? process.env.VERCEL_ENV === 'production';

  if (now.getTime() - scheduledAt.getTime() > LATE_MS) {
    log('info', `[rate-check] ${name} skipped (late): scheduled ${scheduledAt.toISOString()}`);
    return { result: 'no-new-rate', detail: 'skipped (late)', pinged: false };
  }

  const [source, rate, pageHtml] = await Promise.all([
    (deps.readSource ?? fetchIbjaPage)().catch(() => null),
    get(`${SITE}/api/gold-rate`, fetchFn).then((r) => r.json() as Promise<GoldRate>).catch(() => null),
    get(RATE_PAGE, fetchFn).then((r) => r.text()).catch(() => null),
  ]);
  const outcome = decide(source, { rate, pageHtml }, now);
  const problem = PROBLEMS.includes(outcome.result);
  log(problem ? 'error' : 'info', `[rate-check] ${name} ${outcome.result}: ${outcome.detail}`);

  // Only when today's new rate is live and correct, and never from a preview.
  let pinged = false;
  if (outcome.result === 'ok' && production) {
    try {
      const res = await fetchFn(INDEXNOW_URL, {
        method: 'POST',
        headers: { 'content-type': 'application/json; charset=utf-8' },
        body: JSON.stringify({
          host: new URL(SITE).host,
          key: INDEXNOW_KEY,
          keyLocation: `${SITE}/${INDEXNOW_KEY}.txt`,
          urlList: [RATE_PAGE, `${SITE}/`],
        }),
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      pinged = res.ok;
      log(res.ok ? 'info' : 'warn', `[rate-check] ${name} indexnow ${res.status}`);
    } catch (err) {
      log('warn', `[rate-check] ${name} indexnow failed: ${err instanceof Error ? err.message : err}`);
    }
  }
  return { ...outcome, pinged };
}

const runScheduled = handleSchedule(async (metadata) => {
  const outcome = await runCheck(metadata.name, metadata.scheduledAt);
  if (PROBLEMS.includes(outcome.result)) throw new Error(`rate check ${outcome.result}: ${outcome.detail}`);
});

const HEADERS = { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' };
const reply = (status: number, text: string) => new Response(text, { status, headers: HEADERS });

/** Constant-time compare, so the secret can't be guessed from response timing. */
function sameSecret(given: string, secret: string): boolean {
  const a = Buffer.from(given);
  const b = Buffer.from(`Bearer ${secret}`);
  return a.length === b.length && timingSafeEqual(a, b);
}

/** Route handler. Fails closed: with no CRON_SECRET configured, nothing can run. */
export async function handleRateCheck(request: Request, secret = process.env.CRON_SECRET): Promise<Response> {
  if (!secret || !sameSecret(request.headers.get('authorization') ?? '', secret)) return reply(401, 'Unauthorized');
  if (request.method !== 'POST') return reply(405, 'Method Not Allowed');
  try {
    // A problem throws inside, so the run is recorded as failed (500) in Schedules history.
    const res = await runScheduled(request);
    return reply(res.status, res.status === 200 ? 'ok' : 'not a schedule run');
  } catch {
    return reply(500, 'check failed');
  }
}
