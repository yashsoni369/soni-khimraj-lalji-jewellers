// "Coins we keep": gold coins drawn to approximate size on a millimetre ruler, plus the coin types.
// Sizes are CSS only: --mm sets pixels per millimetre, so no resize script is needed.
import type { CSSProperties } from 'react';
import type { PageSection } from '@/content/pages';
import { Coin } from './CoinArt';

const Ruler = ({ mm }: { mm: number }) => (
  <svg className="coin-ruler" viewBox={`-0.1 0 ${mm + 0.2} 3`} preserveAspectRatio="none" aria-hidden="true" focusable="false">
    <line x1="0" y1="0" x2={mm} y2="0" />
    {Array.from({ length: mm + 1 }, (_, i) => (
      <line key={i} x1={i} y1="0" x2={i} y2={i % 10 === 0 ? 3 : i % 5 === 0 ? 2.1 : 1.2} />
    ))}
  </svg>
);

export const CoinSizes = ({
  section,
  weights,
  sizeMm,
  selected,
  onPick,
}: {
  section: PageSection;
  weights: number[];
  sizeMm: Record<number, number>;
  selected: number | null;
  onPick: (w: number) => void;
}) => (
  <section aria-labelledby="coin-keep-h" data-bg="#17392d" className="velvet-ground py-[clamp(56px,7vw,104px)]">
    <div className="wrap">
      <div className="flex flex-col-reverse">
        <h2 id="coin-keep-h" className="kicker mt-3 text-brass-hi">
          {section.heading}
        </h2>
        <p className="display font-bold tracking-[-0.025em] text-[clamp(2rem,4vw,3.4rem)] leading-[1.06] text-brass-hi">
          How big is each coin?
        </p>
      </div>
      <div className="coin-tray">
        <div className="coin-row" role="group" aria-label="Gold coin weights, drawn to approximate size">
          {weights.map((w) => (
            <button
              key={w}
              type="button"
              className="coin-pick"
              aria-pressed={selected === w}
              aria-label={`${w} gram gold coin, about ${sizeMm[w]} millimetres. Price it.`}
              style={{ '--d': sizeMm[w] } as CSSProperties}
              onClick={() => onPick(w)}
            >
              <span className="coin-face">
                <Coin metal="gold" size="100%" />
              </span>
              <Ruler mm={sizeMm[w]} />
              <span className="coin-lbl">
                {w} g<small>≈ {sizeMm[w]} mm</small>
              </span>
            </button>
          ))}
        </div>
        <p className="coin-cap">
          Drawn to approximate size on a millimetre ruler; each design is a little different. Tap a coin to price it below.
        </p>
      </div>
      <ul className="coin-keep">
        {(section.bullets ?? []).map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>
    </div>
  </section>
);
