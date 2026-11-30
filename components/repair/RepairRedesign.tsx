// "Custom and redesign": drag between the old gold (on the touchstone) and a new piece, then 4 steps.
// The old-gold photo is shifted left so the bangle and the stone sit in the "before" half.
import { useState } from 'react';
import type { PageSection, RepairContent } from '@/content/pages';

const DIR = '/images/redesign/';

export const RepairRedesign = ({ section, steps }: { section: PageSection; steps: RepairContent['redesign'] }) => {
  const [x, setX] = useState(50);
  return (
    <section aria-labelledby="rep-re-h" data-bg="#131917" className="bg-counter py-[clamp(56px,7vw,104px)]">
      <div className="wrap">
        <div className="flex flex-col-reverse">
          <h2 id="rep-re-h" className="kicker mt-3 text-[#c6aa78]">
            {section.heading}
          </h2>
          <p className="display font-bold tracking-[-0.025em] text-[clamp(2rem,4vw,3.4rem)] leading-[1.06]">Old gold, new design.</p>
        </div>
        <p className="mt-4 max-w-[60ch] text-[clamp(1rem,1.2vw,1.12rem)] font-light leading-relaxed text-glass-soft">
          Bring old or broken jewellery. We test it in front of you and make something new from your own gold.
        </p>
        <div className="rep-ba" style={{ ['--x' as string]: `${x}%` }}>
          <img
            src={`${DIR}oldgold-touchstone-1280.webp`}
            srcSet={`${DIR}oldgold-touchstone-1280.webp 1280w, ${DIR}oldgold-touchstone-1920.webp 1920w`}
            sizes="(min-width: 1280px) 1240px, 100vw"
            alt="An old gold bangle tested on a touchstone"
            loading="lazy"
            decoding="async"
            className="is-before"
          />
          <img
            src={`${DIR}tray-kundan-necklace-1200.webp`}
            srcSet={`${DIR}tray-kundan-necklace-600.webp 600w, ${DIR}tray-kundan-necklace-1200.webp 1200w`}
            sizes="(min-width: 1280px) 1240px, 100vw"
            alt="A new necklace made from old gold, on a velvet tray"
            loading="lazy"
            decoding="async"
            className="is-after"
          />
          <span className="rep-ba-lab is-l">Your old gold</span>
          <span className="rep-ba-lab is-r">Your new piece</span>
          <span className="rep-ba-handle" aria-hidden="true">
            <i>⇆</i>
          </span>
          <input type="range" min={12} max={56} value={x} onChange={(e) => setX(Number(e.target.value))} aria-label="Compare old gold and the new piece" />
        </div>
        <ol className="rep-re-steps">
          {steps.map((s, i) => (
            <li key={s.title}>
              <b>
                {i + 1} · {s.title}
              </b>
              <span>{s.text}</span>
            </li>
          ))}
        </ol>
        <ul className="mt-6 grid gap-2 text-[1rem] text-glass-soft min-[900px]:grid-cols-3">
          {section.bullets?.map((b) => (
            <li key={b} className="flex gap-3">
              <span aria-hidden="true" className="mt-[0.7em] h-px w-4 shrink-0 bg-brass" />
              {b}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
