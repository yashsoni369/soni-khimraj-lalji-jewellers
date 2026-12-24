import { useState } from 'react';
import { whatsappUrl, createGemstoneMessage } from '../../services/whatsappService';
import { TrackedLink } from '../TrackedCTA';
import { Hi } from '../site/Hi';
import { WhatsAppIcon } from '../site/icons';
import { BOX_ORDER, BOX_X, BOX_Y, RASHIS, STONES, rashiByName, rashisFor, type StoneKey } from '../../lib/gemstones';

export const GEM_BOX = {
  src: '/images/redesign/gem-box-1024.webp',
  srcSet: '/images/redesign/gem-box-640.webp 640w, /images/redesign/gem-box-1024.webp 1024w',
  sizes: '(min-width: 1100px) 600px, (min-width: 720px) 52vw, 92vw',
};

const cellOf = (k: StoneKey) => {
  const i = BOX_ORDER.indexOf(k);
  return { r: Math.floor(i / 3), c: i % 3 };
};

const RashiPicker = ({ current, onPick }: { current?: string; onPick: (r: string) => void }) => (
  <details className="gem-pick">
    <summary>{current ? 'Not right? Pick your rashi' : 'Know your rashi? Pick it'}</summary>
    <div className="gem-rashis">
      {RASHIS.map((r) => (
        <button key={r.rashi} type="button" className="gem-chip" aria-pressed={r.rashi === current} onClick={() => onPick(r.rashi)}>
          {r.rashi}
        </button>
      ))}
    </div>
  </details>
);

// Hero of /gemstones: type a first name, its naam rashi lights that stone in the navratna box photo.
export const GemFinder = ({ id, h1 }: { id: string; h1: string }) => {
  const [name, setName] = useState('');
  const [chosen, setChosen] = useState<string | null>(null);
  const trimmed = name.trim();
  const options = chosen ? [chosen] : rashisFor(trimmed);
  const rashi = options[0] ? rashiByName(options[0]) : undefined;
  const stone = rashi ? STONES[rashi.stone] : undefined;
  const lit = rashi ? cellOf(rashi.stone) : null;

  return (
    <section id="top" data-tool="gem_finder" aria-labelledby={id} className="gem-hero">
      <div className="wrap">
        <div className="gem-hgrid">
          <div className="gem-text">
            <div className="gem-head">
              <h1 id={id} className="kicker text-[#c6aa78]">{h1}</h1>
              <p className="display gem-big">
                <span>Your name,</span>your stone.
              </p>
              <p className="gem-lede">Type your first name. Its first sound gives your naam rashi, and each rashi has its traditional stone.</p>
              <Hi className="mt-1.5 text-[#e9d6a8]">अपना नाम लिखिए, आपकी राशि का रत्न देखिए।</Hi>
            </div>
            <div className="gem-input">
              <div className="gem-field">
                <label htmlFor="gem-name" className="sr-only">Your first name</label>
                <input
                  id="gem-name"
                  autoComplete="given-name"
                  placeholder="Your first name"
                  maxLength={30}
                  aria-describedby="gem-res"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setChosen(null);
                  }}
                />
                {name && (
                  <button
                    type="button"
                    className="gem-clear"
                    aria-label="Clear name"
                    onClick={(e) => {
                      setName('');
                      setChosen(null);
                      (e.currentTarget.previousElementSibling as HTMLInputElement | null)?.focus();
                    }}
                  >
                    ×
                  </button>
                )}
              </div>
              {/* phones: the full result sits below the photo, so name the stone right under the input */}
              {rashi && stone && (
                <p className="gem-quick" aria-hidden="true">
                  {rashi.rashi} · {stone.name} <span>↓</span>
                </p>
              )}
            </div>
            <div className="gem-result" id="gem-res" aria-live="polite">
              {!rashi || !stone ? (
                <>
                  <p className="gem-empty">
                    {trimmed ? 'We could not read that name. Pick your rashi instead.' : 'The nine stones of the navratna, as they sit in our box. Type your name to find yours.'}
                  </p>
                  <RashiPicker onPick={setChosen} />
                </>
              ) : (
                <>
                  <p className="gem-rk">{chosen ? 'Your rashi' : 'Your naam rashi'}</p>
                  <p className="gem-rh">
                    {rashi.rashi} <Hi inline>{rashi.deva}</Hi> · {stone.name} <Hi inline>{stone.deva}</Hi>
                  </p>
                  <p className="gem-rp">
                    {stone.name} ({stone.hindi}) is the traditional stone of {rashi.rashi}.
                  </p>
                  {!chosen && options[1] && (
                    <div className="gem-alt">
                      Your name could also be read as
                      <button type="button" className="gem-chip" aria-pressed="false" onClick={() => setChosen(options[1])}>
                        {options[1]}
                      </button>
                    </div>
                  )}
                  {stone.strong && (
                    <p className="gem-caution">{stone.name} is a strong stone. Please check your kundli with your astrologer before wearing it.</p>
                  )}
                  <TrackedLink
                    track={{ cta: 'whatsapp', location: 'gemstones_page', intent: 'chat_general', product: `gemstone_${rashi.stone}` }}
                    href={whatsappUrl(createGemstoneMessage(stone.name.toLowerCase(), rashi.rashi))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-glass mt-4 min-h-[52px] px-6 text-[1rem]"
                  >
                    <span className="btn-in">
                      <WhatsAppIcon className="size-5" /> Ask for {stone.name.toLowerCase()}
                    </span>
                  </TrackedLink>
                  <RashiPicker current={rashi.rashi} onPick={setChosen} />
                </>
              )}
            </div>
          </div>
          <div className={`gem-box${lit ? ' has' : ''}`}>
            <img
              src={GEM_BOX.src}
              srcSet={GEM_BOX.srcSet}
              sizes={GEM_BOX.sizes}
              width={1024}
              height={1024}
              fetchPriority="high"
              decoding="async"
              alt="A navratna box with nine loose gemstones in velvet compartments: pearl, red coral, emerald, yellow sapphire, ruby, diamond, blue sapphire, hessonite and cat's eye"
            />
            {BOX_ORDER.map((k, i) => {
              const r = Math.floor(i / 3), c = i % 3;
              return (
                <span
                  key={k}
                  aria-hidden="true"
                  className={`gem-cell${lit && lit.r === r && lit.c === c ? ' on' : ''}`}
                  style={{ left: `${BOX_X[c]}%`, top: `${BOX_Y[r]}%`, width: `${BOX_X[c + 1] - BOX_X[c]}%`, height: `${BOX_Y[r + 1] - BOX_Y[r]}%` }}
                />
              );
            })}
            {lit && rashi && stone && (
              <span
                aria-hidden="true"
                className={`gem-tag c${lit.c}`}
                style={{ left: `${lit.c === 0 ? BOX_X[0] + 1.5 : lit.c === 2 ? BOX_X[3] - 1.5 : (BOX_X[1] + BOX_X[2]) / 2}%`, top: `${BOX_Y[lit.r + 1] - 7.5}%` }}
              >
                <span>{rashi.rashi} · {stone.hindi}</span>
                <span lang="hi" className="font-deva gem-tag-hi">{stone.deva}</span>
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
