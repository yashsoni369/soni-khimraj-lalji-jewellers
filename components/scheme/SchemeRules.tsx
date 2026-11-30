import type { ServicePageContent } from '@/content/pages';
import { Hi } from '../site/Hi';

type Rule = NonNullable<ServicePageContent['scheme']>['rules'][number];

// The rules come first on the page, printed like the rules side of the shop's yellow scheme card.
// The H2 keeps the keyword heading word for word; the display line and Hindi sit beside it.
export const SchemeRules = ({ heading, rules }: { heading: string; rules: Rule[] }) => (
  <section id="rules" aria-labelledby="sch-rules-h" data-bg="#0c0f0e" className="bg-counter-3 py-[clamp(44px,6vw,84px)]">
    <div className="wrap">
      <div className="sch-board">
        <div className="sch-frame">
          <div className="sch-band">
            <div className="flex flex-col-reverse">
              <h2 id="sch-rules-h" className="sch-band-h2">
                {heading}
              </h2>
              <p className="sch-band-display">Read before you join</p>
            </div>
            <Hi inline className="text-[clamp(1.15rem,1.8vw,1.45rem)]">
              नियम और शर्तें
            </Hi>
          </div>
          <ol className="sch-rlist">
            {rules.map((r, i) => (
              <li key={r.title} className={r.strict ? 'is-strict' : undefined}>
                <span className="sch-rno" aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <strong>{r.title}</strong>
                  <span className="sch-ren">{r.text}</span>
                  <Hi inline className="sch-rhi">
                    {r.hi}
                  </Hi>
                  {r.note ? <span className="sch-rnote">{r.note}</span> : null}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  </section>
);
