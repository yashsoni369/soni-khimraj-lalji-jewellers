// "How a coin is priced": choose gold or silver, a weight and how many; the price slip shows the
// metal value at today's market rate + 3% GST. The minting charge is quoted on WhatsApp.
import type { GoldRate } from '@/lib/goldRate';
import { formatDayMonth, formatInr } from '@/lib/goldRate';
import { coinPrice, type CoinMetal } from '@/lib/coinPrice';
import type { PageSection } from '@/content/pages';
import { whatsappUrl } from '@/services/whatsappService';
import { TrackedLink } from '../TrackedCTA';
import { WhatsAppIcon } from '../site/icons';
import { Hi } from '../site/Hi';

export const COIN_QTY_MAX = 50;

type Parsed = { ok: true; n: number; note: string } | { ok: false; note: string; ask?: number };

export function parseWeight(text: string, metal: CoinMetal, limits: [number, number], usual: number[]): Parsed {
  const v = text.replace(/[^\d.]/g, '');
  const n = Number(v);
  const [lo, hi] = limits;
  if (!v || !Number.isFinite(n) || n <= 0) return { ok: false, note: 'Please type a weight, for example 5.' };
  if (n < lo) return { ok: false, note: `The smallest ${metal} coin here is ${lo} g.` };
  if (n > hi) return { ok: false, note: `For coins over ${hi.toLocaleString('en-IN')} g, please ask Mr. Soni.`, ask: n };
  return { ok: true, n, note: usual.includes(n) ? '' : 'Ask us if this weight is in stock.' };
}

/** digits and one decimal point, at most 2 decimals */
export const cleanWeight = (raw: string) => {
  let v = raw.replace(/[^\d.]/g, '');
  const i = v.indexOf('.');
  if (i >= 0) v = v.slice(0, i + 1) + v.slice(i + 1).replace(/\./g, '').slice(0, 2);
  return v.slice(0, 7);
};

const grams = (n: number) => n.toLocaleString('en-IN', { maximumFractionDigits: 2 });

export const CoinCalculator = ({
  section,
  rate,
  metal,
  weightText,
  qty,
  weights,
  limits,
  onMetal,
  onWeightText,
  onQty,
}: {
  section: PageSection;
  rate: GoldRate | null;
  metal: CoinMetal;
  weightText: string;
  qty: number;
  weights: Record<CoinMetal, number[]>;
  limits: Record<CoinMetal, [number, number]>;
  onMetal: (m: CoinMetal) => void;
  onWeightText: (t: string) => void;
  onQty: (n: number) => void;
}) => {
  const parsed = parseWeight(weightText, metal, limits[metal], weights[metal]);
  const price = parsed.ok ? coinPrice(rate, metal, parsed.n, qty) : null;
  const gold = metal === 'gold';
  const [lo, hi] = limits[metal];
  const ask = 'ask' in parsed ? parsed.ask : undefined;
  const label = parsed.ok ? `${qty} × ${grams(parsed.n)} g ${metal} coin${qty > 1 ? 's' : ''}` : '';

  return (
    <section id="calc" data-tool="coin_calculator" aria-labelledby="coin-calc-h" data-bg="#131917" className="bg-counter py-[clamp(56px,7vw,104px)]">
      <div className="wrap">
        <div className="flex flex-col-reverse">
          <h2 id="coin-calc-h" className="kicker mt-3 text-[#c6aa78]">
            {section.heading}
          </h2>
          <p className="display font-bold tracking-[-0.025em] text-[clamp(2rem,4vw,3.4rem)] leading-[1.06]">What will my coin cost today?</p>
        </div>
        {section.paragraphs?.map((p) => (
          <p key={p} className="mt-5 max-w-[66ch] text-[clamp(1rem,1.2vw,1.12rem)] font-light leading-relaxed text-glass-soft">
            {p}
          </p>
        ))}

        <div className="coin-calc">
          <div className="coin-col">
            <div className="coin-group">
              <p className="coin-stepno" id="coin-l-metal">
                <i aria-hidden="true">1</i>Gold or silver?
              </p>
              <div className="coin-seg" role="group" aria-labelledby="coin-l-metal">
                {(['gold', 'silver'] as const).map((m) => (
                  <button key={m} type="button" className="coin-opt" aria-pressed={metal === m} onClick={() => onMetal(m)}>
                    {m === 'gold' ? 'Gold' : 'Silver'}
                    <small>{m === 'gold' ? '24K · 999.9' : '999.9'}</small>
                  </button>
                ))}
              </div>
            </div>
            <div className="coin-group">
              <p className="coin-stepno" id="coin-l-wt">
                <i aria-hidden="true">2</i>Weight of one coin
              </p>
              <div className="coin-chips" role="group" aria-labelledby="coin-l-wt">
                {weights[metal].map((w) => (
                  <button key={w} type="button" className="coin-chip tabular" aria-pressed={parsed.ok && parsed.n === w} onClick={() => onWeightText(String(w))}>
                    {w} g
                  </button>
                ))}
              </div>
              <label className="coin-other" htmlFor="coin-wt">
                Other weight (grams)
              </label>
              <div className="coin-field">
                <input
                  id="coin-wt"
                  inputMode="decimal"
                  autoComplete="off"
                  value={weightText}
                  onChange={(e) => onWeightText(cleanWeight(e.target.value))}
                  aria-describedby="coin-wlim coin-wnote"
                />
                <span>g</span>
              </div>
              <p id="coin-wlim" className="coin-limits">
                Min {lo} g · Max {hi.toLocaleString('en-IN')} g a coin
              </p>
              <p id="coin-wnote" className={`coin-note ${parsed.ok ? '' : 'is-warn'}`} aria-live="polite">
                {parsed.note || ' '}
              </p>
            </div>
            <div className="coin-group">
              <p className="coin-stepno" id="coin-l-qty">
                <i aria-hidden="true">3</i>How many coins?
              </p>
              <div className="coin-stepper" role="group" aria-labelledby="coin-l-qty">
                <button type="button" className="coin-step" aria-label="One less" disabled={qty <= 1} onClick={() => onQty(qty - 1)}>
                  −
                </button>
                <output className="coin-qty tabular" aria-live="polite">
                  {qty}
                </output>
                <button type="button" className="coin-step" aria-label="One more" disabled={qty >= COIN_QTY_MAX} onClick={() => onQty(qty + 1)}>
                  +
                </button>
              </div>
              <p className="coin-limits">1 to {COIN_QTY_MAX} coins</p>
            </div>
          </div>

          <div className="coin-col">
            <div className={`coin-slip tabular ${parsed.ok ? '' : 'opacity-40'}`} aria-live="polite" aria-atomic="true">
              <p className="coin-slip-h">
                <span>Today’s coin price</span>
                {rate ? <small>Market rate · {formatDayMonth(rate.date)}</small> : null}
              </p>
              {price && parsed.ok ? (
                <>
                  <p className="coin-ln">
                    <span>{gold ? '24K gold rate, 1 gram' : '999 silver rate, 1 gram'}</span>
                    <b>₹{price.perGram.toLocaleString('en-IN', { maximumFractionDigits: gold ? 0 : 2 })}</b>
                  </p>
                  <p className="coin-ln">
                    <span>
                      × {grams(price.totalGrams)} g{qty > 1 ? ` (${qty} × ${grams(parsed.n)} g)` : ''}
                    </span>
                    <b>{formatInr(price.value)}</b>
                  </p>
                  <p className="coin-ln">
                    <span>+ 3% GST</span>
                    <b>{formatInr(price.gst)}</b>
                  </p>
                  <p className="coin-ln is-total">
                    <span>= About</span>
                    <b>{formatInr(price.total)}</b>
                  </p>
                  <p className="coin-ln is-plus">
                    <span>+ a small minting and packing charge</span>
                    <span>ask us</span>
                  </p>
                  <Hi className="coin-slip-hi">
                    {`${qty > 1 ? `${qty} × ` : ''}${grams(parsed.n)} ग्राम ${gold ? 'सोना' : 'चांदी'} × आज का रेट + 3% GST = लगभग ${formatInr(price.total)} (मेकिंग चार्ज अलग)`}
                  </Hi>
                </>
              ) : (
                <p className="coin-slip-wait">{rate ? 'Choose a weight to see the price.' : 'Ask us on WhatsApp for today’s price of this coin.'}</p>
              )}
              <p className="coin-slip-small">The coin’s metal value at today’s market rate. Our exact price for the coin in stock is on WhatsApp.</p>
            </div>
            {parsed.ok ? (
              <TrackedLink
                href={whatsappUrl(`Namaste Mr. Soni, what is today's price for ${label}?`)}
                target="_blank"
                rel="noopener noreferrer"
                track={{ cta: 'whatsapp', location: 'coin_calculator', intent: 'coin_enquiry', category: metal }}
                className="btn btn-glass coin-join px-7"
              >
                <span className="btn-in">
                  <WhatsAppIcon className="size-5" /> Ask today’s price for {label}
                </span>
              </TrackedLink>
            ) : ask ? (
              <TrackedLink
                href={whatsappUrl(`Namaste Mr. Soni, I'd like a ${grams(ask)} g ${metal} coin. What is today's price?`)}
                target="_blank"
                rel="noopener noreferrer"
                track={{ cta: 'whatsapp', location: 'coin_calculator', intent: 'coin_enquiry', category: metal }}
                className="btn btn-glass coin-join px-7"
              >
                <span className="btn-in">
                  <WhatsAppIcon className="size-5" /> Ask Mr. Soni about {grams(ask)} g
                </span>
              </TrackedLink>
            ) : (
              <span className="btn btn-glass coin-join px-7 opacity-40" aria-disabled="true">
                <span className="btn-in">Ask today’s price on WhatsApp</span>
              </span>
            )}
          </div>
          {/* phones: the total stays in sight while you change the controls above the slip */}
          <p className="coin-mini tabular" aria-hidden="true">
            <span>{parsed.ok ? label : 'Choose a weight'}</span>
            <b>{price && parsed.ok ? `≈ ${formatInr(price.total)}` : ''}</b>
          </p>
        </div>
      </div>
    </section>
  );
};
