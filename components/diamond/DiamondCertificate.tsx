// "What to check before you buy": a sample diamond report. Tapping a line explains it.
// Desktop shows the meaning beside the report; phones open it right under the tapped line.
import { useState } from 'react';
import { flushSync } from 'react-dom';
import type { DiamondReportLine, PageSection } from '@/content/pages';
import { Hi } from '../site/Hi';

const Meaning = ({ lines, row, onRow, note, className }: { lines: DiamondReportLine[]; row: number; onRow: (i: number) => void; note?: string; className: string }) => {
  const l = lines[row];
  return (
    <div className={`dia-explain ${className}`} aria-live="polite">
      <span className="dia-explain-k">
        Line {row + 1} of {lines.length}
      </span>
      <h3>{l.label}</h3>
      <p>{l.text}</p>
      <Hi className="dia-explain-hi">{l.hi}</Hi>
      <div className="dia-nav">
        <button type="button" onClick={() => onRow(row - 1)}>
          ← Back
        </button>
        <button type="button" onClick={() => onRow(row + 1)}>
          Next line →
        </button>
      </div>
      {note ? <p className="dia-note">{note}</p> : null}
    </div>
  );
};

export const DiamondCertificate = ({ section, lines, note }: { section: PageSection; lines: DiamondReportLine[]; note: string }) => {
  const [row, setRow] = useState(0);
  // phones: the meaning opens under the tapped line, which moves the lines below it; keep the tapped
  // line where the finger is instead of letting the page jump
  const choose = (i: number, anchor?: HTMLElement | null) => {
    const next = (i + lines.length) % lines.length;
    const before = anchor?.getBoundingClientRect().top;
    flushSync(() => setRow(next));
    if (window.innerWidth >= 900) return;
    if (anchor && before !== undefined) window.scrollBy(0, anchor.getBoundingClientRect().top - before);
    else document.querySelector('.dia-row[aria-pressed="true"]')?.scrollIntoView({ block: 'nearest' });
  };
  const go = (i: number) => choose(i);
  // the first bullet is the certificate itself (the report below); the rest stay as a short checklist
  const alsoCheck = section.bullets?.slice(1) ?? [];

  return (
    <section aria-labelledby="dia-cert-h" data-bg="#17392d" className="velvet-ground py-[clamp(56px,7vw,104px)]">
      <div className="wrap">
        <div className="flex flex-col-reverse">
          <h2 id="dia-cert-h" className="kicker mt-3 text-brass-hi">
            {section.heading}
          </h2>
          <p className="display font-bold tracking-[-0.025em] text-[clamp(2rem,4vw,3.4rem)] leading-[1.06] text-brass-hi">Read your certificate.</p>
        </div>
        <p className="mt-4 max-w-[60ch] text-[clamp(1rem,1.2vw,1.12rem)] font-light leading-relaxed text-glass-soft">
          Every diamond piece we sell comes with its certificate. Tap a line to see what it means.
        </p>
        <div className="dia-certgrid">
          <div>
            <div className="dia-report" aria-label="Sample diamond report">
              <span className="dia-sample">Sample</span>
              <div className="dia-rhead">
                <b>Diamond Report</b>
                <span className="dia-seal" aria-hidden="true">
                  Lab
                  <br />
                  logo
                </span>
              </div>
              <div role="group" aria-label="Report lines">
                {lines.map((l, i) => (
                  <div key={l.label}>
                    <button type="button" className="dia-row" aria-pressed={i === row} onClick={(e) => choose(i, e.currentTarget)}>
                      <span className="dia-dot" aria-hidden="true">
                        {i + 1}
                      </span>
                      <span className="dia-lb">{l.label}</span>
                      <b>{l.value}</b>
                    </button>
                    {i === row ? <Meaning lines={lines} row={row} onRow={go} className="is-inline" /> : null}
                  </div>
                ))}
              </div>
            </div>
            {alsoCheck.length ? (
              <div className="dia-also">
                <p>Also check</p>
                <ul>
                  {alsoCheck.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
          <Meaning lines={lines} row={row} onRow={go} note={note} className="is-side" />
        </div>
      </div>
    </section>
  );
};
