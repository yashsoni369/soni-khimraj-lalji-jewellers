// Hero box: today's gold coin prices for the usual weights (market rate + 3% GST).
// The prices are in the server HTML (the coins page is rendered on request with the rate).
import { formatDayMonth, formatInr } from '@/lib/goldRate';
import { coinPrice } from '@/lib/coinPrice';
import { useCurrentRate, useLoaderRate } from '@/hooks/useGoldRate';
import { Hi } from '../site/Hi';

export const COINS_PICK_EVENT = 'coins:pick';
export type CoinsPick = { metal: 'gold' | 'silver'; weight: number };

export const pickCoin = (detail: CoinsPick) => {
  window.dispatchEvent(new CustomEvent<CoinsPick>(COINS_PICK_EVENT, { detail }));
};

export const CoinPriceBox = ({ weights, hi }: { weights: number[]; hi: string }) => {
  const rate = useCurrentRate(useLoaderRate());
  return (
    <>
      <Hi className="mt-2 text-[1.1rem] text-[#c6aa78]">{hi}</Hi>
      <div className="coin-today tabular">
        <p className="coin-today-top">
          <span>Today’s gold coin prices · 24K · with 3% GST</span>
          {rate ? <b>Market rate · {formatDayMonth(rate.date)}</b> : null}
        </p>
        {rate ? (
          <ul className="coin-prices">
            {weights.map((w) => {
              const p = coinPrice(rate, 'gold', w);
              return (
                <li key={w}>
                  <a
                    href="#calc"
                    onClick={(e) => {
                      e.preventDefault();
                      pickCoin({ metal: 'gold', weight: w });
                    }}
                  >
                    <span>{w} g</span>
                    <b>{p ? formatInr(p.total) : '—'}</b>
                  </a>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="coin-today-wait">Ask us on WhatsApp for today’s coin prices.</p>
        )}
        <p className="coin-today-note">
          Plus a small minting charge. Tap a weight to see the full price. ·{' '}
          <a href="#gifts">Coins for gifts ↓</a>
        </p>
      </div>
    </>
  );
};
