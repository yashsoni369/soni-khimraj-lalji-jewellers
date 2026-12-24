// Single source of truth for every URL on the site. Used by app/routes.ts, the
// sitemap (app/routes/sitemap.ts) and
// per-route <head> tags (metaFor, used by each route module's `meta` export).

export const SITE_URL = 'https://www.sonikhimrajlaljijewellers.com';

export type PageType =
  | 'home'
  | 'gold_rate'
  | 'bridal'
  | 'old_gold_exchange'
  | 'silver'
  | 'gold_dream_scheme'
  | 'our_story'
  | 'collections'
  | 'gemstones'
  | 'gold_silver_coins'
  | 'diamond_jewellery'
  | 'jewellery_repair'
  | 'piercing'
  | 'not_found';

export interface SiteRoute {
  key: PageType;
  path: string;
  /** <title>, ~60 chars */
  title: string;
  /** meta description, ~155 chars */
  description: string;
  /** Short name for breadcrumbs and nav */
  name: string;
  /** false = noindex, left out of the sitemap and nav */
  indexable: boolean;
  /** Date the page content last really changed (sitemap <lastmod>). Bump it when you edit the page. */
  updated: string;
}

export const ROUTES: SiteRoute[] = [
  {
    key: 'home',
    path: '/',
    title: 'Jewellers in Ghatkopar West, Mumbai | Soni Khimraj Lalji',
    description:
      'BIS hallmarked 916 gold, diamond, silver & bridal jewellery in Ghatkopar West, Mumbai since 1990. Open every day, Thursday too, near Ghatkopar station.',
    name: 'Home',
    indexable: true,
    updated: '2026-12-24',
  },
  {
    key: 'gold_rate',
    path: '/gold-rate-today-ghatkopar',
    title: 'Gold Rate Today in Ghatkopar, Mumbai: 22K 916, 24K, 18K',
    description:
      "Today's market gold rate for 24K (999), 22K (916) and 18K (750) per 10 grams, plus silver per kg. Get our Ghatkopar West shop rate on WhatsApp.",
    name: 'Gold Rate Today',
    indexable: true,
    updated: '2026-11-30',
  },
  {
    key: 'bridal',
    path: '/bridal-jewellery',
    title: 'Bridal Jewellery in Ghatkopar West, Mumbai | Soni Khimraj Lalji',
    description:
      'Bridal Kundan, Polki & temple jewellery sets, BIS hallmarked gold necklaces, mangalsutras and custom bridal jewellery in Ghatkopar West. Book a relaxed visit with your family.',
    name: 'Bridal Jewellery',
    indexable: true,
    updated: '2026-11-30',
  },
  {
    key: 'old_gold_exchange',
    path: '/old-gold-exchange',
    title: 'Old Gold Exchange & Cash for Gold in Ghatkopar West',
    description:
      'Sell old gold or exchange it for new jewellery in Ghatkopar West. Purity tested in front of you by a Govt. approved gold valuer. Photo ID needed.',
    name: 'Old Gold Exchange',
    indexable: true,
    updated: '2026-11-30',
  },
  {
    key: 'silver',
    path: '/silver-jewellery',
    title: 'Silver Jewellery & Articles Shop in Ghatkopar West, Mumbai',
    description:
      'Silver jewellery shop in Ghatkopar West: jewellery, gift articles & pooja items on Jivdaya Lane. Open daily 10 AM–9:30 PM. Get our silver catalogue on WhatsApp.',
    name: 'Silver Jewellery',
    indexable: true,
    updated: '2026-11-30',
  },
  {
    key: 'gold_dream_scheme',
    path: '/gold-dream-scheme',
    title: 'Gold Dream Scheme – Monthly Gold Savings | Soni Khimraj Lalji',
    description:
      'Pay a fixed amount for 12 months and we add 2 months as a bonus, for gold or diamond jewellery. From ₹500 a month at Jivdaya Lane, Ghatkopar West.',
    name: 'Gold Dream Scheme',
    indexable: true,
    updated: '2026-11-30',
  },
  {
    key: 'our_story',
    path: '/our-story',
    title: 'Our Story – Family Jewellers in Ghatkopar West | Soni Khimraj Lalji',
    description:
      'Meet Mr. Soni, the family jeweller on Jivdaya Lane, Ghatkopar West since 1990. BIS hallmarked gold, tested and weighed in front of you. WhatsApp us.',
    name: 'Our Story',
    indexable: true,
    updated: '2026-11-30',
  },
  {
    key: 'collections',
    path: '/collections',
    title: 'Gold & Diamond Jewellery Designs in Ghatkopar | Soni Khimraj Lalji',
    description:
      'Browse necklaces, bangles, earrings, rings, mangalsutras and chains from our Jivdaya Lane shop, Ghatkopar West. BIS hallmarked gold. Ask for photos on WhatsApp.',
    name: 'Collections',
    indexable: true,
    updated: '2026-11-08',
  },
  {
    key: 'gemstones',
    path: '/gemstones',
    title: 'Rashi Gemstones in Ghatkopar | Soni Khimraj Lalji',
    description:
      'Natural, lab-certified rashi gemstones and navratna at Jivdaya Lane, Ghatkopar West, set in rings and pendants in BIS hallmarked gold or silver.',
    name: 'Gemstones',
    indexable: true,
    updated: '2026-11-30',
  },
  {
    key: 'gold_silver_coins',
    path: '/gold-silver-coins-ghatkopar',
    title: 'Gold & Silver Coins in Ghatkopar | MMTC-PAMP',
    description:
      "MMTC-PAMP gold and silver coins and our own coins at Jivdaya Lane, Ghatkopar West. Ask today's price on WhatsApp. Open every day, Thursday too.",
    name: 'Gold & Silver Coins',
    indexable: true,
    updated: '2026-11-30',
  },
  {
    key: 'diamond_jewellery',
    path: '/diamond-jewellery-ghatkopar',
    title: 'Diamond & Laboratory-Grown Diamond Jewellery in Ghatkopar',
    description:
      'Certified natural and laboratory-grown diamond rings, earrings and mangalsutras in BIS hallmarked gold, plus Kisna diamond jewellery. Jivdaya Lane, Ghatkopar West.',
    name: 'Diamond Jewellery',
    indexable: true,
    updated: '2026-11-30',
  },
  {
    key: 'jewellery_repair',
    path: '/jewellery-repair-ghatkopar',
    title: 'Jewellery Repair & Custom Jewellery in Ghatkopar',
    description:
      'Gold and silver jewellery repair, soldering, ring resizing, polishing, custom designs and old jewellery redesign at Jivdaya Lane, Ghatkopar West.',
    name: 'Repair & Custom',
    indexable: true,
    updated: '2026-11-30',
  },
  {
    key: 'piercing',
    path: '/ear-nose-piercing-ghatkopar',
    title: 'Ear & Nose Piercing in Ghatkopar West | Soni Khimraj Lalji',
    description:
      'Ear and nose piercing by hand with a needle on Jivdaya Lane, Ghatkopar West. Free when you buy the stud. Babies, children and adults, any day, no booking.',
    name: 'Ear & Nose Piercing',
    indexable: true,
    updated: '2026-12-24',
  },
];

export const NOT_FOUND_ROUTE: SiteRoute = {
  key: 'not_found',
  path: '/404',
  title: 'Page not found | Soni Khimraj Lalji Jewellers',
  description: 'This page does not exist. Visit our homepage for jewellery, gold rates and our Ghatkopar West shop address.',
  name: 'Page not found',
  indexable: false,
  updated: '2026-11-08',
};

const normalise = (pathname: string) => (pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname);

export function routeFor(pathname: string): SiteRoute {
  const p = normalise(pathname);
  return ROUTES.find((r) => r.path === p) ?? NOT_FOUND_ROUTE;
}

export function routeByKey(key: PageType): SiteRoute {
  return ROUTES.find((r) => r.key === key) ?? NOT_FOUND_ROUTE;
}

export function pageTypeFor(pathname: string): PageType {
  return routeFor(pathname).key;
}

export const canonicalUrl = (route: SiteRoute) => `${SITE_URL}${route.path === '/' ? '/' : route.path}`;

const ROBOTS_INDEX = 'index, follow, max-image-preview:large';
const ROBOTS_NOINDEX = 'noindex, follow';

/**
 * <head> tags for a route, in React Router `meta` descriptor format. Site-wide tags
 * (og:type, og:image, twitter:card, icons, global JSON-LD) live in app/root.tsx.
 */
export function metaFor(route: SiteRoute, jsonLd: Record<string, unknown> | null) {
  const url = canonicalUrl(route);
  const notFound = route.key === 'not_found';
  return [
    { title: route.title },
    { name: 'description', content: route.description },
    ...(notFound ? [] : [{ tagName: 'link', rel: 'canonical', href: url }]),
    { name: 'robots', content: route.indexable ? ROBOTS_INDEX : ROBOTS_NOINDEX },
    { property: 'og:url', content: url },
    { property: 'og:title', content: route.title },
    { property: 'og:description', content: route.description },
    { name: 'twitter:title', content: route.title },
    { name: 'twitter:description', content: route.description },
    ...(jsonLd ? [{ 'script:ld+json': jsonLd }] : []),
  ];
}
