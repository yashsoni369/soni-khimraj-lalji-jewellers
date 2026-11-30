// Diamond Jewellery body: natural or laboratory-grown → the certificate → carat size → the counter.
// The H2 texts come from content.sections, in that order.
import type { ServicePageContent } from '@/content/pages';
import { DiamondCompare } from './DiamondCompare';
import { DiamondCertificate } from './DiamondCertificate';
import { DiamondCarat } from './DiamondCarat';
import { DiamondCounter } from './DiamondCounter';

export const DiamondBody = ({ content }: { content: ServicePageContent }) => {
  const d = content.diamond!;
  const [compare, check, carat, find] = content.sections;
  return (
    <>
      <DiamondCompare section={compare} compare={d.compare} />
      <DiamondCertificate section={check} lines={d.report} note={d.reportNote} />
      <DiamondCarat section={carat} carats={d.carats} hi={d.caratHi} />
      <DiamondCounter section={find} cards={d.counter} note={d.counterNote} />
    </>
  );
};
