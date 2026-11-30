// /gold-dream-scheme – pre-rendered at build time. The page keeps the standard service hero, FAQ
// and closing sections; its body is the scheme rules, the scheme card and the calculator.
import type { Route } from './+types/gold-dream-scheme';
import { ServicePage } from '../../components/ServicePage';
import { SchemeBody } from '../../components/scheme/SchemeBody';
import { PAGE_CONTENT } from '../../content/pages';
import { todayInIndia } from '../../lib/goldRate';
import { metaFor, routeByKey } from '../../lib/routes';
import { heroPreload } from '../../components/site/pageHeroes';
import { pageJsonLd } from '../../lib/structuredData';

const route = routeByKey('gold_dream_scheme');

// Runs when the page is pre-rendered; the browser then switches the card to its own month.
export const loader = () => ({ today: todayInIndia() });

export const meta: Route.MetaFunction = () => metaFor(route, pageJsonLd(route));

// The handwriting on the card: only the characters it uses, so the font is a few KB.
const HAND_CHARS = encodeURIComponent('0123456789/₹,+-BonusGDYurame');

export const links: Route.LinksFunction = () => [
  ...heroPreload('gold_dream_scheme'),
  { rel: 'stylesheet', href: `https://fonts.googleapis.com/css2?family=Kalam&text=${HAND_CHARS}&display=swap` },
];

export default function GoldDreamScheme({ loaderData }: Route.ComponentProps) {
  const content = PAGE_CONTENT.gold_dream_scheme;
  return <ServicePage content={content} body={<SchemeBody content={content} loaderToday={loaderData.today} />} />;
}
