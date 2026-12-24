// /gold-rate-today-ghatkopar – server-rendered on request so the IBJA rate is in the HTML.
import type { Route } from './+types/gold-rate';
import { ServicePage } from '../../components/ServicePage';
import { GoldRateEstimator } from '../../components/GoldRateEstimator';
import { GoldRateTables } from '../../components/GoldRateTables';
import { PAGE_CONTENT } from '../../content/pages';
import { todayInIndia } from '../../lib/goldRate';
import { getGoldRateOrNull } from '../../lib/goldRateCache';
import { SSR_PAGE_CACHE } from '../../lib/pageCache';
import { metaFor, routeByKey } from '../../lib/routes';
import { heroPreload } from '../../components/site/pageHeroes';
import { pageJsonLd } from '../../lib/structuredData';

const route = routeByKey('gold_rate');

// `today` is rendered on the server and used for the first browser render, so both match.
export const loader = async () => ({ rate: await getGoldRateOrNull(), today: todayInIndia() });

export const headers: Route.HeadersFunction = () => ({ 'Cache-Control': SSR_PAGE_CACHE });

export const meta: Route.MetaFunction = ({ loaderData }) => {
  // No date or prices in the title/description: Google recrawls rarely and a dated copy looks stale
  const rate = loaderData?.rate;
  return metaFor(route, pageJsonLd(route, { dateModified: rate?.date }));
};

// LCP image: the hero photo behind the rate card.
export const links: Route.LinksFunction = () => heroPreload('gold_rate');

export default function GoldRate({ loaderData }: Route.ComponentProps) {
  const content = PAGE_CONTENT.gold_rate;
  return (
    <ServicePage
      content={content}
      afterHero={
        content.rateTables && (
          <>
            <GoldRateTables copy={content.rateTables} rate={loaderData.rate} today={loaderData.today} />
            <GoldRateEstimator rate={loaderData.rate} />
          </>
        )
      }
    />
  );
}
