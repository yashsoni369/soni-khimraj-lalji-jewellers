// "How it works": three steps beside a repair slip. Drop-off shows the weight taken in front of you;
// Pickup adds what was put in (solder) and the weight at pickup, and stamps it collected.
import { useRef, useState } from 'react';
import type { PageSection, RepairContent } from '@/content/pages';
import { Hi } from '../site/Hi';

const g3 = (n: number) => `${n.toFixed(3)} g`;

export const RepairSlip = ({ section, repair }: { section: PageSection; repair: RepairContent }) => {
  const [out, setOut] = useState(false);
  const lcd = useRef<HTMLSpanElement>(null);
  const { slip } = repair;
  const weightOut = slip.weightIn + slip.added;

  // the scale counts up to the new reading when the slip is switched (skipped with reduced motion)
  const show = (o: boolean) => {
    setOut(o);
    const el = lcd.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const to = o ? weightOut : slip.weightIn;
    const t0 = performance.now();
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / 700);
      el.textContent = g3(to * (1 - (1 - k) ** 3));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  return (
    <section aria-labelledby="rep-how-h" data-bg="#131917" className="bg-counter py-[clamp(56px,7vw,104px)]">
      <div className="wrap grid items-center gap-[clamp(24px,4vw,64px)] min-[900px]:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <div>
          <div className="flex flex-col-reverse">
            <h2 id="rep-how-h" className="kicker mt-3 text-[#c6aa78]">
              {section.heading}
            </h2>
            <p className="display font-bold tracking-[-0.025em] text-[clamp(2rem,4vw,3.4rem)] leading-[1.06]">Weighed in front of you.</p>
          </div>
          <p className="mt-4 max-w-[56ch] text-[clamp(1rem,1.2vw,1.12rem)] font-light leading-relaxed text-glass-soft">
            You see the weight when you hand it over, and again when you collect it.
          </p>
          <ol className="rep-steps">
            {section.bullets?.map((b, i) => (
              <li key={b} className={(out ? i === 3 : i < 2) ? 'is-on' : ''}>
                <b>{repair.steps[i]}</b>
                {b}
              </li>
            ))}
          </ol>
          <Hi className="text-[#c6aa78]">{repair.slipHi}</Hi>
        </div>
        <div>
          <div className="rep-toggle" role="group" aria-label="Show the slip at">
            <button type="button" aria-pressed={!out} onClick={() => show(false)}>
              Drop-off
            </button>
            <button type="button" aria-pressed={out} onClick={() => show(true)}>
              Pickup
            </button>
          </div>
          <div className={`rep-slip ${out ? 'is-out' : ''}`}>
            <p className="rep-slip-h">Repair Slip</p>
            <p className="rep-slip-sub">Soni Khimraj Lalji Jewellers · Jivdaya Lane, Ghatkopar West</p>
            <div className="rep-scale">
              <small>Scale</small>
              <span ref={lcd} className="rep-lcd tabular">
                {g3(out ? weightOut : slip.weightIn)}
              </span>
            </div>
            <dl>
              <div className="rep-srow">
                <dt>Piece</dt>
                <dd>{slip.piece}</dd>
              </div>
              <div className="rep-srow">
                <dt>Weight when given</dt>
                <dd className="tabular">{g3(slip.weightIn)}</dd>
              </div>
              <div className="rep-srow">
                <dt>Work</dt>
                <dd>{slip.work}</dd>
              </div>
              <div className="rep-srow">
                <dt>Ready on</dt>
                <dd>{slip.ready}</dd>
              </div>
              <div className={`rep-srow ${out ? '' : 'is-dim'}`}>
                <dt>Gold added (solder)</dt>
                <dd className="tabular">{out ? `+ ${g3(slip.added)}` : '—'}</dd>
              </div>
              <div className={`rep-srow is-total ${out ? '' : 'is-dim'}`}>
                <dt>Weight at pickup</dt>
                <dd className="tabular">{out ? g3(weightOut) : '—'}</dd>
              </div>
            </dl>
            <p className="rep-sign">
              <span>
                Customer: <b>{slip.customer}</b>
              </span>
              <span>
                Shop: <b>{slip.shop}</b>
              </span>
            </p>
            <span className="rep-stamp" aria-hidden="true">
              Collected
            </span>
          </div>
          <p className="mt-4 text-[0.95rem] leading-relaxed text-glass-mute">
            Example slip. Soldering adds a tiny amount of gold; polishing removes a tiny amount. Both are shown on the slip.
          </p>
        </div>
      </div>
    </section>
  );
};
