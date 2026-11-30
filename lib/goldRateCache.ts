// Server-side IBJA rate cache, shared by the /api/gold-rate handler, the page loaders
// (home, gold-rate page) and the sitemap. Per server instance, with no scheduled job:
//   - the first request more than 10 minutes after the last check triggers the next one
//   - concurrent misses share one in-flight upstream fetch
//   - upstream down or bad data → the last good data is served, and retried after a short wait
//   - an older rate never replaces a newer one (e.g. when the backup is behind IBJA)
// `.js` extension: imported by server code that runs as native ESM.
import { rateKey, type GoldHistoryDay, type GoldRate } from './goldRate.js';
import { fetchBackupDays, fetchRateData, mergeDays } from './goldRateSource.js';

const RATE_TTL_MS = 10 * 60 * 1000;
const HISTORY_TTL_MS = 6 * 60 * 60 * 1000; // past days don't change; recent ones come with the rate
const RETRY_MS = 60 * 1000;
const RETRY_EMPTY_MS = 15 * 1000; // nothing to serve yet, so try again sooner
const HISTORY_DAYS = 11; // 10 shown + 1 for the last row's change

function cachedLoader<T>(
  load: () => Promise<T>,
  ttlMs: number,
  isOlder: (next: T, current: T) => boolean = () => false,
): () => Promise<T> {
  let value: T | null = null;
  let nextCheck = 0;
  let inflight: Promise<void> | null = null;

  return async () => {
    if (Date.now() >= nextCheck) {
      inflight ??= load()
        .then(
          (next) => {
            if (value === null || !isOlder(next, value)) value = next;
            nextCheck = Date.now() + ttlMs;
          },
          (err: unknown) => {
            console.error('[gold-rate] refresh failed:', err instanceof Error ? err.message : err);
            nextCheck = Date.now() + (value === null ? RETRY_EMPTY_MS : RETRY_MS);
          },
        )
        .finally(() => {
          inflight = null;
        });
      await inflight;
    }
    if (value === null) throw new Error('gold rate unavailable');
    return value;
  };
}

const getRateData = cachedLoader(
  fetchRateData,
  RATE_TTL_MS,
  (next, current) => rateKey(next.rate) < rateKey(current.rate),
);
const getBackupDays = cachedLoader(fetchBackupDays, HISTORY_TTL_MS);

export const getGoldRate = async (): Promise<GoldRate> => (await getRateData()).rate;

/** For page loaders: never throws, so a rate failure never breaks the page. */
export const getGoldRateOrNull = () => getGoldRate().catch(() => null);

/**
 * The last trading days, newest first: the rate source's own recent days, then the backup's
 * older ones. For page loaders: never throws.
 */
export async function getGoldHistoryOrNull(): Promise<GoldHistoryDay[] | null> {
  const [recent, older] = await Promise.all([
    getRateData().then((d) => d.days).catch(() => []),
    getBackupDays().catch(() => []),
  ]);
  const days = mergeDays(recent, older).slice(0, HISTORY_DAYS);
  return days.length ? days.map(({ date, k24, k22, k18 }) => ({ date, k24, k22, k18 })) : null;
}
