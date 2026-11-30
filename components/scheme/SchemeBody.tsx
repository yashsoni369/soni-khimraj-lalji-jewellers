import { useState } from 'react';
import type { ServicePageContent } from '@/content/pages';
import { SchemeRules } from './SchemeRules';
import { SchemeCard } from './SchemeCard';
import { SchemeCalculator } from './SchemeCalculator';

// Gold Dream Scheme body: rules first, then the scheme card, then the calculator.
// The monthly amount is shared, so the card's amounts follow the calculator.
// Headings come from content/pages.ts sections (keyword H2s kept word for word).
export const SchemeBody = ({ content, loaderToday }: { content: ServicePageContent; loaderToday: string }) => {
  const [monthly, setMonthly] = useState(1000);
  const heading = (i: number) => content.sections[i].heading;
  const scheme = content.scheme!;
  return (
    <>
      <SchemeRules heading={heading(2)} rules={scheme.rules} />
      <SchemeCard heading={heading(0)} steps={scheme.steps} monthly={monthly} loaderToday={loaderToday} />
      <SchemeCalculator heading={heading(1)} monthly={monthly} onMonthly={setMonthly} />
    </>
  );
};
