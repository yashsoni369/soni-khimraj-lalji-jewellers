// The nine navratna stones, the rashi pairings, and naam rashi: a first name's first sound gives the rashi.

export type StoneKey = 'ruby' | 'pearl' | 'coral' | 'emerald' | 'yellow' | 'diamond' | 'blue' | 'gomed' | 'cats';

export type Stone = {
  name: string;
  hindi: string;
  deva: string;
  colour: string;
  planet: string;
  day: string;
  finger: string;
  metal: string;
  /** strong stones: ask an astrologer before wearing */
  strong?: boolean;
};

export const STONES: Record<StoneKey, Stone> = {
  ruby: { name: 'Ruby', hindi: 'Manik', deva: 'माणिक', colour: '#a3162b', planet: 'Sun · सूर्य', day: 'Sunday', finger: 'Ring finger', metal: 'Gold', strong: true },
  pearl: { name: 'Pearl', hindi: 'Moti', deva: 'मोती', colour: '#ece4d4', planet: 'Moon · चंद्र', day: 'Monday', finger: 'Little finger', metal: 'Silver' },
  coral: { name: 'Red coral', hindi: 'Moonga', deva: 'मूंगा', colour: '#c8453b', planet: 'Mars · मंगल', day: 'Tuesday', finger: 'Ring finger', metal: 'Gold or copper' },
  emerald: { name: 'Emerald', hindi: 'Panna', deva: 'पन्ना', colour: '#1f8a5b', planet: 'Mercury · बुध', day: 'Wednesday', finger: 'Little finger', metal: 'Gold' },
  yellow: { name: 'Yellow sapphire', hindi: 'Pukhraj', deva: 'पुखराज', colour: '#e2b43a', planet: 'Jupiter · गुरु', day: 'Thursday', finger: 'Index finger', metal: 'Gold' },
  diamond: { name: 'Diamond', hindi: 'Heera', deva: 'हीरा', colour: '#e8ecee', planet: 'Venus · शुक्र', day: 'Friday', finger: 'Middle finger', metal: 'Silver, white gold or platinum' },
  blue: { name: 'Blue sapphire', hindi: 'Neelam', deva: 'नीलम', colour: '#1f3f8f', planet: 'Saturn · शनि', day: 'Saturday', finger: 'Middle finger', metal: 'Silver or panchdhatu', strong: true },
  gomed: { name: 'Hessonite', hindi: 'Gomed', deva: 'गोमेद', colour: '#9c4a1c', planet: 'Rahu · राहु', day: 'Saturday', finger: 'Middle finger', metal: 'Silver', strong: true },
  cats: { name: "Cat's eye", hindi: 'Lehsunia', deva: 'लहसुनिया', colour: '#b9a86a', planet: 'Ketu · केतु', day: 'Tuesday', finger: 'Ring finger', metal: 'Silver', strong: true },
};

/** Compartments of the navratna box photo, row by row (ruby in the centre) */
export const BOX_ORDER: StoneKey[] = ['pearl', 'coral', 'emerald', 'yellow', 'ruby', 'diamond', 'blue', 'gomed', 'cats'];
/** Brass divider lines of the photo, as % of its width and height */
export const BOX_X = [10, 35.9, 62.6, 90];
export const BOX_Y = [10.1, 36.1, 62.6, 89.6];

export type Rashi = { rashi: string; deva: string; sign: string; stone: StoneKey };

// The commonly accepted Vedic pairing of each rashi with the gemstone of its ruling planet.
export const RASHIS: Rashi[] = [
  { rashi: 'Mesha', deva: 'मेष', sign: 'Aries', stone: 'coral' },
  { rashi: 'Vrishabha', deva: 'वृषभ', sign: 'Taurus', stone: 'diamond' },
  { rashi: 'Mithuna', deva: 'मिथुन', sign: 'Gemini', stone: 'emerald' },
  { rashi: 'Karka', deva: 'कर्क', sign: 'Cancer', stone: 'pearl' },
  { rashi: 'Simha', deva: 'सिंह', sign: 'Leo', stone: 'ruby' },
  { rashi: 'Kanya', deva: 'कन्या', sign: 'Virgo', stone: 'emerald' },
  { rashi: 'Tula', deva: 'तुला', sign: 'Libra', stone: 'diamond' },
  { rashi: 'Vrishchika', deva: 'वृश्चिक', sign: 'Scorpio', stone: 'coral' },
  { rashi: 'Dhanu', deva: 'धनु', sign: 'Sagittarius', stone: 'yellow' },
  { rashi: 'Makara', deva: 'मकर', sign: 'Capricorn', stone: 'blue' },
  { rashi: 'Kumbha', deva: 'कुंभ', sign: 'Aquarius', stone: 'blue' },
  { rashi: 'Meena', deva: 'मीन', sign: 'Pisces', stone: 'yellow' },
];

export const rashiByName = (name: string) => RASHIS.find((r) => r.rashi === name);

// Naam rashi syllables (avakahada chakra, romanised)
const SYL: Record<string, string[]> = {
  Mesha: ['chu', 'che', 'cho', 'la', 'li', 'lu', 'le', 'lo', 'a'],
  Vrishabha: ['i', 'u', 'e', 'o', 'va', 'vi', 'vu', 've', 'vo'],
  Mithuna: ['ka', 'ki', 'ku', 'gha', 'chha', 'ke', 'ko', 'ha'],
  Karka: ['hi', 'hu', 'he', 'ho', 'da', 'di', 'du', 'de', 'do'],
  Simha: ['ma', 'mi', 'mu', 'me', 'mo', 'ta', 'ti', 'tu', 'te'],
  Kanya: ['to', 'pa', 'pi', 'pu', 'sha', 'na', 'tha', 'pe', 'po'],
  Tula: ['ra', 'ri', 'ru', 're', 'ro', 'ta', 'ti', 'tu', 'te'],
  Vrishchika: ['to', 'na', 'ni', 'nu', 'ne', 'no', 'ya', 'yi', 'yu'],
  Dhanu: ['ye', 'yo', 'bha', 'bhi', 'bhu', 'dha', 'pha', 'be'],
  Makara: ['bo', 'ja', 'ji', 'ju', 'je', 'jo', 'khi', 'khu', 'khe', 'kho', 'ga', 'gi'],
  Kumbha: ['gu', 'ge', 'go', 'sa', 'si', 'su', 'se', 'so', 'da'],
  Meena: ['di', 'du', 'tha', 'jha', 'de', 'do', 'cha', 'chi'],
};
// Roman letters can't tell ट from त or ड from द: these sounds get two readings, the likelier first
const PREFER: Record<string, string[]> = {
  ta: ['Tula', 'Simha'], ti: ['Tula', 'Simha'], tu: ['Tula', 'Simha'], te: ['Tula', 'Simha'],
  to: ['Vrishchika', 'Kanya'], na: ['Vrishchika', 'Kanya'],
  da: ['Kumbha', 'Karka'], di: ['Meena', 'Karka'], du: ['Meena', 'Karka'], de: ['Meena', 'Karka'], do: ['Meena', 'Karka'],
  tha: ['Kanya', 'Meena'],
};
const CONS = ['chh', 'ch', 'kh', 'gh', 'bh', 'dh', 'ph', 'sh', 'th', 'jh', 'b', 'c', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'm', 'n', 'p', 'q', 'r', 's', 't', 'v', 'w', 'x', 'y', 'z'];
const MAP: Record<string, string> = { c: 'k', f: 'ph', q: 'k', w: 'v', x: 'k', z: 'j' };

/** Rashi names for a first name, likeliest first (empty if it can't be read) */
export function rashisFor(name: string): string[] {
  const s = name.toLowerCase().replace(/[^a-z]/g, '');
  if (!s) return [];
  let c = CONS.find((x) => s.startsWith(x)) ?? '';
  const rest = s.slice(c.length).replace(/^[rylw](?=[aeiou])/, '');
  c = MAP[c] ?? c;
  const v = rest.startsWith('aa') ? 'a'
    : /^(ee|i|y)/.test(rest) ? 'i'
    : /^(oo|u)/.test(rest) ? 'u'
    : /^(ai|ay|e)/.test(rest) ? 'e'
    : /^(au|ou|o)/.test(rest) ? 'o'
    : rest.startsWith('a') ? 'a' : '';
  const syl = c ? c + (v || 'a') : v;
  if (PREFER[syl]) return PREFER[syl];
  const hit = Object.keys(SYL).filter((r) => SYL[r].includes(syl));
  if (hit.length) return hit;
  return c ? Object.keys(SYL).filter((r) => SYL[r].some((x) => x.startsWith(c) && /^[aeiou]/.test(x.slice(c.length)))).slice(0, 2) : [];
}
