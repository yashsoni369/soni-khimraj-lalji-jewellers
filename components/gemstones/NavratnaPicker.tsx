import { useState } from 'react';
import { Hi } from '../site/Hi';
import { BOX_ORDER, BOX_X, BOX_Y, STONES, type StoneKey } from '../../lib/gemstones';
import { GEM_BOX } from './GemFinder';

// Crop of one compartment of the box photo, as background size and position
const crop = (i: number) => {
  const r = Math.floor(i / 3), c = i % 3;
  const cw = (BOX_X[c + 1] - BOX_X[c]) / 100, ch = (BOX_Y[r + 1] - BOX_Y[r]) / 100;
  return {
    backgroundSize: `${100 / cw}% ${100 / ch}%`,
    backgroundPosition: `${(BOX_X[c] / 100 / (1 - cw)) * 100}% ${(BOX_Y[r] / 100 / (1 - ch)) * 100}%`,
  };
};

// The nine stones in the box's own order (ruby in the centre); tap one for its traditions.
export const NavratnaPicker = () => {
  const [k, setK] = useState<StoneKey>('ruby');
  const s = STONES[k];
  return (
    <div className="gem-ngrid">
      <div className="gem-stones" role="group" aria-label="The nine stones">
        {BOX_ORDER.map((key, i) => (
          <button
            key={key}
            type="button"
            className="gem-stone"
            aria-pressed={key === k}
            onClick={() => setK(key)}
            style={{ backgroundImage: `url(${GEM_BOX.src})`, ...crop(i) }}
          >
            <small>{STONES[key].hindi}</small>
            <span className="sr-only">{STONES[key].name}</span>
          </button>
        ))}
      </div>
      <div className="gem-sinfo" aria-live="polite">
        <p className="gem-sname">
          {s.name} ({s.hindi})
          <Hi inline className="gem-sinfo-hi">{s.deva}</Hi>
        </p>
        <dl className="gem-facts">
          <div><dt>Planet</dt><dd>{s.planet}</dd></div>
          <div><dt>Day</dt><dd>{s.day}</dd></div>
          <div><dt>Finger</dt><dd>{s.finger}</dd></div>
          <div><dt>Metal</dt><dd>{s.metal}</dd></div>
        </dl>
        {s.strong && <p className="gem-caution">Please check your kundli with your astrologer before wearing {s.name.toLowerCase()}.</p>}
        <p className="gem-fine">Traditional associations; customs differ between families. Every stone we sell comes with its certificate.</p>
      </div>
    </div>
  );
};
