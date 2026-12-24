import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { formatInr } from '@/lib/goldRate';
import { useCurrentRate } from '@/hooks/useGoldRate';
import { whatsappUrl } from '@/services/whatsappService';
import { TrackedLink } from '../TrackedCTA';
import { WhatsAppIcon } from '../site/icons';
import { Hi } from '../site/Hi';

// "What you get": a plain calculator written like the sum printed on the scheme card.
// Left: choose and join. Right: the answer. All sums are worked out while rendering.

export const SCHEME_MIN = 500;
export const SCHEME_MAX = 100000; // TODO(owner): confirm the highest monthly amount
const STEP = 500;
const CARD_AMOUNTS = [500, 1000, 2000, 3000, 4000, 5000];
const plain = (n: number) => n.toLocaleString('en-IN');
const digits = (s: string) => s.replace(/[^\d]/g, '');

type Parsed = { ok: true; n: number; note: string } | { ok: false; note: string };

function parse(text: string): Parsed {
  const d = digits(text);
  if (!d) return { ok: false, note: 'Please type an amount, for example 1,500.' };
  const n = Number(d);
  if (n <= 0) return { ok: false, note: `Please type an amount. The lowest is ${formatInr(SCHEME_MIN)} a month.` };
  if (n < SCHEME_MIN) return { ok: false, note: `The lowest amount is ${formatInr(SCHEME_MIN)} a month.` };
  if (n > SCHEME_MAX) return { ok: false, note: `The highest amount here is ${formatInr(SCHEME_MAX)} a month. For more, please talk to Mr. Soni.` };
  return { ok: true, n, note: CARD_AMOUNTS.includes(n) ? '' : 'Your own amount. Mr. Soni will confirm it when you join.' };
}

const COINS = Array.from({ length: 14 }, (_, i) => i >= 12);

export const SchemeCalculator = ({
  heading,
  monthly,
  onMonthly,
}: {
  heading: string;
  monthly: number;
  onMonthly: (n: number) => void;
}) => {
  const [text, setText] = useState(plain(monthly));
  const parsed = parse(text);
  const rate = useCurrentRate();
  const coinsRef = useRef<HTMLDivElement>(null);

  const set = (n: number) => {
    setText(plain(n));
    onMonthly(n);
  };
  const onType = (value: string) => {
    const d = digits(value).replace(/^0+(?=\d)/, '').slice(0, 7);
    const next = d ? plain(Number(d)) : '';
    setText(next);
    const p = parse(next);
    if (p.ok) onMonthly(p.n);
  };
  const current = () => Number(digits(text)) || SCHEME_MIN;
  const minus = () => {
    const c = current();
    set(c > SCHEME_MAX ? SCHEME_MAX : Math.max(SCHEME_MIN, c - STEP));
  };
  const plus = () => {
    const c = current();
    set(c < SCHEME_MIN ? SCHEME_MIN : Math.min(SCHEME_MAX, c + STEP));
  };

  // the coins drop in again when the amount changes
  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      gsap.fromTo('i', { y: -10, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.3, stagger: 0.025, ease: 'back.out(2)' });
    },
    { scope: coinsRef, dependencies: [monthly] }
  );

  const pay = monthly * 12;
  const bonus = monthly * 2;
  const total = monthly * 14;
  const grams = rate ? total / (rate.gold.k22.price / 10) : null;
  const dim = parsed.ok ? '' : 'opacity-30';
  const atMin = parsed.ok && parsed.n <= SCHEME_MIN;
  const atMax = parsed.ok && parsed.n >= SCHEME_MAX;

  return (
    <section data-tool="scheme_calculator" aria-labelledby="sch-calc-h" data-bg="#131917" className="bg-counter py-[clamp(64px,8vw,120px)]">
      <div className="wrap">
        <div className="flex flex-col-reverse">
          <h2 id="sch-calc-h" className="kicker mt-3 text-[#c6aa78]">
            {heading}
          </h2>
          <p className="display font-bold tracking-[-0.025em] text-[clamp(2rem,4vw,3.4rem)] leading-[1.06]">How much will you get?</p>
        </div>

        <div className="sch-calc">
          <div className="sch-col">
            <p className="sch-stepno" id="sch-quick">
              <i aria-hidden="true">1</i>How much will you pay every month?
            </p>
            <div className="sch-chips" role="group" aria-labelledby="sch-quick">
              {CARD_AMOUNTS.map((a) => (
                <button key={a} type="button" className="sch-chip tabular" aria-pressed={parsed.ok && parsed.n === a} onClick={() => set(a)}>
                  {formatInr(a)}
                </button>
              ))}
            </div>

            <label className="sch-other" htmlFor="sch-amt">
              Another amount? Type it, or use − and +
            </label>
            <div className="sch-stepper">
              <button type="button" className="sch-step" onClick={minus} disabled={atMin} aria-label="₹500 less">
                −
              </button>
              <div className="sch-field">
                <span aria-hidden="true">₹</span>
                <input
                  id="sch-amt"
                  inputMode="numeric"
                  autoComplete="off"
                  value={text}
                  onChange={(e) => onType(e.target.value)}
                  onBlur={() => (text ? undefined : set(1000))}
                  aria-describedby="sch-limits sch-note"
                />
              </div>
              <button type="button" className="sch-step" onClick={plus} disabled={atMax} aria-label="₹500 more">
                +
              </button>
            </div>
            <p id="sch-limits" className="sch-limits">
              Min {formatInr(SCHEME_MIN)} · Max {formatInr(SCHEME_MAX)} a month
            </p>
            <p id="sch-note" className={`sch-note ${parsed.ok ? '' : 'is-warn'}`} aria-live="polite">
              {parsed.note || ' '}
            </p>

            <div className="sch-recap" role="note">
              <p>Before you join</p>
              <ul>
                <li>12 months, no stopping</li>
                <li>No cash refund</li>
                <li>Gold or diamond jewellery only</li>
              </ul>
              <a href="#rules">All rules ↑</a>
            </div>
            {parsed.ok ? (
              <TrackedLink
                href={whatsappUrl(`Namaste Mr. Soni, I'd like to join the Gold Dream Scheme at ${formatInr(parsed.n)} a month.`)}
                target="_blank"
                rel="noopener noreferrer"
                track={{ cta: 'whatsapp', location: 'scheme_calculator', intent: 'scheme_enquiry' }}
                className="btn btn-glass sch-join"
              >
                <span className="btn-in">
                  <WhatsAppIcon className="size-5" /> Join with {formatInr(parsed.n)} a month on WhatsApp
                </span>
              </TrackedLink>
            ) : (
              <span className="btn btn-glass sch-join opacity-40" aria-disabled="true">
                <span className="btn-in">Join on WhatsApp</span>
              </span>
            )}
          </div>

          <div className="sch-col">
            <p className="sch-stepno">
              <i aria-hidden="true">2</i>What you get
            </p>
            <div className={`sch-sum tabular transition-opacity ${dim}`} aria-live="polite" aria-atomic="true">
              <p className="sch-ln">
                <span>You pay every month</span>
                <b>{formatInr(monthly)}</b>
              </p>
              <p className="sch-ln">
                <span>× 12 months</span>
                <b>{formatInr(pay)}</b>
              </p>
              <p className="sch-ln is-bonus">
                <span>
                  + 2 months <em>free bonus</em>
                </span>
                <b>{formatInr(bonus)}</b>
              </p>
              <p className="sch-ln is-total">
                <span>= Jewellery you can buy</span>
                <b>{formatInr(total)}</b>
              </p>
              <div className="sch-coins" ref={coinsRef} aria-hidden="true">
                {COINS.map((b, i) => (
                  <i key={i} className={b ? 'is-bonus' : undefined} />
                ))}
              </div>
              <p className="sch-coinlab" aria-hidden="true">
                <span>12 you pay</span>
                <span className="is-bonus">2 free from us</span>
              </p>
              <Hi className="sch-sum-hi">{`हर महीने ${formatInr(monthly)} × 12 + बोनस ${formatInr(bonus)} = ${formatInr(total)} के गहने`}</Hi>
            </div>
            <div className={`sch-facts transition-opacity ${dim}`}>
              {grams ? (
                <p>
                  ≈ <b className="tabular">{grams < 10 ? grams.toFixed(1) : Math.round(grams).toLocaleString('en-IN')} g</b> of 22K gold at
                  today’s rate <small>(making charges and GST extra)</small>
                </p>
              ) : null}
              <p>
                Most schemes add 1 month. <b>We add 2.</b>
              </p>
            </div>
            <details className="sch-table">
              <summary>See all card amounts</summary>
              <div className="overflow-x-auto">
                <table className="tabular">
                  <thead>
                    <tr>
                      <th scope="col">Every month</th>
                      <th scope="col">You pay</th>
                      <th scope="col">We add</th>
                      <th scope="col">You get</th>
                    </tr>
                  </thead>
                  <tbody>
                    {CARD_AMOUNTS.map((a) => (
                      <tr key={a}>
                        <td>{formatInr(a)}</td>
                        <td>{formatInr(a * 12)}</td>
                        <td>{formatInr(a * 2)}</td>
                        <td>{formatInr(a * 14)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </details>
          </div>
        </div>
      </div>
    </section>
  );
};
