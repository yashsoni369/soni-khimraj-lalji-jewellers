// /jewellery-repair-ghatkopar – pre-rendered at build time. The page keeps the standard service hero,
// FAQ and closing sections; its body is the problem picker, the repair slip, the ring sizer and redesign.
import type { Route } from './+types/jewellery-repair';
import { ServicePage } from '../../components/ServicePage';
import { RepairBody } from '../../components/repair/RepairBody';
import { Hi } from '../../components/site/Hi';
import { PAGE_CONTENT } from '../../content/pages';
import { metaFor, routeByKey } from '../../lib/routes';
import { heroPreload } from '../../components/site/pageHeroes';
import { pageJsonLd } from '../../lib/structuredData';

const route = routeByKey('jewellery_repair');

export const meta: Route.MetaFunction = () => metaFor(route, pageJsonLd(route));

// The handwriting on the repair slip: only the characters it uses, so the font is a few KB.
const HAND_CHARS = encodeURIComponent('0123456789.+-—,gKSolderinkTdyaphmRShaKSoni2 ');

export const links: Route.LinksFunction = () => [
  ...heroPreload('jewellery_repair'),
  { rel: 'stylesheet', href: `https://fonts.googleapis.com/css2?family=Kalam:wght@700&text=${HAND_CHARS}&display=swap` },
];

export default function JewelleryRepair() {
  const content = PAGE_CONTENT.jewellery_repair;
  return (
    <ServicePage
      content={content}
      heroExtra={<Hi className="mt-3 text-[clamp(1.05rem,1.4vw,1.25rem)] text-[#c6aa78]">{content.repair!.heroHi}</Hi>}
      body={<RepairBody content={content} />}
    />
  );
}
