// /gemstones - pre-rendered at build time (react-router.config.ts prerender).
import type { Route } from './+types/gemstones';
import { GemstonesPage } from '../../components/pages/GemstonesPage';
import { GEM_BOX } from '../../components/gemstones/GemFinder';
import { metaFor, routeByKey } from '../../lib/routes';
import { pageJsonLd } from '../../lib/structuredData';

const route = routeByKey('gemstones');

export const meta: Route.MetaFunction = () => metaFor(route, pageJsonLd(route));

// The tag's handwriting: only the letters it uses, so the font is a few KB.
const HAND_CHARS = encodeURIComponent('ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz·');

// LCP image: the navratna box photo in the hero.
export const links: Route.LinksFunction = () => [
  { rel: 'stylesheet', href: `https://fonts.googleapis.com/css2?family=Kalam:wght@700&text=${HAND_CHARS}&display=swap` },
  { rel: 'preload', as: 'image', type: 'image/webp', href: GEM_BOX.src, imageSrcSet: GEM_BOX.srcSet, imageSizes: GEM_BOX.sizes, fetchPriority: 'high' },
];

export default function Gemstones() {
  return <GemstonesPage />;
}
