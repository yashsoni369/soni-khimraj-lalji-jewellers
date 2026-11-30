// "Ring resizing and ring size": drag a tape to a size (Indian sizes 1–30, inside ≈ 11.5 + 0.4 × size mm).
// Right: an enlarged 3D gold ring at one scale for every size, and a ring at true size to lay a real
// ring on. Screens differ, so a bank card (85.6 mm) can set the true size.
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import type { PageSection } from '@/content/pages';
import { Hi } from '../site/Hi';

const MIN = 1;
const MAX = 30;
const CELL = 64;
const PX_MM = 96 / 25.4;
const CARD_MM = 85.6;
const dia = (n: number) => 11.5 + 0.4 * n;
const f1 = (n: number) => n.toFixed(1);
const SIZES = Array.from({ length: MAX }, (_, i) => i + 1);
const clamp = (n: number) => Math.min(MAX, Math.max(MIN, n));

// the enlarged ring: a lit band, 11 px per mm, tilted
const BigRing = ({ n }: { n: number }) => {
  const K = 11, cx = 210, cy = 150, tilt = 0.42, h = 30;
  const r = (dia(n) / 2) * K;
  const R = r + 2.4 * K;
  return (
    <svg className="rep-big" viewBox="0 0 420 330" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="rep-side" x1="0" x2="1">
          <stop offset="0" stopColor="#6b4709" />
          <stop offset=".22" stopColor="#e3b54a" />
          <stop offset=".42" stopColor="#fff1c2" />
          <stop offset=".62" stopColor="#d9a73a" />
          <stop offset="1" stopColor="#6b4709" />
        </linearGradient>
        <linearGradient id="rep-top" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff6d6" />
          <stop offset=".5" stopColor="#e8bd56" />
          <stop offset="1" stopColor="#a8791d" />
        </linearGradient>
        <linearGradient id="rep-inner" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5a3c08" />
          <stop offset=".6" stopColor="#c8962e" />
          <stop offset="1" stopColor="#f3d27a" />
        </linearGradient>
        <clipPath id="rep-hole">
          <ellipse cx={cx} cy={cy} rx={f1(r)} ry={f1(r * tilt)} />
        </clipPath>
        <filter id="rep-sh" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
      </defs>
      <text x="16" y="30" fontFamily="Karla, sans-serif" fontSize="13" fill="#9fb8ad">
        Enlarged view
      </text>
      <ellipse cx={cx} cy={cy + h + 26} rx={f1(R * 1.02)} ry={f1(R * tilt * 0.9)} fill="#000" opacity=".45" filter="url(#rep-sh)" />
      <ellipse cx={cx} cy={cy + h} rx={f1(R)} ry={f1(R * tilt)} fill="#5a3c08" />
      <rect x={f1(cx - R)} y={cy} width={f1(2 * R)} height={h} fill="url(#rep-side)" />
      <ellipse cx={cx} cy={cy} rx={f1(R)} ry={f1(R * tilt)} fill="url(#rep-top)" />
      <ellipse cx={cx} cy={cy} rx={f1(r)} ry={f1(r * tilt)} fill="url(#rep-inner)" />
      <g clipPath="url(#rep-hole)">
        <ellipse cx={cx} cy={cy + h} rx={f1(r)} ry={f1(r * tilt)} fill="#123528" />
      </g>
      <path
        d={`M${f1(cx - R * 0.8)} ${f1(cy - R * tilt * 0.55)} Q${cx} ${f1(cy - R * tilt * 1.05)} ${f1(cx + R * 0.55)} ${f1(cy - R * tilt * 0.8)}`}
        stroke="#fff"
        strokeOpacity=".55"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      <g stroke="#ff8a6b" strokeWidth="2">
        <line x1={f1(cx - r)} y1={cy} x2={f1(cx + r)} y2={cy} />
        <path d={`M${f1(cx - r)} ${cy - 7} v14 M${f1(cx + r)} ${cy - 7} v14`} />
      </g>
      <text x={cx} y={f1(cy - R * tilt - 14)} textAnchor="middle" fontFamily="'Inria Serif', serif" fontWeight="700" fontSize="22" fill="#f3dca6">
        {f1(dia(n))} mm inside
      </text>
    </svg>
  );
};

// the ring at (about) actual size: band 2.4 mm, a dashed line across the inside
const TrueRing = ({ n, scale }: { n: number; scale: number }) => {
  const k = PX_MM * scale;
  const r = (dia(n) / 2) * k;
  const band = 2.4 * k;
  const R = r + band;
  const box = Math.ceil((dia(MAX) / 2 + 3.5) * k * 2);
  return (
    <svg width={box} height={box} viewBox={`${-box / 2} ${-box / 2} ${box} ${box}`} className="rep-true" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="rep-rg" cx="50%" cy="50%" r="50%">
          <stop offset={(r / R).toFixed(3)} stopColor="#7a5310" />
          <stop offset={((r + band * 0.35) / R).toFixed(3)} stopColor="#fff1c2" />
          <stop offset={((r + band * 0.7) / R).toFixed(3)} stopColor="#e3b54a" />
          <stop offset="1" stopColor="#8a5c0c" />
        </radialGradient>
      </defs>
      <circle r={f1(R + 2)} cx="2" cy="4" fill="#000" opacity=".35" />
      <circle r={f1(R)} fill="url(#rep-rg)" />
      <circle r={f1(r)} fill="#0f2a21" />
      <line x1={f1(-r)} y1="0" x2={f1(r)} y2="0" stroke="#ff8a6b" strokeWidth="1.5" />
    </svg>
  );
};

export const RingSizer = ({ section, hi }: { section: PageSection; hi: string }) => {
  const [size, setSize] = useState(13);
  const [pos, setPos] = useState(13); // fractional while dragging
  const [snapping, setSnapping] = useState(true);
  const [scale, setScale] = useState(1);
  const [calibrated, setCalibrated] = useState(false);
  const [calOpen, setCalOpen] = useState(false);
  const [calVal, setCalVal] = useState(100);
  const tape = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; p: number; moved: boolean } | null>(null);
  const [tapeW, setTapeW] = useState(640);

  // the needle sits at the tape's centre, so the track needs the tape's real width
  useEffect(() => {
    const el = tape.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setTapeW(el.clientWidth));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const go = (n: number) => {
    const v = clamp(Math.round(n));
    setSnapping(true);
    setPos(v);
    setSize(v);
  };
  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    drag.current = { x: e.clientX, p: pos, moved: false };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 3) d.moved = true;
    const p = clamp(d.p - dx / CELL);
    setSnapping(false);
    setPos(p);
    setSize(Math.round(p));
  };
  const onUp = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    drag.current = null;
    if (d && !d.moved) {
      const cell = (document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null)?.closest<HTMLElement>('[data-n]');
      if (cell) return go(Number(cell.dataset.n));
    }
    go(pos);
  };
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.key === 'ArrowRight' || e.key === 'ArrowUp' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowDown' ? -1 : 0;
    if (e.key === 'Home') return go(MIN);
    if (e.key === 'End') return go(MAX);
    if (!step) return;
    e.preventDefault();
    go(size + step);
  };

  const d = dia(size);
  const half = tapeW / 2;
  const cardW = CARD_MM * PX_MM * (calVal / 100);

  return (
    <section aria-labelledby="rep-size-h" data-bg="#0c0f0e" className="bg-counter-3 py-[clamp(56px,7vw,104px)]">
      <div className="wrap grid items-center gap-[clamp(24px,4vw,64px)] min-[900px]:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <div>
          <div className="flex flex-col-reverse">
            <h2 id="rep-size-h" className="kicker mt-3 text-[#c6aa78]">
              {section.heading}
            </h2>
            <p className="display font-bold tracking-[-0.025em] text-[clamp(2rem,4vw,3.4rem)] leading-[1.06]">What’s your ring size?</p>
          </div>
          <p className="mt-4 max-w-[56ch] text-[clamp(1rem,1.2vw,1.12rem)] font-light leading-relaxed text-glass-soft">
            Drag the tape to a size. Lay a ring that fits you on the gold ring; when the inside matches, that’s your size.
          </p>
          <p className="rep-read tabular" aria-live="polite">
            <b>Size {size}</b>
            <span>
              inside of the ring <em>{f1(d)} mm</em> across
              <br />
              around your finger <em>{Math.round(Math.PI * d)} mm</em>
            </span>
          </p>
          <div
            ref={tape}
            className="rep-tape"
            tabIndex={0}
            role="slider"
            aria-label="Ring size"
            aria-valuemin={MIN}
            aria-valuemax={MAX}
            aria-valuenow={size}
            aria-valuetext={`Size ${size}, ${f1(d)} mm`}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={() => go(pos)}
            onKeyDown={onKey}
          >
            <div className={`rep-track ${snapping ? 'is-snap' : ''}`} style={{ transform: `translateX(${half - (pos - 0.5) * CELL}px)` }}>
              {SIZES.map((n) => (
                <div key={n} data-n={n} className={`rep-cell ${n === size ? 'is-on' : ''}`}>
                  <b>{n}</b>
                  <small>{f1(dia(n))}</small>
                </div>
              ))}
            </div>
            <span className="rep-fade is-l" aria-hidden="true" />
            <span className="rep-fade is-r" aria-hidden="true" />
            <span className="rep-needle" aria-hidden="true" />
          </div>
          <div className="rep-hint">
            <span>← smaller</span>
            <span>drag or use the arrows</span>
            <span>bigger →</span>
          </div>
          <div className="rep-steppers">
            <button type="button" aria-label="One size smaller" onClick={() => go(size - 1)} disabled={size <= MIN}>
              −
            </button>
            <button type="button" aria-label="One size bigger" onClick={() => go(size + 1)} disabled={size >= MAX}>
              +
            </button>
          </div>
          {section.paragraphs?.map((p) => (
            <p key={p} className="mt-4 max-w-[60ch] text-[0.95rem] leading-relaxed text-glass-mute">
              {p}
            </p>
          ))}
          <Hi className="mt-1 text-[#c6aa78]">{hi}</Hi>
        </div>

        <div className="rep-tray">
          <BigRing n={size} />
          <div className="rep-actual">
            <TrueRing n={size} scale={scale} />
            <p>
              <b>{calibrated ? 'Actual size' : 'About actual size.'}</b> {calibrated ? 'on this screen. ' : ''}Lay your ring on it.
            </p>
          </div>
          <button type="button" className="rep-cal-btn" onClick={() => setCalOpen(true)}>
            Set true size with a card
          </button>
          {calOpen ? (
            <div className="rep-cal" role="dialog" aria-label="Set true size">
              <p>Hold any bank or ID card against the screen. Slide until the box is exactly as wide as the card.</p>
              <div className="rep-card" style={{ width: cardW, height: (cardW * 53.98) / CARD_MM }}>
                85.6 mm card
              </div>
              <input type="range" min={60} max={160} value={calVal} onChange={(e) => setCalVal(Number(e.target.value))} aria-label="Card width" />
              <button
                type="button"
                className="btn btn-glass min-h-[48px] px-6"
                onClick={() => {
                  setScale(calVal / 100);
                  setCalibrated(true);
                  setCalOpen(false);
                }}
              >
                <span className="btn-in">It matches</span>
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
};
