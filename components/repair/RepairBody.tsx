// Jewellery Repair body: what's broken → weighed in front of you → ring size → old gold, new design.
// The H2 texts come from content.sections, in that order.
import type { ServicePageContent } from '@/content/pages';
import { RepairPicker } from './RepairPicker';
import { RepairSlip } from './RepairSlip';
import { RingSizer } from './RingSizer';
import { RepairRedesign } from './RepairRedesign';

export const RepairBody = ({ content }: { content: ServicePageContent }) => {
  const r = content.repair!;
  const [repairs, how, size, custom] = content.sections;
  return (
    <>
      <RepairPicker section={repairs} problems={r.problems} hi={r.pickerHi} />
      <RepairSlip section={how} repair={r} />
      <RingSizer section={size} hi={r.sizeHi} />
      <RepairRedesign section={custom} steps={r.redesign} />
    </>
  );
};
