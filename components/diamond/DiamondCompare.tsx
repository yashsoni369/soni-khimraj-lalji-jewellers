// "Natural or laboratory-grown?": two cards, one picture each, price for the same size as ₹ coins,
// and the three things that are the same. No interaction: it has to read at a glance.
import type { DiamondContent, PageSection } from '@/content/pages';
import { Hi } from '../site/Hi';
import { Diamond, Glints } from './DiamondArt';

const ROCKS: [number, number][] = [[34, 176], [80, 186], [150, 180], [188, 190], [60, 160], [128, 158]];

const NaturalArt = (
  <svg className="dia-art" viewBox="0 0 220 200" aria-hidden="true" focusable="false">
    <path d="M10 150 L40 118 L70 132 L104 100 L140 126 L172 108 L210 150 L210 200 L10 200 Z" fill="#5a4330" />
    <path d="M10 168 L210 168 L210 200 L10 200 Z" fill="#3f2f22" />
    {ROCKS.map(([x, y]) => (
      <circle key={`${x}-${y}`} cx={x} cy={y} r="3" fill="#2b2017" />
    ))}
    <Diamond cx={110} cy={78} r={52} id="dia-n" />
    <Glints cx={110} cy={78} r={52} />
  </svg>
);

const LabArt = (
  <svg className="dia-art" viewBox="0 0 220 200" aria-hidden="true" focusable="false">
    <rect x="58" y="128" width="104" height="54" rx="10" fill="#2b4352" stroke="#5f8aa8" />
    <rect x="72" y="140" width="76" height="30" rx="6" fill="#16262f" />
    {[0, 1, 2].map((i) => (
      <circle key={i} cx={92 + i * 18} cy="155" r="4" fill={i === 1 ? '#7fd1ff' : '#3f6a85'} />
    ))}
    <rect x="98" y="114" width="24" height="16" fill="#3f6a85" />
    <Diamond cx={110} cy={64} r={52} id="dia-l" />
    <Glints cx={110} cy={64} r={52} />
  </svg>
);

const Price = ({ filled, label }: { filled: number; label: string }) => (
  <div className="dia-price">
    <small>Price for the same size</small>
    <div className="dia-rs" aria-hidden="true">
      {[0, 1, 2, 3].map((i) => (
        <i key={i} className={i < filled ? '' : 'is-off'}>
          ₹
        </i>
      ))}
    </div>
    <b>{label}</b>
  </div>
);

export const DiamondCompare = ({ section, compare }: { section: PageSection; compare: DiamondContent['compare'] }) => (
  <section aria-labelledby="dia-cmp-h" data-bg="#0c0f0e" className="dia-tell py-[clamp(56px,7vw,104px)]">
    <div className="wrap">
      <div className="mx-auto flex max-w-[760px] flex-col-reverse text-center">
        <h2 id="dia-cmp-h" className="kicker mt-3 text-[#c6aa78]">
          {section.heading}
        </h2>
        <p className="display font-bold tracking-[-0.025em] text-[clamp(2rem,4vw,3.4rem)] leading-[1.06] text-[#e9f4ff]">Two real diamonds.</p>
      </div>
      <p className="mx-auto mt-4 max-w-[60ch] text-center text-[clamp(1rem,1.2vw,1.12rem)] font-light leading-relaxed text-glass-soft">
        Both are real diamonds. Only where they come from, and the price, is different.
      </p>
      <div className="dia-vs">
        <article className="dia-side is-n">
          {NaturalArt}
          <h3>{compare.natural.title}</h3>
          <p className="dia-from">{compare.natural.from}</p>
          <Hi className="dia-side-hi">{compare.natural.hi}</Hi>
          <Price filled={4} label="Higher" />
        </article>
        <article className="dia-side is-l">
          {LabArt}
          <h3>{compare.lab.title}</h3>
          <p className="dia-from">{compare.lab.from}</p>
          <Hi className="dia-side-hi">{compare.lab.hi}</Hi>
          <Price filled={1} label="Much lower" />
        </article>
      </div>
      <ul className="dia-same" aria-label="What is the same">
        {compare.same.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
      {section.paragraphs?.map((p) => (
        <p key={p} className="dia-proof">
          {p}{' '}
          <a href="#dia-cert-h">How to read the certificate ↓</a>
        </p>
      ))}
      <Hi className="dia-proof-hi">{compare.proofHi}</Hi>
    </div>
  </section>
);
