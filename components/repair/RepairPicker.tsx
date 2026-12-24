// "Repairs": tap what broke; the panel says what we do, how long it usually takes, and opens WhatsApp
// with the problem already written in.
import { useRef, useState, type ReactNode } from 'react';
import type { PageSection, RepairProblem, RepairProblemId } from '@/content/pages';
import { whatsappUrl } from '@/services/whatsappService';
import { TrackedLink } from '../TrackedCTA';
import { WhatsAppIcon } from '../site/icons';
import { Hi } from '../site/Hi';

const G = '#e3b54a';
const CUT = '#ff7a5c';
const LINKS: [number, number][] = [[10, 40], [22, 34], [34, 28]];
const LINKS2: [number, number][] = [[44, 22], [55, 16]];
const BELLS: [number, number][] = [[16, 40], [26, 43], [36, 43], [46, 40]];

const ICONS: Record<RepairProblemId, ReactNode> = {
  chain: (
    <>
      <g fill="none" stroke={G} strokeWidth="4">
        {[...LINKS, ...LINKS2].map(([x, y]) => (
          <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="7" ry="4.5" transform={`rotate(-30 ${x} ${y})`} />
        ))}
      </g>
      <path d="M36 24 l3 -5 M40 30 l5 -2" stroke={CUT} strokeWidth="2.5" strokeLinecap="round" />
    </>
  ),
  clasp: (
    <>
      <circle cx="26" cy="34" r="13" fill="none" stroke={G} strokeWidth="5" />
      <path d="M26 21 v-8 h14" fill="none" stroke={G} strokeWidth="4" />
      <circle cx="46" cy="13" r="5" fill="none" stroke={G} strokeWidth="3" />
      <path d="M38 30 l8 -2" stroke={CUT} strokeWidth="2.5" strokeLinecap="round" />
    </>
  ),
  ring: (
    <>
      <ellipse cx="32" cy="38" rx="18" ry="16" fill="none" stroke={G} strokeWidth="5" />
      <path d="M8 20 l8 6 M56 20 l-8 6 M4 26 h6 M60 26 h-6" stroke="#9fc6e6" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  stone: (
    <>
      <ellipse cx="32" cy="44" rx="16" ry="12" fill="none" stroke={G} strokeWidth="4" />
      <path d="M24 30 l8 -8 l8 8" fill="none" stroke={G} strokeWidth="3" />
      <path d="M44 10 l6 4 l-2 7 h-7 l-2 -7 z" fill="#dff0ff" stroke="#7fa3bd" />
      <path d="M38 24 l4 -4" stroke={CUT} strokeWidth="2.5" strokeDasharray="2 3" />
    </>
  ),
  dull: (
    <>
      <circle cx="32" cy="34" r="18" fill="#6b5a3a" />
      <circle cx="32" cy="34" r="11" fill="#0c1f18" />
      <path d="M14 12 l4 4 M50 12 l-4 4 M32 6 v6" stroke="#8a7347" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  ear: (
    <>
      <path d="M28 8 a8 8 0 1 1 8 8" fill="none" stroke={G} strokeWidth="4" />
      <circle cx="32" cy="40" r="11" fill={G} />
      <circle cx="32" cy="40" r="5" fill="#9e2b25" />
      <path d="M46 18 l6 -2 M46 24 l7 1" stroke={CUT} strokeWidth="2.5" strokeLinecap="round" />
    </>
  ),
  payal: (
    <>
      <path d="M6 30 Q32 48 58 30" fill="none" stroke="#d8dde2" strokeWidth="4" />
      {BELLS.map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="3.5" fill="#d8dde2" />
      ))}
      <path d="M54 26 q8 -6 4 -12" fill="none" stroke="#d8dde2" strokeWidth="3" />
      <path d="M48 20 l4 -4" stroke={CUT} strokeWidth="2.5" strokeLinecap="round" />
    </>
  ),
  bangle: (
    <>
      <path d="M14 34 a18 14 0 0 1 36 0 a18 14 0 0 1 -36 0" fill="none" stroke={G} strokeWidth="6" />
      <path d="M40 22 q4 6 -2 10" fill="none" stroke="#3a2a08" strokeWidth="2.5" />
    </>
  ),
};

export const RepairPicker = ({ section, problems, hi }: { section: PageSection; problems: RepairProblem[]; hi: string }) => {
  const [active, setActive] = useState(0);
  const fix = useRef<HTMLDivElement>(null);
  const p = problems[active];
  // phones: the answer sits below the tiles, so bring it into view if it is off screen
  const pick = (i: number) => {
    setActive(i);
    const el = fix.current;
    if (!el || window.innerWidth >= 900) return;
    const r = el.getBoundingClientRect();
    if (r.top < 0 || r.bottom > window.innerHeight - 90) {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
    }
  };
  return (
    <section data-tool="repair_picker" aria-labelledby="rep-pick-h" data-bg="#17392d" className="velvet-ground py-[clamp(56px,7vw,104px)]">
      <div className="wrap">
        <div className="flex flex-col-reverse">
          <h2 id="rep-pick-h" className="kicker mt-3 text-brass-hi">
            {section.heading}
          </h2>
          <p className="display font-bold tracking-[-0.025em] text-[clamp(2rem,4vw,3.4rem)] leading-[1.06] text-brass-hi">What’s broken?</p>
        </div>
        <p className="mt-4 max-w-[60ch] text-[clamp(1rem,1.2vw,1.12rem)] font-light leading-relaxed text-glass-soft">
          Tap what happened. We fix gold and silver jewellery bought from any shop.
        </p>
        <Hi className="mt-1 text-[#c6aa78]">{hi}</Hi>
        <div className="rep-tiles" role="group" aria-label="What is broken">
          {problems.map((x, i) => (
            <button key={x.id} type="button" className="rep-tile" aria-pressed={i === active} onClick={() => pick(i)}>
              <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
                {ICONS[x.id]}
              </svg>
              <span className="rep-tile-txt">
                <span className="rep-tile-t">{x.title}</span>
                <Hi inline className="rep-tile-hi">
                  {x.hi}
                </Hi>
              </span>
            </button>
          ))}
        </div>
        <div ref={fix} className="rep-fix" aria-live="polite">
          <div>
            <h3>{p.title}</h3>
            <p>{p.fix}</p>
            <Hi className="rep-fix-hi">{p.fixHi}</Hi>
            <span className="rep-time">
              {p.time} <small>usually</small>
            </span>
          </div>
          <TrackedLink
            href={whatsappUrl(`Namaste Mr. Soni, ${p.ask} I'm sending a photo.`)}
            target="_blank"
            rel="noopener noreferrer"
            track={{ cta: 'whatsapp', location: 'repair_picker', intent: 'repair_enquiry', category: 'custom' }}
            className="btn btn-glass min-h-[52px] px-7 text-[1rem]"
          >
            <span className="btn-in">
              <WhatsAppIcon className="size-5" /> Send a photo
            </span>
          </TrackedLink>
        </div>
        <p className="mt-4 text-[0.95rem] leading-relaxed text-glass-mute">
          We also do: {section.bullets?.join(' · ')}. Times are typical; we confirm the cost and the time after we see the piece, before we start.
        </p>
      </div>
    </section>
  );
};
