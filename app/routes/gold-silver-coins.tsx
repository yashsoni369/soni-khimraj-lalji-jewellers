// /gold-silver-coins-ghatkopar – server-rendered on request (like the gold rate page) so today's coin
// prices are in the HTML; the CDN caches it for 60 s. The browser then keeps the prices fresh.
import type { Route } from './+types/gold-silver-coins';
import { ServicePage } from '../../components/ServicePage';
import { CoinsBody } from '../../components/coins/CoinsBody';
import { CoinPriceBox } from '../../components/coins/CoinPriceBox';
import { PAGE_CONTENT } from '../../content/pages';
import { todayInIndia } from '../../lib/goldRate';
import { getGoldRateOrNull } from '../../lib/goldRateCache';
import { SSR_PAGE_CACHE } from '../../lib/pageCache';
import { metaFor, routeByKey } from '../../lib/routes';
import { heroPreload } from '../../components/site/pageHeroes';
import { pageJsonLd } from '../../lib/structuredData';

const route = routeByKey('gold_silver_coins');

export const loader = async () => ({ rate: await getGoldRateOrNull(), today: todayInIndia() });

export const headers: Route.HeadersFunction = () => ({ 'Cache-Control': SSR_PAGE_CACHE });

export const meta: Route.MetaFunction = () => metaFor(route, pageJsonLd(route));

export const links: Route.LinksFunction = () => heroPreload('gold_silver_coins');

export default function GoldSilverCoins() {
  const content = PAGE_CONTENT.gold_silver_coins;
  return (
    <ServicePage
      content={content}
      heroExtra={<CoinPriceBox weights={content.coins!.weights.gold} hi={content.coins!.heroHi} />}
      body={<CoinsBody content={content} />}
    />
  );
}
