import { useEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router';
import { Instagram } from 'lucide-react';
import { STORE_INFO } from '../../constants';
import { INSTAGRAM_PROFILE } from '@/content/instagram';
import { whatsappUrl, createEnquiryMessage } from '../../services/whatsappService';
import { TrackedLink } from '../TrackedCTA';
import { StoreAddress } from '../Layout';
import { PageHero, heroPlate } from '../site/PageHero';
import { SectionHead } from '../site/SectionHead';
import { WhatsAppIcon } from '../site/icons';
import { Hi } from '../site/Hi';

export const OUR_STORY_HERO = heroPlate('story-interior');

const FOUNDED = 1990;

// line drawings for the three promises (decorative)
const SCALE = (
  <svg viewBox="0 0 72 72" aria-hidden="true" focusable="false" className="st-icon">
    <rect x="10" y="52" width="52" height="10" rx="3" fill="#ba995c" />
    <rect x="22" y="42" width="28" height="10" fill="#0c1a14" stroke="#d9bd84" strokeWidth="2" />
    <text x="36" y="50" textAnchor="middle" fontSize="8" fill="#9fe0b0" fontFamily="monospace">12.34g</text>
    <ellipse cx="36" cy="38" rx="20" ry="4" fill="#d9bd84" />
    <circle cx="36" cy="30" r="7" fill="none" stroke="#f3d27a" strokeWidth="3" />
  </svg>
);
const HALLMARK = (
  <svg viewBox="0 0 72 72" aria-hidden="true" focusable="false" className="st-icon">
    <path d="M36 8 60 22v28L36 64 12 50V22Z" fill="none" stroke="#d9bd84" strokeWidth="3" />
    <text x="36" y="42" textAnchor="middle" fontSize="16" fontWeight="700" fill="#f3d27a" fontFamily="'Inria Serif', serif">916</text>
    <text x="36" y="54" textAnchor="middle" fontSize="7" fill="#c6aa78" fontFamily="Karla, sans-serif">HUID</text>
  </svg>
);
const TOUCHSTONE = (
  <svg viewBox="0 0 72 72" aria-hidden="true" focusable="false" className="st-icon">
    <rect x="10" y="30" width="52" height="30" rx="6" fill="#1b1b1b" stroke="#5a5a5a" />
    <path d="M18 44h20" stroke="#f3d27a" strokeWidth="4" strokeLinecap="round" />
    <path d="M42 14 54 26l-14 14-6-6Z" fill="#d9bd84" />
  </svg>
);

const PROMISES: { title: string; text: string; icon: ReactNode; link?: { to: string; label: string } }[] = [
  {
    title: 'Weighed in front of you',
    text: 'Your piece goes on the scale at the counter, and we explain every line of the bill before you buy.',
    icon: SCALE,
  },
  {
    title: 'BIS 916 hallmark, with HUID',
    text: 'Our 22K gold carries the BIS 916 hallmark and its HUID, so you can check the purity yourself.',
    icon: HALLMARK,
  },
  {
    title: 'Old gold tested in front of you',
    text: 'Bring old gold and we test its purity on the touchstone while you watch, then value it for payment or new designs.',
    icon: TOUCHSTONE,
    link: { to: '/old-gold-exchange', label: 'How old gold exchange works' },
  },
];

const TIMELINE = [
  { when: String(FOUNDED), title: 'Khimraj Lalji opens the shop', text: 'A jewellery counter on Jivdaya Lane, Ghatkopar West, under his own name.' },
  { when: 'Then', title: 'A name the lane trusts', text: 'Families come back for weddings, festivals and old gold, year after year.' },
  { when: 'Today', title: 'Suresh Soni at the same counter', text: 'His son, a govt. approved gold valuer. BIS 916 hallmarked gold with HUID, weighed in front of you.' },
];

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const OPEN_MIN = 10 * 60;
const CLOSE_MIN = 21 * 60 + 30;

// today and "open now" depend on the visitor's clock, so they appear after hydration (India time)
const Week = () => {
  const [now, setNow] = useState<{ day: number; open: boolean } | null>(null);
  useEffect(() => {
    const ist = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));
    const m = ist.getHours() * 60 + ist.getMinutes();
    setNow({ day: (ist.getDay() + 6) % 7, open: m >= OPEN_MIN && m < CLOSE_MIN });
  }, []);
  return (
    <>
      <ul className="st-week" aria-label="Opening days">
        {DAYS.map((d, i) => (
          <li key={d} className={`${i === 3 ? 'is-thu ' : ''}${now?.day === i ? 'is-today' : ''}`}>
            <b>{d}</b>
            <span>10–9:30</span>
          </li>
        ))}
      </ul>
      <p className="st-status" aria-live="polite">
        {now ? (
          <>
            <span className={`st-dot ${now.open ? '' : 'is-off'}`} aria-hidden="true" />
            {now.open ? 'Open now · until 9:30 PM' : 'Closed now · opens 10 AM'}
          </>
        ) : null}
      </p>
    </>
  );
};

export const OurStoryPage = () => (
  <div className="bg-counter">
    <PageHero
      id="story-h1"
      plate={OUR_STORY_HERO}
      alt="Inside Soni Khimraj Lalji Jewellers: glass cabinets of gold and silver under the shop's name, Jivdaya Lane, Ghatkopar West"
      h1="Our Story: Family Jewellers on Jivdaya Lane, Ghatkopar West"
      display={
        <>
          <span className="block text-brass">Since {FOUNDED}.</span>
          <span className="block">Father to son, one counter.</span>
        </>
      }
      lede={
        <>
          Khimraj Lalji opened this shop on Jivdaya Lane in {FOUNDED}. Today his son, Suresh Soni, stands at the same counter
          and answers your WhatsApp himself.
          <Hi inline className="mt-2 block text-[#c6aa78]">{FOUNDED} से जीवदया लेन पर</Hi>
        </>
      }
    >
      <TrackedLink
        track={{ cta: 'whatsapp', location: 'story_page', intent: 'chat_general' }}
        href={whatsappUrl(createEnquiryMessage())}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-glass min-h-[52px] px-7 text-[1rem]"
      >
        <span className="btn-in">
          <WhatsAppIcon className="size-5" /> WhatsApp Mr. Soni
        </span>
      </TrackedLink>
      <a href="#visit" className="link-draw inline-flex min-h-[44px] items-center text-[1.05rem] text-[#c6aa78]">
        Plan a visit →
      </a>
      <TrackedLink
        href={INSTAGRAM_PROFILE}
        target="_blank"
        rel="noopener noreferrer"
        track={{ cta: 'social', location: 'story_page', platform: 'instagram', url: INSTAGRAM_PROFILE }}
        className="link-draw inline-flex min-h-[44px] items-center gap-2 text-[1.05rem] text-[#c6aa78]"
      >
        <Instagram size={17} aria-hidden="true" /> Follow us on Instagram
      </TrackedLink>
    </PageHero>

    {/* the shop in four numbers */}
    <section aria-label="The shop in numbers" className="st-years bg-counter-3">
      <ul className="wrap">
        <li>
          <b data-odo={String(FOUNDED)} className="tabular">{FOUNDED}</b>
          <span>opened on Jivdaya Lane</span>
        </li>
        <li>
          <b className="tabular">35+</b>
          <span>years at one counter</span>
        </li>
        <li>
          <b>2</b>
          <span>generations: Khimraj Lalji, Suresh Soni</span>
        </li>
        <li>
          <b>7</b>
          <span>days a week, Thursday too</span>
        </li>
      </ul>
    </section>

    {/* The family shop: father to son */}
    <section id="family-shop" aria-labelledby="family-shop-h" data-bg="#0c0f0e" className="sec bg-counter-3">
      <div className="wrap">
        <SectionHead id="family-shop-h" title="The Family Jewellery Shop of Ghatkopar West" display="One counter, one family, one lane" />
        <div className="mt-[clamp(28px,4vw,56px)] grid items-start gap-x-[clamp(32px,5vw,80px)] gap-y-10 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div>
            <div className="max-w-[60ch] space-y-6 text-[clamp(1.1rem,1.5vw,1.3rem)] font-light leading-[1.7] text-glass">
              <p>
                For more than 35 years, Soni Khimraj Lalji Jewellers has been the family jeweller of Ghatkopar West, Mumbai.
                Our shop is on Jivdaya Lane, opposite Savla Hospital, a 4-minute walk from Ghatkopar station (West).
              </p>
              <p>
                The name on the sign is our founder’s. The man at the counter is his son. When you message on WhatsApp,
                Suresh Soni answers himself, and he is the person who will serve you when you visit.
              </p>
              <p>
                Many of our pieces are handcrafted by karigars who have inherited their skills through generations. Every
                piece carries our promise of pure gold, honest weight and the personal care of Mr. Soni himself.
              </p>
            </div>
            {/* the line draws down as you scroll; each year lights when the line reaches it (motion layer) */}
            <div className="st-tl" data-timeline>
              <span className="st-tl-fill" data-tl-fill aria-hidden="true" />
              <span className="st-tl-tip" data-tl-tip aria-hidden="true" />
              <ol>
                {TIMELINE.map((t, i) => (
                  <li key={t.when} data-tl-item className={i === TIMELINE.length - 1 ? 'is-now' : ''}>
                    <span className="st-yr">{t.when}</span>
                    <div>
                      <h3>{t.title}</h3>
                      <p>{t.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <figure className="st-portrait mx-auto w-full max-w-[420px]">
            <img
              src="/images/mr-soni-at-the-counter-ghatkopar-west.webp"
              width={868}
              height={1030}
              loading="lazy"
              decoding="async"
              alt="Suresh Soni at the counter of Soni Khimraj Lalji Jewellers on Jivdaya Lane, Ghatkopar West"
              className="h-auto w-full rounded-lg border border-brass/30 shadow-[0_12px_28px_rgba(0,0,0,0.45)]"
            />
            <span className="st-tag" aria-hidden="true">
              Suresh Soni
              <small>son of Khimraj Lalji</small>
            </span>
            <figcaption className="mt-4 text-[1rem] leading-relaxed text-glass-soft">
              At our counter on Jivdaya Lane. <span className="text-brass-hi">Govt. approved gold valuer.</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>

    {/* The counter promise */}
    <section id="promise" aria-labelledby="promise-h" data-bg="#17392d" className="velvet-ground sec">
      <div className="wrap">
        <SectionHead
          id="promise-h"
          tone="velvet"
          title="Our Promise at the Counter"
          display={<span className="text-brass-hi">Tested. Weighed. Hallmarked.</span>}
        />
        <ul className="mt-[clamp(32px,4.5vw,64px)] grid gap-6 md:grid-cols-3">
          {PROMISES.map((p) => (
            <li
              key={p.title}
              className="grid content-start gap-4 rounded-lg border border-brass/30 bg-counter-2/80 p-[clamp(24px,3vw,40px)] shadow-[0_12px_28px_rgba(0,0,0,0.4)]"
            >
              {p.icon}
              <h3 className="font-display text-[clamp(1.4rem,2vw,1.8rem)] leading-snug text-glass">{p.title}</h3>
              <p className="text-[1.05rem] leading-relaxed text-glass-soft">{p.text}</p>
              {p.link && (
                <Link
                  to={p.link.to}
                  className="inline-flex min-h-[44px] items-center text-[1rem] text-brass-hi underline underline-offset-[5px]"
                >
                  {p.link.label}
                  <span aria-hidden="true">&nbsp;→</span>
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>

    {/* Open every day */}
    <section id="hours" aria-labelledby="hours-h" data-bg="#131917" className="sec bg-counter">
      <div className="wrap">
        <SectionHead id="hours-h" title="Open Every Day, Thursday Too" display="Come when it suits the family" />
        <p className="mt-6 max-w-[56ch] text-[clamp(1.1rem,1.5vw,1.3rem)] font-light leading-relaxed text-glass">
          We are open <span className="tabular text-brass-hi">{STORE_INFO.hours}</span>, every day of the week,
          including Thursday. If you would like the counter ready for a bigger family visit, message Mr. Soni first.
        </p>
        <Week />
      </div>
    </section>

    {/* The shop front: then and now */}
    <section id="shop-front" aria-labelledby="shop-front-h" data-bg="#181c1a" className="sec bg-counter-2">
      <div className="wrap grid items-center gap-x-[clamp(32px,5vw,80px)] gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <div>
          <SectionHead id="shop-front-h" title="The Shop Front on Jivdaya Lane" display="Look for the gold letters" />
          <p className="mt-6 max-w-[44ch] text-[clamp(1.05rem,1.3vw,1.2rem)] font-light leading-relaxed text-glass-soft">
            Our name is written across the shop front in gold Devanagari letters, and you will see our BIS 916 hallmark sign.
            Before it, the lane knew our old English sign. Same name, same door.
          </p>
          <Link
            to="/collections"
            className="mt-6 inline-flex min-h-[44px] items-center text-[1.05rem] text-brass-hi underline underline-offset-[5px]"
          >
            See what we make<span aria-hidden="true">&nbsp;→</span>
          </Link>
        </div>
        <div className="st-then-now">
          <figure className="is-then">
            <img
              src="/images/old-shop-sign-soni-khimraj-lalji.webp"
              width={585}
              height={395}
              loading="lazy"
              decoding="async"
              alt="The old English sign: Soni Khimraj Lalji Jewellers"
            />
            <figcaption>
              <b>Then</b> The old English sign.
            </figcaption>
          </figure>
          <figure>
            <img
              src="/images/soni-khimraj-lalji-jewellers-shop-ghatkopar-west.webp"
              width="840"
              height="840"
              loading="lazy"
              decoding="async"
              data-loupe
              alt="Soni Khimraj Lalji Jewellers shop front on Jivdaya Lane, Ghatkopar West, Mumbai"
            />
            <figcaption>
              <b>Now</b> Gold Devanagari letters and the BIS 916 sign.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>

    <StoreAddress location="visit_block" />
  </div>
);
