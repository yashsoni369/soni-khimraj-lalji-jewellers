// Server-side IBJA rate cache, shared by the /api/gold-rate handler, the page loaders
// (home, gold-rate page) and the sitemap. Per server instance, with no scheduled job:
//   - the first request more than 10 minutes after the last check triggers the next one
//   - concurrent requests share one check
//   - upstream down or bad data -> the last good data is served, and retried after a short wait
//   - an older rate never replaces a newer one (e.g. when the backup is behind IBJA)
// Memory only saves requests; it isn't storage. A new instance starts empty and checks again.
// `.js` extension: imported by server code that runs as native ESM.
import { rateKey, type GoldRate } from './goldRate.js';
import { fetchRateData, mergeDays, RECENT_DAYS, toRecent, type RateData } from './goldRateSource.js';

const CHECK_MS = 10 * 60 * 1000;
const RETRY_MS = 60 * 1000;
const RETRY_EMPTY_MS = 15 * 1000; // nothing to serve yet, so try again sooner

let current: RateData | null = null;
let nextCheck = 0;
let inflight: Promise<void> | null = null;

/** Keeps the newer rate, and the newest days from both (the new check wins for the same rate). */
export function mergeRateData(next: RateData, saved: RateData | null): RateData {
  if (!saved) return next;
  const days = mergeDays(next.days, saved.days).slice(0, RECENT_DAYS);
  const { rate } = rateKey(next.rate) < rateKey(saved.rate) ? saved : next;
  return { days, rate: { ...rate, recent: toRecent(days) } };
}

async function refresh() {
  try {
    current = mergeRateData(await fetchRateData(), current);
    nextCheck = Date.now() + CHECK_MS;
  } catch (err) {
    console.error('[gold-rate] refresh failed:', err instanceof Error ? err.message : err);
    nextCheck = Date.now() + (current ? RETRY_MS : RETRY_EMPTY_MS);
  } finally {
    inflight = null;
  }
}

export async function getGoldRate(): Promise<GoldRate> {
  if (Date.now() >= nextCheck) await (inflight ??= refresh());
  if (!current) throw new Error('gold rate unavailable');
  return current.rate;
}

/** For page loaders: never throws, so a rate failure never breaks the page. */
export const getGoldRateOrNull = () => getGoldRate().catch(() => null);
