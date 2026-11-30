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

let shared: Shared = { rate: null, failed: false, refreshing: false };
const listeners = new Set<() => void>();

function update(patch: Partial<Shared>) {
  const next = { ...shared, ...patch };
  if (next.rate === shared.rate && next.failed === shared.failed && next.refreshing === shared.refreshing) return;
  shared = next;
  listeners.forEach((listener) => listener());
}

// Each value is read on its own, so a component only re-renders when one it uses changes.
const getFailed = () => shared.failed;
const getRefreshing = () => shared.refreshing;
const getServerFalse = () => false;

// --- Checking for a newer rate -----------------------------------------------
const CHECK_GAP_MS = 60 * 1000; // at most one automatic check a minute, however many components ask
const CHECK_TIMEOUT_MS = 8000; // longer than our server's own limit; a stuck check must not block later ones
let lastCheck = 0;
let pending: Promise<void> | null = null;

function check(force = false): Promise<void> {
  if (pending) return pending;
  if (!force && Date.now() - lastCheck < CHECK_GAP_MS) return Promise.resolve();
  lastCheck = Date.now();
  pending = fetch('/api/gold-rate', { cache: 'no-store', signal: AbortSignal.timeout(CHECK_TIMEOUT_MS) })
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
 * The current rate only, so the component doesn't re-render for refresh or error changes.
 *
 * Server-rendered pages show the loader's rate at once (it is in the HTML, readable without
 * JavaScript). Every page then checks for a newer rate when it opens and when the visitor
 * comes back to it; an older one never replaces it.
 */
export function useCurrentRate(initial: GoldRate | null = null): GoldRate | null {
  // newerRate() returns `initial` itself when a check finds nothing new, so that doesn't re-render.
  // The last argument is also used while hydrating, so the first render matches the server HTML.
  const rate = useSyncExternalStore(
    subscribe,
    () => newerRate(initial, shared.rate),
    () => initial,
  );

  useEffect(() => {
    void check();
  }, []);

  return rate;
}

/** Like useCurrentRate, plus the status and `refresh()`, which checks straight away. */
export function useGoldRate(initial: GoldRate | null = null) {
  const rate = useCurrentRate(initial);
  const failed = useSyncExternalStore(subscribe, getFailed, getServerFalse);
  const refreshing = useSyncExternalStore(subscribe, getRefreshing, getServerFalse);

  const refresh = useCallback(() => {
    update({ refreshing: true });
    void check(true).finally(() => update({ refreshing: false }));
  }, []);

  const state: State = failed ? { status: 'error', rate } : rate ? { status: 'ok', rate } : { status: 'loading' };
  return { ...state, refresh, refreshing };
}
