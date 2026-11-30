// "Diamond size by carat": pick a carat; a round solitaire sits on a ring finger drawn to the
// same scale (12 px per mm, finger about 17 mm wide), between the two neighbouring fingers.
import { useState } from 'react';
import type { PageSection } from '@/content/pages';
import { Hi } from '../site/Hi';
import { Diamond, Glints } from './DiamondArt';

const PX = 12;
const FW = 17 * PX;
const CX = 200;
const CY = 190;
const X0 = CX - FW / 2;
const PRONGS = [0.785, 2.356, 3.927, 5.498];

// a finger seen from the back of the hand, gently tapered
const finger = (xc: number, wb: number, wt: number) =>
  `M${xc - wb / 2} 430 C${xc - wb / 2} 300 ${xc - wt / 2} 120 ${xc - wt / 2} -30 L${xc + wt / 2} -30 C${xc + wt / 2} 120 ${xc + wb / 2} 300 ${xc + wb / 2} 430 Z`;
const RING_FINGER = finger(CX, FW + 14, FW - 14);
const band = (dy: number) =>
  `M${X0 - 10} ${CY - 13 + dy} Q${CX} ${CY - 5 + dy} ${X0 + FW + 10} ${CY - 13 + dy} L${X0 + FW + 10} ${CY + 13 + dy} Q${CX} ${CY + 21 + dy} ${X0 - 10} ${CY + 13 + dy} Z`;
const CREASES: [number, number, number][] = [[34, 46, 0.45], [46, 58, 0.35], [58, 40, 0.3], [22, 30, 0.25], [330, 30, 0.18], [342, 42, 0.14]];

// everything that does not change with the carat
const HAND = (
  <>
    <defs>
      <linearGradient id="dia-skin" x1="0" x2="1">
        <stop offset="0" stopColor="#7e4c38" />
        <stop offset=".14" stopColor="#b47a5c" />
        <stop offset=".38" stopColor="#d7a284" />
        <stop offset=".6" stopColor="#cb9172" />
        <stop offset=".88" stopColor="#a26a4f" />
        <stop offset="1" stopColor="#6f412f" />
      </linearGradient>
      <linearGradient id="dia-skin2" x1="0" x2="1">
        <stop offset="0" stopColor="#4a2b1f" />
        <stop offset=".5" stopColor="#8a5a43" />
        <stop offset="1" stopColor="#4a2b1f" />
      </linearGradient>
      <linearGradient id="dia-gold" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#fff1c2" />
        <stop offset=".5" stopColor="#e3b54a" />
        <stop offset="1" stopColor="#9a6a14" />
      </linearGradient>
      <linearGradient id="dia-fade" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#131917" />
        <stop offset=".16" stopColor="#131917" stopOpacity="0" />
        <stop offset=".8" stopColor="#131917" stopOpacity="0" />
        <stop offset="1" stopColor="#131917" />
      </linearGradient>
      <radialGradient id="dia-vig" cx="50%" cy="48%" r="62%">
        <stop offset=".55" stopColor="#131917" stopOpacity="0" />
        <stop offset="1" stopColor="#131917" />
      </radialGradient>
      <radialGradient id="dia-sheen" cx="42%" cy="50%" r="50%">
        <stop offset="0" stopColor="#fff" stopOpacity=".16" />
        <stop offset="1" stopColor="#fff" stopOpacity="0" />
      </radialGradient>
      <filter id="dia-soft" x="-20%" y="-5%" width="140%" height="110%">
        <feGaussianBlur stdDeviation="7" />
      </filter>
      <clipPath id="dia-rf">
        <path d={RING_FINGER} />
      </clipPath>
    </defs>
    <path d={finger(-14, 214, 196)} fill="url(#dia-skin2)" />
    <path d={finger(402, 176, 156)} fill="url(#dia-skin2)" />
    <path d={RING_FINGER} fill="#000" opacity=".55" filter="url(#dia-soft)" />
    <path d={RING_FINGER} fill="url(#dia-skin)" />
    <path d={RING_FINGER} fill="url(#dia-sheen)" />
    <g clipPath="url(#dia-rf)">
      {CREASES.map(([y, w, o]) => (
        <path key={y} d={`M${CX - w} ${y} q${w} -7 ${w * 2} 0`} stroke="#7a4632" strokeOpacity={o} strokeWidth="1.6" fill="none" strokeLinecap="round" />
      ))}
      <path d={band(7)} fill="#3a2014" opacity=".35" />
      <path d={band(0)} fill="url(#dia-gold)" stroke="#8a5c0c" />
      <path d={`M${X0} ${CY - 8} Q${CX} ${CY - 1} ${X0 + FW} ${CY - 8}`} stroke="#fff6d6" strokeOpacity=".6" strokeWidth="2" fill="none" />
    </g>
  </>
);

const RULER = (
  <g transform={`translate(${X0},376)`} fill="#f3ead8" fontFamily="Karla, sans-serif" fontSize="13">
    <line x1="0" y1="0" x2={FW} y2="0" stroke="#f3ead8" />
    {Array.from({ length: 18 }, (_, i) => (
      <line key={i} x1={i * PX} y1="0" x2={i * PX} y2={i % 5 ? -5 : -10} stroke="#f3ead8" />
    ))}
    <text x={FW / 2} y="18" textAnchor="middle">
      finger ≈ 17 mm
    </text>
  </g>
);

export const DiamondCarat = ({ section, carats, hi }: { section: PageSection; carats: [number, number][]; hi: string }) => {
  const [k, setK] = useState(() => Math.max(0, carats.findIndex(([c]) => c === 1)));
  const [ct, mm] = carats[k];
  const r = (mm * PX) / 2;

  return (
    <section aria-labelledby="dia-carat-h" data-bg="#131917" className="bg-counter py-[clamp(56px,7vw,104px)]">
      <div className="wrap grid items-center gap-[clamp(24px,4vw,64px)] min-[900px]:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <div>
          <div className="flex flex-col-reverse">
            <h2 id="dia-carat-h" className="kicker mt-3 text-[#c6aa78]">
              {section.heading}
            </h2>
            <p className="display font-bold tracking-[-0.025em] text-[clamp(2rem,4vw,3.4rem)] leading-[1.06]">How big is a carat?</p>
          </div>
          <p className="dia-read tabular" aria-live="polite">
            <b>{ct} ct</b>
            <span>≈ {mm} mm across</span>
          </p>
          <div className="dia-carats" role="group" aria-label="Carat weight">
            {carats.map(([c], i) => (
              <button key={c} type="button" className="dia-pill tabular" aria-pressed={i === k} onClick={() => setK(i)}>
                {c} ct
              </button>
            ))}
          </div>
          {section.paragraphs?.map((p) => (
            <p key={p} className="mt-4 max-w-[60ch] text-[0.98rem] leading-relaxed text-glass-mute">
              {p}
            </p>
          ))}
          <Hi className="mt-1 text-[#c6aa78]">{hi}</Hi>
        </div>
        <div className="dia-stage">
          <svg viewBox="0 0 400 400" aria-hidden="true" focusable="false">
            {HAND}
            <ellipse cx={CX} cy={CY + 6} rx={r + 8} ry={r + 6} fill="#3a2014" opacity=".35" />
            <circle cx={CX} cy={CY} r={r + 5} fill="url(#dia-gold)" stroke="#8a5c0c" />
            <Diamond cx={CX} cy={CY} r={r} id="dia-ring" />
            {PRONGS.map((a) => (
              <circle
                key={a}
                cx={(CX + Math.cos(a) * r * 0.97).toFixed(1)}
                cy={(CY + Math.sin(a) * r * 0.97).toFixed(1)}
                r={Math.max(3, r * 0.13).toFixed(1)}
                fill="url(#dia-gold)"
                stroke="#8a5c0c"
              />
            ))}
            <Glints cx={CX} cy={CY} r={r} />
            <rect width="400" height="400" fill="url(#dia-fade)" />
            <rect width="400" height="400" fill="url(#dia-vig)" />
            {RULER}
          </svg>
        </div>
      </div>
    </section>
  );
};
