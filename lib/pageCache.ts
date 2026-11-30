// Cache-Control for server-rendered pages. Browsers always re-check (max-age=0); the CDN
// serves a copy for 1 min. No stale-while-revalidate on purpose: after a quiet spell, the next
// visitor or crawler (e.g. Googlebot) waits for a fresh render instead of getting an old rate.
// Query strings (?utm_...) are separate cache entries; each miss costs one render, and each
// server instance still checks the rate at most every 10 min (lib/goldRateCache.ts).
export const SSR_PAGE_CACHE = 'public, max-age=0, s-maxage=60';
export const NOT_FOUND_CACHE = 'public, max-age=0, s-maxage=3600';
