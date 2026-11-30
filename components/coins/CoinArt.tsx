// Shared drawings for the coins page: one hidden <defs> block (rendered once by CoinsBody) and
// small helpers that reuse it. All decorative: aria-hidden.
import type { CoinMetal } from '@/lib/coinPrice';

export const CoinDefs = () => (
  <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
    <defs>
      <radialGradient id="coin-gg" cx="38%" cy="32%" r="75%">
        <stop offset="0" stopColor="#fff4c2" />
        <stop offset=".45" stopColor="#e3b54a" />
        <stop offset="1" stopColor="#9a6b12" />
      </radialGradient>
      <radialGradient id="coin-sg" cx="38%" cy="32%" r="75%">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset=".5" stopColor="#cfd4d8" />
        <stop offset="1" stopColor="#7f878d" />
      </radialGradient>
      <radialGradient id="coin-glow" cx="50%" cy="60%" r="50%">
        <stop offset="0" stopColor="#ffcf6e" stopOpacity=".9" />
        <stop offset="1" stopColor="#ff8c1a" stopOpacity="0" />
      </radialGradient>
      <g id="coin-gold">
        <circle cx="50" cy="50" r="48" fill="url(#coin-gg)" />
        <circle cx="50" cy="50" r="41" fill="none" stroke="#8a5c0c" strokeOpacity=".45" strokeWidth="2" />
        <circle cx="50" cy="50" r="30" fill="none" stroke="#fff3c0" strokeOpacity=".5" strokeWidth="1.2" />
      </g>
      <g id="coin-silver">
        <circle cx="50" cy="50" r="48" fill="url(#coin-sg)" />
        <circle cx="50" cy="50" r="41" fill="none" stroke="#5c6468" strokeOpacity=".5" strokeWidth="2" />
        <circle cx="50" cy="50" r="30" fill="none" stroke="#fff" strokeOpacity=".6" strokeWidth="1.2" />
      </g>
      <g id="coin-diya">
        <ellipse cx="0" cy="8" rx="22" ry="7" fill="#b5541f" />
        <path d="M-22 4 Q0 22 22 4 Z" fill="#8f3c12" />
        <ellipse cx="0" cy="2" rx="40" ry="26" fill="url(#coin-glow)" />
        <path className="coin-flame" d="M0 -18 C7 -8 6 0 0 3 C-6 0 -7 -8 0 -18 Z" fill="#ffd166" />
        <path className="coin-flame" d="M0 -10 C3 -5 3 -1 0 1 C-3 -1 -3 -5 0 -10 Z" fill="#fff4c2" />
      </g>
    </defs>
  </svg>
);

export const Coin = ({ metal, size }: { metal: CoinMetal; size: string | number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
    <use href={`#coin-${metal}`} />
  </svg>
);
