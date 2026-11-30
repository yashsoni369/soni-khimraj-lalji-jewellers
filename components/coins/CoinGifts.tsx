// "Coins for gifts and festivals": six occasion cards. Picking one repaints the section in that
// occasion's colours and decorations (CSS variables + inline SVG); the panel suggests a coin and
// "Price this" fills it into the calculator. Decorations come from a fixed seed, so the server and
// the browser draw the same thing. All animation is CSS and stops with reduced motion.
import { Fragment, type CSSProperties, type ReactNode } from 'react';
import type { CoinOccasion, PageSection } from '@/content/pages';
import { Coin } from './CoinArt';
import { Hi } from '../site/Hi';

const seeded = (seed: number) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

// ---- card icons ----
const RAYS = Array.from({ length: 8 }, (_, i) => {
  const a = (i * Math.PI) / 4;
  return [30 + Math.cos(a) * 16, 30 + Math.sin(a) * 16, 30 + Math.cos(a) * 24, 30 + Math.sin(a) * 24].map((n) => n.toFixed(1));
});
const ICONS: Record<CoinOccasion['id'], ReactNode> = {
  dhanteras: (
    <svg viewBox="0 0 60 60">
      <path d="M14 30 Q14 52 30 52 Q46 52 46 30 Z" fill="#e3b54a" />
      <rect x="18" y="24" width="24" height="7" rx="3" fill="#c8962e" />
      <path d="M22 24 Q24 12 30 10 Q36 12 38 24 Z" fill="#5fa04e" />
      <circle cx="30" cy="12" r="6" fill="#b5651d" />
    </svg>
  ),
  akshaya: (
    <svg viewBox="0 0 60 60">
      <g stroke="#ffb347" strokeWidth="3" strokeLinecap="round">
        {RAYS.map(([x1, y1, x2, y2]) => (
          <line key={`${x1}${y1}`} x1={x1} y1={y1} x2={x2} y2={y2} />
        ))}
      </g>
      <circle cx="30" cy="30" r="12" fill="#ffcf6e" />
    </svg>
  ),
  diwali: (
    <svg viewBox="-30 -30 60 60">
      <g transform="translate(0 10) scale(1.1)">
        <ellipse cx="0" cy="8" rx="22" ry="7" fill="#b5541f" />
        <path d="M-22 4 Q0 22 22 4 Z" fill="#8f3c12" />
        <path d="M0 -18 C7 -8 6 0 0 3 C-6 0 -7 -8 0 -18 Z" fill="#ffd166" />
        <path d="M0 -10 C3 -5 3 -1 0 1 C-3 -1 -3 -5 0 -10 Z" fill="#fff4c2" />
      </g>
    </svg>
  ),
  wedding: (
    <svg viewBox="0 0 60 60">
      <circle cx="24" cy="32" r="12" fill="none" stroke="#f2c14e" strokeWidth="4" />
      <circle cx="37" cy="32" r="12" fill="none" stroke="#f7d98a" strokeWidth="4" />
      <path d="M37 16 l3 -5 l3 5 z" fill="#ffffff" />
    </svg>
  ),
  baby: (
    <svg viewBox="0 0 60 60">
      <path d="M10 30 Q30 54 50 30 Z" fill="#ffc9b5" />
      <path d="M10 30 Q16 14 34 14 L34 30 Z" fill="#ffe1d4" />
      <circle cx="20" cy="50" r="4" fill="#d9a99a" />
      <circle cx="40" cy="50" r="4" fill="#d9a99a" />
    </svg>
  ),
  home: (
    <svg viewBox="0 0 60 60">
      <path d="M10 30 L30 12 L50 30 Z" fill="#c45a2a" />
      <rect x="16" y="30" width="28" height="20" fill="#f1e3c4" />
      <rect x="26" y="38" width="8" height="12" fill="#8a5a2b" />
      <path d="M14 31 h32" stroke="#6fbf4a" strokeWidth="3" strokeDasharray="4 3" />
    </svg>
  ),
};

// ---- decorations (one set shows at a time) ----
const r1 = seeded(7);
const DIYAS = Array.from({ length: 9 }, (_, i) => ({ x: 70 + i * 132, s: (1 + r1() * 0.3).toFixed(2) }));
const SPARKS = Array.from({ length: 40 }, () => ({ x: (r1() * 1200).toFixed(0), y: (r1() * 420).toFixed(0), r: (1 + r1() * 2).toFixed(1), d: (r1() * 2.4).toFixed(2) }));
const FALLING = Array.from({ length: 18 }, () => ({ x: (r1() * 1180).toFixed(0), y: (-40 + r1() * 40).toFixed(0), s: (0.12 + r1() * 0.12).toFixed(2), d: (r1() * 7).toFixed(2) }));
const RAYS_BG = Array.from({ length: 14 }, (_, i) => {
  const a = Math.PI * (i / 13);
  return { x2: (900 + Math.cos(a) * 1400).toFixed(0), y2: (-60 + Math.sin(a) * 1400).toFixed(0) };
});
const MARIGOLDS = Array.from({ length: 34 }, (_, i) => {
  const x = i * 36 + 4;
  return { x, y: (6 + 54 * (1 - ((x - 600) / 600) ** 2) * 0.9).toFixed(1), r: 9 + (i % 2) * 2, c: i % 3 ? '#ffb000' : '#ff7a00' };
});
const STARS = Array.from({ length: 26 }, () => {
  const x = r1() * 1200,
    y = r1() * 520,
    r = 4 + r1() * 6;
  const f = (n: number) => n.toFixed(1);
  return {
    d: `M${f(x)} ${f(y - r)} L${f(x + r * 0.3)} ${f(y - r * 0.3)} L${f(x + r)} ${f(y)} L${f(x + r * 0.3)} ${f(y + r * 0.3)} L${f(x)} ${f(y + r)} L${f(x - r * 0.3)} ${f(y + r * 0.3)} L${f(x - r)} ${f(y)} L${f(x - r * 0.3)} ${f(y - r * 0.3)} Z`,
    delay: (r1() * 2.4).toFixed(2),
  };
});

const Decorations = () => (
  <>
    <svg className="coin-deco is-bottom" data-for="diwali" viewBox="0 0 1200 120" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      {DIYAS.map((d) => (
        <use key={d.x} href="#coin-diya" transform={`translate(${d.x} 92) scale(${d.s})`} />
      ))}
    </svg>
    <svg className="coin-deco is-full" data-for="diwali" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      {SPARKS.map((s, i) => (
        <circle key={i} className="coin-spark" cx={s.x} cy={s.y} r={s.r} fill="#ffd9a8" style={{ animationDelay: `${s.d}s` }} />
      ))}
    </svg>
    <svg className="coin-deco is-full" data-for="dhanteras" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      {FALLING.map((c, i) => (
        <g key={i} className="coin-fall" style={{ animationDelay: `-${c.d}s` }}>
          <use href="#coin-gold" transform={`translate(${c.x} ${c.y}) scale(${c.s})`} opacity=".55" />
        </g>
      ))}
    </svg>
    <svg className="coin-deco is-full" data-for="akshaya" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMin slice" aria-hidden="true" focusable="false">
      <g opacity=".18" stroke="#ffb347" strokeWidth="40">
        {RAYS_BG.map((r) => (
          <line key={r.x2 + r.y2} x1="900" y1="-60" x2={r.x2} y2={r.y2} />
        ))}
      </g>
      <circle cx="900" cy="-60" r="160" fill="#ffcf6e" opacity=".25" />
    </svg>
    <svg className="coin-deco is-top" data-for="wedding" viewBox="0 0 1200 70" preserveAspectRatio="xMidYMin slice" aria-hidden="true" focusable="false">
      <path d="M0 6 Q600 60 1200 6" fill="none" stroke="#2f6b2a" strokeWidth="3" />
      {MARIGOLDS.map((m) => (
        <g key={m.x}>
          <circle cx={m.x} cy={m.y} r={m.r} fill={m.c} />
          <circle cx={m.x} cy={m.y} r="3.5" fill="#c25e00" />
        </g>
      ))}
    </svg>
    <svg className="coin-deco is-full" data-for="baby" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      {STARS.map((s, i) => (
        <path key={i} className="coin-spark" d={s.d} fill="#ffe7dc" style={{ animationDelay: `${s.delay}s` }} />
      ))}
    </svg>
    <svg className="coin-deco is-top" data-for="home" viewBox="0 0 1200 70" preserveAspectRatio="xMidYMin slice" aria-hidden="true" focusable="false">
      <line x1="0" y1="8" x2="1200" y2="8" stroke="#c45a2a" strokeWidth="4" />
      {Array.from({ length: 30 }, (_, i) => (
        <g key={i} className="coin-sway" style={{ animationDelay: `-${(i % 5) * 0.6}s` }}>
          <path d={`M${20 + i * 40} 8 q-11 22 0 46 q11 -24 0 -46 z`} fill={i % 2 ? '#4e9a3a' : '#6fbf4a'} />
        </g>
      ))}
      {Array.from({ length: 15 }, (_, i) => (
        <circle key={i} cx={40 + i * 80} cy="16" r="6" fill="#ffb000" />
      ))}
    </svg>
  </>
);

export const CoinGifts = ({
  section,
  occasions,
  active,
  sizeMm,
  onActive,
  onPrice,
}: {
  section: PageSection;
  occasions: CoinOccasion[];
  active: number;
  sizeMm: Record<number, number>;
  onActive: (i: number) => void;
  onPrice: (o: CoinOccasion) => void;
}) => {
  const o = occasions[active];
  const [g1, g2, acc, acc2, ink2] = o.colours;
  const vars = { '--g1': g1, '--g2': g2, '--acc': acc, '--acc2': acc2, '--ink2': ink2 } as CSSProperties;
  return (
    <section id="gifts" aria-labelledby="coin-gift-h" data-bg={g2} data-occ={o.id} className="coin-gift" style={vars}>
      <Decorations />
      <div className="wrap">
        <div className="flex flex-col-reverse">
          <h2 id="coin-gift-h" className="kicker mt-3 coin-gift-h2">
            {section.heading}
          </h2>
          <p className="display font-bold tracking-[-0.025em] text-[clamp(2rem,4vw,3.4rem)] leading-[1.06] coin-gift-display">
            Which coin for which occasion?
          </p>
        </div>
        <div className="coin-occ" role="group" aria-label="Occasion">
          {occasions.map((x, i) => (
            <button key={x.id} type="button" className="coin-occ-card" aria-pressed={i === active} onClick={() => onActive(i)}>
              <span aria-hidden="true">{ICONS[x.id]}</span>
              <span>{x.name}</span>
              <Hi inline className="coin-occ-hi">
                {x.hi}
              </Hi>
            </button>
          ))}
        </div>
        <div className="coin-panel" aria-live="polite">
          <div className="coin-stack" aria-hidden="true">
            {o.coins.map(([m, w], i) => (
              <Fragment key={i}>
                <Coin metal={m} size={(m === 'gold' ? (sizeMm[w] ?? 16) : w >= 20 ? 30 : 26) * 3} />
              </Fragment>
            ))}
          </div>
          <div>
            <p className="coin-panel-big">{o.big}</p>
            <p className="coin-panel-txt">{o.text}</p>
            <Hi className="coin-panel-hi">{o.textHi}</Hi>
          </div>
          <button type="button" className="coin-panel-btn" onClick={() => onPrice(o)}>
            Price a {o.weight} g {o.metal} coin ↑
          </button>
        </div>
        <p className="coin-gift-cap">{section.paragraphs?.[0]} Ask on WhatsApp for designs in stock.</p>
      </div>
    </section>
  );
};
