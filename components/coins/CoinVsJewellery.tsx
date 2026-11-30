// "Gold coin or gold jewellery?": a full-width split, a photo behind each half, purity bars, a VS
// medallion on the dividing line. Stacks on phones.
import type { ReactNode } from 'react';
import { Link } from 'react-router';
import type { CoinsContent, PageSection } from '@/content/pages';
import { Hi } from '../site/Hi';

type Side = CoinsContent['compare']['coin'];

const I = ({ d }: { d: ReactNode }) => (
  <svg viewBox="0 0 28 28" aria-hidden="true" focusable="false">
    {d}
  </svg>
);
const stroke = { fill: 'none', stroke: '#d9bd84', strokeWidth: 2, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
const ICONS = {
  tag: <I d={<><path d="M3 14 L14 3 H25 V14 L14 25 Z" {...stroke} /><circle cx="19.5" cy="8.5" r="2" fill="#d9bd84" /></>} />,
  shield: <I d={<><path d="M14 2 L24 6 V13 C24 19 19.5 24 14 26 C8.5 24 4 19 4 13 V6 Z" {...stroke} /><path d="M9.5 14 l3 3 l6 -7" {...stroke} /></>} />,
  gift: <I d={<><rect x="4" y="11" width="20" height="13" rx="2" {...stroke} /><path d="M3 11 H25 M14 11 V24 M14 11 C10 4 5 7 9 11 M14 11 C18 4 23 7 19 11" {...stroke} /></>} />,
  spark: <I d={<path d="M14 3 L16.5 11.5 L25 14 L16.5 16.5 L14 25 L11.5 16.5 L3 14 L11.5 11.5 Z" {...stroke} />} />,
  hall: <I d={<><path d="M5 22 L14 5 L23 22 Z" {...stroke} /><circle cx="14" cy="16" r="2.4" fill="#d9bd84" /></>} />,
};
const COIN_ICONS = [ICONS.tag, ICONS.shield, ICONS.gift];
const JEW_ICONS = [ICONS.spark, ICONS.hall, ICONS.gift];

const Half = ({
  id,
  side,
  icons,
  className,
  img,
  action,
}: {
  id: string;
  side: Side;
  icons: ReactNode[];
  className: string;
  img: ReactNode;
  action: ReactNode;
}) => (
  <article className={`coin-half ${className}`} aria-labelledby={id}>
    {img}
    <p className="coin-half-tag">{side.tag}</p>
    <h3 id={id} className="coin-half-title">
      {side.title}
    </h3>
    <Hi className="coin-half-hi">{side.hi}</Hi>
    <div className="coin-purity">
      <div className="coin-bar" aria-hidden="true">
        <span style={{ width: `${side.purityPct}%` }} />
      </div>
      <p>
        <span>{side.purity}</span>
        <b className="tabular">{side.purityPct}%</b>
      </p>
    </div>
    <ul className="coin-points">
      {side.points.map(([t, s], i) => (
        <li key={t}>
          {icons[i]}
          <span>
            {t}
            <small>{s}</small>
          </span>
        </li>
      ))}
    </ul>
    {action}
  </article>
);

export const CoinVsJewellery = ({ section, compare }: { section: PageSection; compare: CoinsContent['compare'] }) => (
  <section aria-labelledby="coin-vs-h" data-bg="#0c0f0e" className="bg-counter-3">
    <div className="wrap py-[clamp(48px,6vw,84px)] text-center">
      <div className="flex flex-col-reverse items-center">
        <h2 id="coin-vs-h" className="kicker mt-3 text-[#c6aa78]">
          {section.heading}
        </h2>
        <p className="display font-bold tracking-[-0.025em] text-[clamp(2rem,4.4vw,3.8rem)] leading-[1.06]">Save it, or wear it?</p>
      </div>
    </div>
    <div className="coin-split">
      <Half
        id="coin-vs-coin"
        side={compare.coin}
        icons={COIN_ICONS}
        className="is-coin"
        img={
          <img
            src="/images/redesign/hero-coins-1280.webp"
            srcSet="/images/redesign/hero-coins-1280.webp 1280w, /images/redesign/hero-coins-1920.webp 1920w"
            sizes="(min-width: 900px) 50vw, 100vw"
            width={1280}
            height={714}
            alt=""
            loading="lazy"
            decoding="async"
          />
        }
        action={
          <a className="btn coin-btn-gold coin-half-go min-h-[52px] px-7 text-[1rem]" href="#calc">
            <span className="btn-in">Price a coin today ↑</span>
          </a>
        }
      />
      <Half
        id="coin-vs-jew"
        side={compare.jewellery}
        icons={JEW_ICONS}
        className="is-jew"
        img={
          <img
            src="/images/redesign/tray-gold-bangles-1200.webp"
            srcSet="/images/redesign/tray-gold-bangles-600.webp 600w, /images/redesign/tray-gold-bangles-1200.webp 1200w"
            sizes="(min-width: 900px) 50vw, 100vw"
            width={1200}
            height={1200}
            alt=""
            loading="lazy"
            decoding="async"
          />
        }
        action={
          <Link className="btn btn-glass coin-half-go min-h-[52px] px-7 text-[1rem]" to="/collections">
            <span className="btn-in">See our jewellery →</span>
          </Link>
        }
      />
      <span className="coin-vs" aria-hidden="true">
        VS
      </span>
    </div>
  </section>
);
