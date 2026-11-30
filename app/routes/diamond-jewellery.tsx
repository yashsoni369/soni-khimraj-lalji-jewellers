// /diamond-jewellery-ghatkopar – pre-rendered at build time. The page keeps the standard service
// hero, FAQ and closing sections; its body is the comparison, the certificate, carat sizes and the counter.
import type { Route } from './+types/diamond-jewellery';
import { ServicePage } from '../../components/ServicePage';
import { DiamondBody } from '../../components/diamond/DiamondBody';
import { PAGE_CONTENT } from '../../content/pages';
import { metaFor, routeByKey } from '../../lib/routes';
import { heroPreload } from '../../components/site/pageHeroes';
import { pageJsonLd } from '../../lib/structuredData';

const route = routeByKey('diamond_jewellery');

export const meta: Route.MetaFunction = () => metaFor(route, pageJsonLd(route));

export const links: Route.LinksFunction = () => heroPreload('diamond_jewellery');

export default function DiamondJewellery() {
  const content = PAGE_CONTENT.diamond_jewellery;
  return <ServicePage content={content} body={<DiamondBody content={content} />} />;
}
