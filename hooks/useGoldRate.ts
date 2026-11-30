import { useCallback, useEffect, useSyncExternalStore } from 'react';
import { useMatches } from 'react-router';
import { newerRate, type GoldRate } from '@/lib/goldRate';

type State =
  | { status: 'loading' }
  | { status: 'ok'; rate: GoldRate }
  | { status: 'error'; rate: GoldRate | null };

// --- Shared browser store ----------------------------------------------------
// Every component that shows the rate reads this one store, so the hero, card, chip and
// tables change together. Only effects and browser events write to it, never the server.
interface Shared {
  rate: GoldRate | null;
  failed: boolean;
  refreshing: boolean;
}

const EMPTY: Shared = { rate: null, failed: false, refreshing: false };
let shared = EMPTY;
const listeners = new Set<() => void>();

function update(patch: Partial<Shared>) {
  shared = { ...shared, ...patch };
  listeners.forEach((listener) => listener());
}

const getSnapshot = () => shared;
// Also used while hydrating, so the first client render matches the server HTML.
const getServerSnapshot = () => EMPTY;

// --- Checking for a newer rate -----------------------------------------------
const CHECK_GAP_MS = 60 * 1000; // at most one automatic check a minute, however many components ask
let lastCheck = 0;
let pending: Promise<void> | null = null;

function check(force = false): Promise<void> {
  if (pending) return pending;
  if (!force && Date.now() - lastCheck < CHECK_GAP_MS) return Promise.resolve();
  lastCheck = Date.now();
  pending = fetch('/api/gold-rate', { cache: 'no-store' })
    .then((r) => {
      if (!r.ok) throw new Error(`gold rate ${r.status}`); // 429/503 → keep what we have / WhatsApp CTA
      return r.json() as Promise<GoldRate>;
    })
    .then(
      (rate) => update({ rate: newerRate(shared.rate, rate), failed: false }),
      () => update({ failed: true }),
    )
    .finally(() => {
      pending = null;
    });
  return pending;
}

const onReturn = () => {
  if (document.visibilityState === 'visible') void check();
};

// All components share one pair of page listeners. `pageshow` covers the back/forward cache.
function subscribe(listener: () => void) {
  if (listeners.size === 0) {
    document.addEventListener('visibilitychange', onReturn);
    window.addEventListener('pageshow', onReturn);
  }
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      document.removeEventListener('visibilitychange', onReturn);
      window.removeEventListener('pageshow', onReturn);
    }
  };
}

/**
 * The rate a server loader put in this page's data (home and gold-rate pages),
 * or null on pre-rendered pages. Identical on server and client, so hydration matches.
 */
export function useLoaderRate(): GoldRate | null {
  const matches = useMatches();
  for (const m of matches) {
    const rate = (m.loaderData as { rate?: GoldRate | null } | undefined)?.rate;
    if (rate?.gold?.k22?.price) return rate;
  }
  return null;
}

/**
 * Server-rendered pages show the loader's rate at once (it is in the HTML, readable without
 * JavaScript). Every page then checks for a newer rate when it opens and when the visitor
 * comes back to it; an older one never replaces it. `refresh()` checks straight away.
 */
export function useGoldRate(initial: GoldRate | null = null) {
  const { rate: checked, failed, refreshing } = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const rate = newerRate(initial, checked);

  useEffect(() => {
    void check();
  }, []);

  const refresh = useCallback(() => {
    update({ refreshing: true });
    void check(true).finally(() => update({ refreshing: false }));
  }, []);

  const state: State = failed ? { status: 'error', rate } : rate ? { status: 'ok', rate } : { status: 'loading' };
  return { ...state, refresh, refreshing };
}
