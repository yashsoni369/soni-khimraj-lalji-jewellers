import { useLayoutEffect, useState } from 'react';
import type { ServicePageContent } from '@/content/pages';
import { formatInr } from '@/lib/goldRate';
import { useIndiaToday } from '@/hooks/useIndiaToday';
import { Hi } from '../site/Hi';

type Step = NonNullable<ServicePageContent['scheme']>['steps'][number];

// "How the scheme works": the shop's real scheme card, opened. The server HTML has every row
// filled in (12 payments + 2 bonus months). The motion layer ([data-scheme-how]) empties the rows
// and writes them in again as you scroll, and reports progress with a `scheme:progress` event, so
// React owns all the text here and GSAP only touches clip-path, the signatures and the stamps.

export const SCHEME_PROGRESS_EVENT = 'scheme:progress';
export type SchemeProgress = { months: number; bonus: number };

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const SIGS = [
  'M2 13 C7 2 11 3 12 11 S19 18 23 7 S31 3 33 11 S41 15 47 5',
  'M2 12 C6 4 10 4 12 12 S20 17 24 8 S30 4 34 12 S42 14 46 6',
  'M2 14 C8 3 12 3 13 12 S21 16 25 6 S32 5 35 13 S43 13 47 4',
];

/** 14 rows from this month: 12 payments on the 5th (a sample date), then 2 bonus months. */
function rowsFrom(today: string) {
  const [y, m] = today.split('-').map(Number);
  return Array.from({ length: 14 }, (_, k) => {
    const d = new Date(Date.UTC(y, m - 1 + k, 5));
    const mm = d.getUTCMonth();
    return {
      key: `${d.getUTCFullYear()}-${mm}`,
      month: `${MONTHS[mm]} ${d.getUTCFullYear()}`,
      date: `05/${String(mm + 1).padStart(2, '0')}/${String(d.getUTCFullYear()).slice(2)}`,
      bonus: k >= 12,
    };
  });
}

const FULL: SchemeProgress = { months: 12, bonus: 2 };

export const SchemeCard = ({
  heading,
  steps,
  monthly,
  loaderToday,
}: {
  heading: string;
  steps: Step[];
  monthly: number;
  loaderToday: string;
}) => {
  const today = useIndiaToday(loaderToday);
  const rows = rowsFrom(today);
  const [progress, setProgress] = useState<SchemeProgress>(FULL);

  // a layout effect, so the listener exists before the motion layer (after <Outlet/>) reports 0 paid
  useLayoutEffect(() => {
    const onProgress = (e: Event) => {
      const { months, bonus } = (e as CustomEvent<SchemeProgress>).detail;
      setProgress((p) => (p.months === months && p.bonus === bonus ? p : { months, bonus }));
    };
    window.addEventListener(SCHEME_PROGRESS_EVENT, onProgress);
    return () => window.removeEventListener(SCHEME_PROGRESS_EVENT, onProgress);
  }, []);

  const { months, bonus } = progress;
  const step = months === 0 ? 0 : bonus === 0 ? 1 : bonus === 1 ? 2 : 3;
  const pill = bonus ? `12 paid + ${bonus} bonus` : months ? `${months} of 12 paid · ${rows[months - 1].month}` : 'Card opened';
  const amount = formatInr(monthly);

  return (
    <section
      aria-labelledby="sch-how-h"
      data-scheme-how
      data-bg="#17392d"
      className="velvet-ground relative overflow-clip"
    >
      <div className="wrap grid min-h-[calc(100svh-var(--hdr))] items-center gap-x-[clamp(28px,4vw,64px)] gap-y-10 py-[clamp(40px,5vw,80px)] lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)]">
        <div>
          <div className="flex flex-col-reverse">
            <h2 id="sch-how-h" className="kicker mt-3 text-brass-hi">
              {heading}
            </h2>
            <p className="display font-bold tracking-[-0.025em] text-[clamp(2rem,3.6vw,3.4rem)] leading-[1.06] text-brass-hi">
              One entry a month on your card.
            </p>
          </div>
          <ol className="sch-steps">
            {steps.map((s, i) => (
              <li key={s.title} className={i <= step ? 'is-on' : undefined}>
                <span className="sch-stepno" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <strong>{s.title}</strong>
                  <span>{s.text}</span>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="relative" data-scheme-card>
          <span className="sch-pill tabular" aria-hidden="true">
            {pill}
          </span>
          <div className="sch-card">
            <div className="sch-panel sch-front">
              <img className="sch-logo" src="/images/scheme/logo-maroon.png" width={320} height={141} alt="" loading="lazy" decoding="async" />
              <p className="sch-t-en">Gold Dream Scheme</p>
              <Hi className="sch-t-hi">गोल्ड ड्रीम स्कीम</Hi>
              <p className="sch-org">Organised by</p>
              <p className="sch-shop">Soni Khimraj Lalji Jewellers</p>
              <Hi className="sch-shop-hi">सोनी खिमराज लालजी ज्वेलर्स</Hi>
              <p className="sch-addr">
                Dr. Lakhani Estate, Jivdaya Lane,
                <br />
                opp. Savla Hospital, Ghatkopar (W), Mumbai 400086
              </p>
              <p className="sch-addr">@sonikhimrajlalji</p>
              <div className="sch-fields">
                <p>
                  Member no. <span className="sch-line">GDS-0427</span>
                </p>
                <p>
                  Name <span className="sch-line">Your name</span>
                </p>
                <p>
                  Monthly <span className="sch-line tabular">{amount}</span>
                </p>
              </div>
              <span className="sch-sample">Sample card</span>
            </div>
            <div className="sch-panel sch-ledger">
              <table>
                <caption className="sr-only">Example scheme card: 12 monthly payments written in with the date, then 2 bonus months</caption>
                <thead>
                  <tr>
                    <th scope="col">Month</th>
                    <th scope="col">Date</th>
                    <th scope="col">Amount</th>
                    <th scope="col">Sign</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r, k) => (
                    <tr key={r.key} data-sch-row className={r.bonus ? 'is-bonus' : undefined}>
                      <th scope="row">
                        {r.month}
                        {r.bonus ? ' ★' : ''}
                      </th>
                      <td>
                        <span className="sch-hand" data-w>
                          {r.bonus ? 'Bonus' : r.date}
                        </span>
                      </td>
                      <td>
                        <span className="sch-hand tabular" data-w>
                          {r.bonus ? '+' : ''}
                          {amount}
                        </span>
                      </td>
                      <td>
                        {r.bonus ? (
                          <span className="sch-seal" data-seal>
                            BONUS
                          </span>
                        ) : (
                          <svg className="sch-sig" viewBox="0 0 49 18" aria-hidden="true">
                            <path d={SIGS[k % 3]} />
                          </svg>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="sch-totals tabular" aria-live="polite">
            <p>
              Paid<b>{formatInr(monthly * months)}</b>
            </p>
            <p>
              Bonus<b>{formatInr(monthly * bonus)}</b>
            </p>
            <p className="is-total">
              For jewellery<b>{formatInr(monthly * (months + bonus))}</b>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
