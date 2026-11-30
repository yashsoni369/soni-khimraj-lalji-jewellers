// Gold & Silver Coins body: sizes → calculator → gifts → coin vs jewellery.
// Holds the calculator state, so coin taps, the hero prices and "Price this" all fill it in.
import { useEffect, useState } from 'react';
import type { CoinOccasion, ServicePageContent } from '@/content/pages';
import type { CoinMetal } from '@/lib/coinPrice';
import { useCurrentRate, useLoaderRate } from '@/hooks/useGoldRate';
import { CoinDefs } from './CoinArt';
import { CoinSizes } from './CoinSizes';
import { CoinCalculator, COIN_QTY_MAX, parseWeight } from './CoinCalculator';
import { CoinGifts } from './CoinGifts';
import { CoinVsJewellery } from './CoinVsJewellery';
import { COINS_PICK_EVENT, type CoinsPick } from './CoinPriceBox';

// phones: bring the price slip itself into view (the controls sit above it); desktop shows both columns
const scrollToCalc = () => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const phone = window.innerWidth < 900;
  const el = phone ? document.querySelector('.coin-slip') : document.getElementById('calc');
  el?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: phone ? 'center' : 'start' });
};

export const CoinsBody = ({ content }: { content: ServicePageContent }) => {
  const coins = content.coins!;
  const [keep, priced, versus, gifts] = content.sections;
  const rate = useCurrentRate(useLoaderRate());
  const [metal, setMetal] = useState<CoinMetal>('gold');
  const [weightText, setWeightText] = useState('5');
  const [qty, setQty] = useState(1);
  const [occasion, setOccasion] = useState(() => Math.max(0, coins.occasions.findIndex((o) => o.id === 'diwali')));

  const pick = (m: CoinMetal, w: number) => {
    setMetal(m);
    setWeightText(String(w));
    scrollToCalc();
  };

  // the hero price box sits outside this component; it asks for a weight with an event
  useEffect(() => {
    const onPick = (e: Event) => {
      const { metal: m, weight } = (e as CustomEvent<CoinsPick>).detail;
      setMetal(m);
      setWeightText(String(weight));
      scrollToCalc();
    };
    window.addEventListener(COINS_PICK_EVENT, onPick);
    return () => window.removeEventListener(COINS_PICK_EVENT, onPick);
  }, []);

  const changeMetal = (m: CoinMetal) => {
    if (m === metal) return;
    setMetal(m);
    setWeightText(String(coins.weights[m][m === 'gold' ? 2 : 0]));
  };
  const parsed = parseWeight(weightText, metal, coins.limits[metal], coins.weights[metal]);
  const selectedGold = metal === 'gold' && parsed.ok ? parsed.n : null;

  return (
    <>
      <CoinDefs />
      <CoinSizes section={keep} weights={coins.weights.gold} sizeMm={coins.sizeMm} selected={selectedGold} onPick={(w) => pick('gold', w)} />
      <CoinCalculator
        section={priced}
        rate={rate}
        metal={metal}
        weightText={weightText}
        qty={qty}
        weights={coins.weights}
        limits={coins.limits}
        onMetal={changeMetal}
        onWeightText={setWeightText}
        onQty={(n) => setQty(Math.min(COIN_QTY_MAX, Math.max(1, n)))}
      />
      <CoinGifts
        section={gifts}
        occasions={coins.occasions}
        active={occasion}
        sizeMm={coins.sizeMm}
        onActive={setOccasion}
        onPrice={(o: CoinOccasion) => pick(o.metal, o.weight)}
      />
      <CoinVsJewellery section={versus} compare={coins.compare} />
    </>
  );
};
