import { Fragment, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { ChevronDown, Menu, X } from 'lucide-react';
import { STORE_INFO } from '../../constants';
import { whatsappUrl, createEnquiryMessage } from '../../services/whatsappService';
import { TrackedLink } from '../TrackedCTA';
import { WhatsAppIcon } from './icons';

// Velvet Counter header: wordmark left, page links centred, phone and WhatsApp right.
// The header itself may hide on scroll (MotionLayer); the WhatsApp pill never does.
// Top level: 6 items, "Services" (index 1) opens SERVICE_LINKS, then the Gold Dream Scheme pill (SCHEME_LINK).
// The pill stands apart on purpose: the scheme is an offer, not a service. The service links are always in the
// HTML (only hidden visually while closed), so crawlers see them on every page.
export const NAV_LINKS = [
  { name: 'Gold Rate', path: '/gold-rate-today-ghatkopar' },
  { name: 'Bridal', path: '/bridal-jewellery' },
  { name: 'Old Gold', path: '/old-gold-exchange' },
  { name: 'Our Story', path: '/our-story' },
  { name: 'Visit', path: '/#visit' },
] as const;

export const SERVICE_LINKS = [
  { name: 'Diamond Jewellery', path: '/diamond-jewellery-ghatkopar' },
  { name: 'Gold & Silver Coins', path: '/gold-silver-coins-ghatkopar' },
  { name: 'Silver Jewellery', path: '/silver-jewellery' },
  { name: 'Repair & Custom', path: '/jewellery-repair-ghatkopar' },
  { name: 'Ear & Nose Piercing', path: '/ear-nose-piercing-ghatkopar' },
  { name: 'Gemstones', path: '/gemstones' },
  { name: 'Collections', path: '/collections' },
] as const;

export const SCHEME_LINK = { name: 'Gold Dream Scheme', path: '/gold-dream-scheme' } as const;

/** Current path without a trailing slash (pre-rendered pages are served as /page/). */
const usePath = () => {
  const { pathname } = useLocation();
  return pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
};

/** Desktop "Services" disclosure: opens on click, hover or keyboard; closes on Escape, outside click or navigation. */
const ServicesMenu = () => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);
  const pathname = usePath();
  const current = SERVICE_LINKS.some((l) => l.path === pathname);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        ref.current?.querySelector('button')?.focus();
      }
    };
    const onDown = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onDown);
    };
  }, [open]);

  return (
    <li
      ref={ref}
      className="relative flex items-center gap-[1.1vw]"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && setOpen(false)}
    >
      <span aria-hidden="true" className="text-brass-soft">·</span>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="services-menu"
        onClick={() => setOpen((v) => !v)}
        className={`link-draw inline-flex items-center gap-1 whitespace-nowrap hover:text-glass ${current ? 'text-glass' : ''}`}
      >
        Services
        <ChevronDown size={16} aria-hidden="true" className={`transition-transform motion-reduce:transition-none ${open ? 'rotate-180' : ''}`} />
      </button>
      {/* pt bridges the gap so the hover doesn't drop between the button and the panel */}
      <div className={`absolute left-1/2 top-full -translate-x-1/2 pt-3 ${open ? 'visible opacity-100' : 'invisible opacity-0'} transition-opacity duration-150`}>
        <ul
          id="services-menu"
          className="min-w-[17rem] rounded-md border border-brass/30 bg-counter-2 py-2 text-[1rem] shadow-[0_16px_40px_rgba(0,0,0,0.5)]"
        >
          {SERVICE_LINKS.map((l) => (
            <li key={l.path}>
              <Link
                to={l.path}
                aria-current={pathname === l.path ? 'page' : undefined}
                className="block px-5 py-2.5 text-glass-soft transition-colors hover:bg-white/[0.04] hover:text-brass-hi aria-[current=page]:text-brass-hi"
              >
                {l.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
};

export const Header = () => {
  const [open, setOpen] = useState(false);
  const pathname = usePath();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <header
        id="site-header"
        className="fixed inset-x-0 top-0 z-50 h-[var(--hdr)] border-b border-white/[0.06] bg-[#181818]/95 backdrop-blur-md transition-transform duration-500 [transition-timing-function:var(--ease-out-expo)] data-[hidden=true]:-translate-y-full"
      >
        <div className="mx-auto flex h-full items-center justify-between gap-6 px-[max(16px,2.9vw)] md:pb-[1vw]">
          <Link
            to="/"
            className="shrink-0 text-center font-display uppercase leading-none text-[#c2a173]"
          >
            <span className="block text-[clamp(0.95rem,1.34vw,34px)] tracking-[0.04em]">Soni Khimraj Lalji</span>{' '}
            <span className="mt-[0.35em] block text-[clamp(0.6rem,0.8vw,20px)] tracking-[0.32em]">Jewellers</span>
            <span className="sr-only">, home</span>
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-[1.1vw] font-light text-[clamp(0.9rem,1.34vw,34px)] text-[#e4e4e4]">
              {NAV_LINKS.map((l, i) => (
                <Fragment key={l.path}>
                  <li className="flex items-center gap-[1.1vw]">
                    {i > 0 && <span aria-hidden="true" className="text-brass-soft">·</span>}
                    <Link to={l.path} className="link-draw whitespace-nowrap hover:text-glass">
                      {l.name}
                    </Link>
                  </li>
                  {i === 0 && <ServicesMenu />}
                </Fragment>
              ))}
              <li className="pl-[0.4vw]">
                <Link to={SCHEME_LINK.path} aria-current={pathname === SCHEME_LINK.path ? 'page' : undefined} className="scheme-pill">
                  <span className="scheme-beat" aria-hidden="true" />
                  {SCHEME_LINK.name}
                </Link>
              </li>
            </ul>
          </nav>

          <div className="flex shrink-0 items-center gap-[0.75vw]">
            <TrackedLink
              href={`tel:${STORE_INFO.phone}`}
              track={{ cta: 'phone', location: 'header', phoneNumber: STORE_INFO.phone }}
              className="link-draw hidden whitespace-nowrap text-[clamp(0.9rem,1.25vw,32px)] text-[#e4e4e4] tabular md:inline lg:hidden xl:inline"
            >
              {STORE_INFO.phoneDisplay}
            </TrackedLink>
            <TrackedLink
              track={{ cta: 'whatsapp', location: 'header', intent: 'chat_general' }}
              href={whatsappUrl(createEnquiryMessage())}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Mr. Soni"
              className="grid size-[clamp(40px,2.9vw,74px)] place-items-center rounded-full bg-[#282828] text-[#dcd8d4] transition-colors hover:bg-velvet hover:text-glass"
            >
              <WhatsAppIcon className="size-[52%]" />
            </TrackedLink>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="grid size-11 place-items-center rounded-full text-glass lg:hidden"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 top-[var(--hdr)] z-40 max-h-[calc(100dvh-var(--hdr))] overflow-y-auto overscroll-contain border-b border-white/[0.06] bg-counter-2 lg:hidden"
      >
        <nav aria-label="Mobile" className="flex flex-col gap-1 px-6 py-6">
          <Link to={SCHEME_LINK.path} className="scheme-pill is-card mb-3">
            <span className="scheme-beat" aria-hidden="true" />
            <span>
              {SCHEME_LINK.name}
              <small>2 months free</small>
            </span>
          </Link>
          {NAV_LINKS.map((l) => (
            <Link key={l.path} to={l.path} className="border-b border-white/[0.06] py-3 font-display text-2xl text-glass">
              {l.name}
            </Link>
          ))}
          <p className="kicker mt-5 text-glass-mute">Services</p>
          <ul className="grid grid-cols-2 gap-x-4">
            {SERVICE_LINKS.map((l) => (
              <li key={l.path}>
                <Link
                  to={l.path}
                  aria-current={pathname === l.path ? 'page' : undefined}
                  className="flex min-h-[44px] items-center text-[1.05rem] text-glass-soft aria-[current=page]:text-brass-hi"
                >
                  {l.name}
                </Link>
              </li>
            ))}
          </ul>
          <TrackedLink
            track={{ cta: 'whatsapp', location: 'mobile_menu', intent: 'chat_general' }}
            href={whatsappUrl(createEnquiryMessage())}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-glass mt-5 px-6 py-4 text-base"
          >
            <span className="btn-in">
              <WhatsAppIcon className="size-5" /> WhatsApp Mr. Soni
            </span>
          </TrackedLink>
          <TrackedLink
            href={`tel:${STORE_INFO.phone}`}
            track={{ cta: 'phone', location: 'mobile_menu', phoneNumber: STORE_INFO.phone }}
            className="mt-3 text-center text-glass-soft tabular"
          >
            Call {STORE_INFO.phoneDisplay}
          </TrackedLink>
        </nav>
      </div>
    </>
  );
};
