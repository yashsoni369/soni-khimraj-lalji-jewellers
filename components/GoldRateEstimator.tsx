// Gold-rate page: pick a purity and a weight; the slip shows the gold value at today's market rate + 3% GST.
// Making charges are never shown as a number: the shop quotes them on WhatsApp.
import { useState } from 'react';
import { COIN_GST } from '@/lib/coinPrice';
import { formatDayMonth, formatInr, type GoldRate } from '@/lib/goldRate';
import { useCurrentRate } from '@/hooks/useGoldRate';
import { whatsappUrl } from '@/services/whatsappService';
import { cleanWeight } from './coins/CoinCalculator';
import { TrackedLink } from './TrackedCTA';
import { WhatsAppIcon } from './site/icons';

const PURITIES = [
  { key: 'k24', name: '24K', fine: '999' },
  { key: 'k22', name: '22K', fine: '916' },
  { key: 'k18', name: '18K', fine: '750' },
] as const;
const WEIGHTS = [5, 10, 20, 50];
const MAX_GRAMS = 1000;

export const GoldRateEstimator = ({ rate: loaderRate }: { rate: GoldRate | null }) => {
  const rate = useCurrentRate(loaderRate);
  const [purity, setPurity] = useState<(typeof PURITIES)[number]>(PURITIES[1]);
  const [text, setText] = useState('10');
  if (!rate) return null;

  const grams = Number(text);
  const ok = grams > 0 && grams <= MAX_GRAMS;
  const perGram = rate.gold[purity.key].price / 10;
  const value = Math.round(perGram * grams);
  const gst = Math.round(value * COIN_GST);
  const label = `${grams.toLocaleString('en-IN', { maximumFractionDigits: 2 })} g of ${purity.name} (${purity.fine}) gold`;

  return (
    <section data-tool="gold_estimator" aria-labelledby="rate-calc-h" data-bg="#131917" className="bg-counter py-[clamp(56px,7vw,104px)]">
      <div className="wrap">
        <div className="flex flex-col-reverse">
          <h2 id="rate-calc-h" className="kicker mt-3 text-[#c6aa78]">
            Gold jewellery price calculator
          </h2>
          <p className="display font-bold tracking-[-0.025em] text-[clamp(2rem,4vw,3.4rem)] leading-[1.2]">What will my gold cost today?</p>
        </div>

        <div className="coin-calc">
          <div className="coin-col">
            <div className="coin-group">
              <p className="coin-stepno" id="rate-l-purity">
                <i aria-hidden="true">1</i>Which gold?
              </p>
              <div className="coin-seg !grid-cols-3" role="group" aria-labelledby="rate-l-purity">
                {PURITIES.map((p) => (
                  <button key={p.key} type="button" className="coin-opt" aria-pressed={purity.key === p.key} onClick={() => setPurity(p)}>
                    {p.name}
                    <small>{p.fine}</small>
                  </button>
                ))}
              </div>
            </div>
            <div className="coin-group">
              <p className="coin-stepno" id="rate-l-wt">
                <i aria-hidden="true">2</i>How many grams?
              </p>
              <div className="coin-chips" role="group" aria-labelledby="rate-l-wt">
                {WEIGHTS.map((w) => (
                  <button key={w} type="button" className="coin-chip tabular" aria-pressed={grams === w} onClick={() => setText(String(w))}>
                    {w} g
                  </button>
                ))}
              </div>
              <label className="coin-other" htmlFor="rate-wt">
                Other weight (grams)
              </label>
              <div className="coin-field">
                <input id="rate-wt" inputMode="decimal" autoComplete="off" value={text} onChange={(e) => setText(cleanWeight(e.target.value))} aria-describedby="rate-wnote" />
                <span>g</span>
              </div>
              <p id="rate-wnote" className={`coin-note ${ok ? '' : 'is-warn'}`} aria-live="polite">
                {ok ? ' ' : `Please type a weight from 0.1 to ${MAX_GRAMS.toLocaleString('en-IN')} g.`}
              </p>
            </div>
          </div>

          <div className="coin-col">
            <div className={`coin-slip tabular ${ok ? '' : 'opacity-40'}`} aria-live="polite" aria-atomic="true">
              <p className="coin-slip-h">
                <span>Gold value today</span>
                <small>Market rate · {formatDayMonth(rate.date)}</small>
              </p>
              {ok ? (
                <>
                  <p className="coin-ln">
                    <span>{purity.name} gold rate, 1 gram</span>
                    <b>{formatInr(perGram)}</b>
                  </p>
                  <p className="coin-ln">
                    <span>× {grams.toLocaleString('en-IN', { maximumFractionDigits: 2 })} g</span>
                    <b>{formatInr(value)}</b>
                  </p>
                  <p className="coin-ln">
                    <span>+ 3% GST</span>
                    <b>{formatInr(gst)}</b>
                  </p>
                  <p className="coin-ln is-total">
                    <span>= About</span>
                    <b>{formatInr(value + gst)}</b>
                  </p>
                  <p className="coin-ln is-plus">
                    <span>+ making charges, and stones if any</span>
                    <span>ask us</span>
                  </p>
                </>
              ) : (
                <p className="coin-slip-wait">Choose a weight to see the value.</p>
              )}
              <p className="coin-slip-small">An estimate at today’s market rate. The final price depends on the design; Mr. Soni will tell you on WhatsApp.</p>
            </div>
            {ok ? (
              <TrackedLink
                href={whatsappUrl(`Namaste Mr. Soni, what would jewellery with ${label} cost today, including making charges?`)}
                target="_blank"
                rel="noopener noreferrer"
                track={{ cta: 'whatsapp', location: 'gold_estimator', intent: 'gold_rate' }}
                className="btn btn-glass coin-join px-7"
              >
                <span className="btn-in">
                  <WhatsAppIcon className="size-5" /> Ask the full price on WhatsApp
                </span>
              </TrackedLink>
            ) : (
              <span className="btn btn-glass coin-join px-7 opacity-40" aria-disabled="true">
                <span className="btn-in">Ask the full price on WhatsApp</span>
              </span>
            )}
          </div>
          {/* phones: the total stays in sight while you change the controls above the slip */}
          <p className="coin-mini tabular" aria-hidden="true">
            <span>{ok ? `${grams.toLocaleString('en-IN', { maximumFractionDigits: 2 })} g · ${purity.name}` : `Weight: 0.1 to ${MAX_GRAMS.toLocaleString('en-IN')} g`}</span>
            <b className="whitespace-nowrap">{ok ? `≈ ${formatInr(value + gst)}` : ''}</b>
          </p>
        </div>
      </div>
    </section>
  );
};
