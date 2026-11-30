// "What you will find": large photo cards in a `data-rail` list, so the shared tray-rail code in
// MotionLayer pins the section and slides them sideways on desktop; phones swipe natively.
import type { DiamondCounterCard, PageSection } from '@/content/pages';
import { whatsappUrl } from '@/services/whatsappService';
import { TrackedLink } from '../TrackedCTA';
import { WhatsAppIcon } from '../site/icons';
import { Hi } from '../site/Hi';
import { Diamond } from './DiamondArt';

const DIR = '/images/redesign/';
const LINES = Array.from({ length: 26 }, (_, i) => i * 20);

// "Made to order": a design sketch on lined paper instead of a photo
const SKETCH = (
  <svg viewBox="0 0 800 500" preserveAspectRatio="xMaxYMid slice" aria-hidden="true" focusable="false">
    <rect width="800" height="500" fill="#f3ead8" />
    {LINES.map((y) => (
      <line key={y} x1="0" y1={y} x2="800" y2={y} stroke="#d8c9a6" strokeWidth=".6" />
    ))}
    <ellipse cx="600" cy="300" rx="120" ry="100" fill="none" stroke="#3b2f1c" strokeWidth="2.4" strokeDasharray="7 5" />
    <ellipse cx="600" cy="300" rx="100" ry="82" fill="none" stroke="#3b2f1c" strokeWidth="1.4" />
    <Diamond cx={600} cy={180} r={52} id="dia-sk" />
    <text x="520" y="70" fontFamily="Georgia, serif" fontStyle="italic" fontSize="22" fill="#3b2f1c">
      0.50 ct · 18K
    </text>
  </svg>
);

const Photo = ({ photo }: { photo: NonNullable<DiamondCounterCard['photo']> }) => {
  const [a, b] = photo.wide ? [1280, 1920] : [600, 1200];
  return (
    <img
      src={`${DIR}${photo.name}-${photo.wide ? 1280 : 1200}.webp`}
      srcSet={`${DIR}${photo.name}-${a}.webp ${a}w, ${DIR}${photo.name}-${b}.webp ${b}w`}
      sizes="(min-width: 900px) 70vw, 86vw"
      alt=""
      loading="lazy"
      decoding="async"
      style={{ objectPosition: photo.focus }}
    />
  );
};

export const DiamondCounter = ({ section, cards, note }: { section: PageSection; cards: DiamondCounterCard[]; note: string }) => (
  <section aria-labelledby="dia-find-h" data-bg="#0c0f0e" className="bg-counter-3 relative overflow-clip py-[clamp(40px,5vw,72px)]">
    <div className="wrap flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
      <div className="flex flex-col-reverse">
        <h2 id="dia-find-h" className="kicker mt-3 text-[#c6aa78]">
          {section.heading}
        </h2>
        <p className="display font-bold tracking-[-0.025em] text-[clamp(2rem,4vw,3.4rem)] leading-[1.06]">At our counter</p>
      </div>
      <p className="max-w-[44ch] pb-1 text-[0.98rem] leading-relaxed text-glass-mute">{note}</p>
    </div>
    <ul data-rail className="rail dia-rail mt-[clamp(20px,3vh,32px)]">
      {cards.map((c, i) => (
        <li key={c.title} className={`dia-card ${c.photo ? '' : 'is-sketch'}`}>
          {c.photo ? <Photo photo={c.photo} /> : SKETCH}
          <div className="dia-card-txt">
            <span className="dia-card-no tabular">
              0{i + 1} / 0{cards.length}
            </span>
            <h3>{c.title}</h3>
            <p>{c.text}</p>
            <Hi className="dia-card-hi">{c.hi}</Hi>
            <TrackedLink
              href={whatsappUrl(`Namaste Mr. Soni, ${c.ask}`)}
              target="_blank"
              rel="noopener noreferrer"
              track={{ cta: 'whatsapp', location: 'diamond_counter', intent: 'catalogue_browse', category: 'diamond' }}
              className="btn btn-glass dia-card-go min-h-[52px] px-7 text-[1rem]"
            >
              <span className="btn-in">
                <WhatsAppIcon className="size-5" /> {c.cta}
              </span>
            </TrackedLink>
          </div>
        </li>
      ))}
    </ul>
  </section>
);
