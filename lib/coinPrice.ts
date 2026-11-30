import type { GoldRate } from './goldRate';

export type CoinMetal = 'gold' | 'silver';

/** GST on gold and silver coins */
export const COIN_GST = 0.03;

/** Market rate per gram: 24K (999) gold from the per-10 g rate, 999 silver from the per-kg rate. */
export function perGram(rate: GoldRate | null, metal: CoinMetal): number | null {
  if (!rate) return null;
  if (metal === 'gold') return rate.gold.k24.price / 10;
  return rate.silver ? rate.silver.price / 1000 : null;
}

/**
 * A coin's gold (or silver) value at today's market rate, plus 3% GST.
 * The minting and packing charge is not included: the shop quotes it on WhatsApp.
 */
export function coinPrice(rate: GoldRate | null, metal: CoinMetal, grams: number, qty = 1) {
  const g = perGram(rate, metal);
  if (g === null) return null;
  const totalGrams = grams * qty;
  // round each line to the rupee first, so the lines on the slip add up to the total shown
  const value = Math.round(g * totalGrams);
  const gst = Math.round(value * COIN_GST);
  return { perGram: g, totalGrams, value, gst, total: value + gst };
}
