// GA4 event tracking contract (G-4R59PN3Y3V, loaded in app/root.tsx).
// Every CTA sends one of these events straight to GA4 with gtag('event'); there is
// no Tag Manager. Each event also carries `page_type`. Page views come from
// gtag('config') + GA4 enhanced measurement (history changes), so we do not send
// page_view ourselves. Event list and GA4 setup: docs/ga4-tracking.md.
import { pageTypeFor } from './routes';

export type CtaLocation =
  | "hero_slide_1"
  | "hero_slide_2"
  | "hero_slide_3"
  | "shrestha_ratna"
  | "collections"
  | "knowledge"
  | "why_us"
  | "footer_phone_1"
  | "footer_phone_2"
  | "footer_address"
  | "footer_contact"
  | "header"
  | "mobile_menu"
  | "store_address"
  | "sticky_mobile_whatsapp"
  | "sticky_mobile_call"
  | "sticky_mobile_directions"
  | "gold_rate_chip"
  | "services"
  | "gold_rate_section"
  | "faq"
  | "page_hero"
  | "page_cta"
  | "page_faq"
  | "scheme_calculator"
  | "gold_estimator"
  | "coin_hero"
  | "coin_calculator"
  | "diamond_counter"
  | "repair_picker"
  // Velvet Counter redesign (2026-11)
  | "hero"
  | "counter_rail"
  | "rate_card"
  | "old_gold_story"
  | "occasions"
  | "categories"
  | "visit_block"
  | "story_page"
  | "collections_page"
  | "gemstones_page"
  // Instagram (2026-11)
  | "instagram_strip"
  | "footer_social";

export type SocialPlatform = "instagram" | "facebook";

export type LeadIntent =
  | "chat_general"
  | "private_viewing"
  | "video_request"
  | "catalogue_browse"
  | "gold_rate"
  | "old_gold_valuation"
  | "book_visit"
  | "silver_catalogue"
  | "scheme_enquiry"
  | "coin_enquiry"
  | "repair_enquiry"
  | "piercing_enquiry";

export type CollectionCategory =
  | "necklaces"
  | "rings"
  | "earrings"
  | "bangles"
  | "shahi_dulhan"
  | "heritage_gold"
  | "nakshatra_diamonds"
  | "gold"
  | "diamond"
  | "silver"
  | "bridal"
  | "mangalsutra"
  | "custom"
  | "exchange";

export type ContentTopic = "bis_hallmark" | "diamond_4cs";

export type VisitPurpose = "bridal" | "general" | "old_gold_exchange" | "custom_order";

declare global {
  interface Window {
    gtag?: (command: "event", eventName: string, params: Record<string, unknown>) => void;
  }
}

// A fast double-tap fires the same click twice; count it once.
const DUPLICATE_WINDOW_MS = 1000;
let lastEvent: { key: string; at: number } | null = null;

function isDuplicate(payload: Record<string, unknown>) {
  const key = [payload.event, payload.cta_location, payload.lead_intent, payload.visit_purpose, payload.tool_name, payload.faq_question].join("|");
  const now = Date.now();
  const dup = lastEvent !== null && lastEvent.key === key && now - lastEvent.at < DUPLICATE_WINDOW_MS;
  lastEvent = { key, at: now };
  return dup;
}

function push(payload: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  if (isDuplicate(payload)) return;
  // gtag is missing when the Google tag is blocked (ad blocker) or failed to load.
  if (typeof window.gtag !== "function") return;
  const { event, ...rest } = payload;
  const params: Record<string, unknown> = { page_type: pageTypeFor(window.location.pathname) };
  for (const [key, value] of Object.entries(rest)) if (value !== undefined) params[key] = value;
  // No transport option needed: GA4 already sends hits with fetch keepalive, which
  // survives the page leaving for WhatsApp, the dialer or Maps (`transport_type` is a
  // Universal Analytics leftover that GA4 would log as a junk parameter).
  window.gtag("event", String(event), params);
}

export function trackWhatsAppClick(args: {
  cta_location: CtaLocation;
  lead_intent: LeadIntent;
  collection_category?: CollectionCategory;
  product_name?: string;
}) {
  push({ event: "whatsapp_click", ...args });
}

export function trackPhoneCallClick(args: {
  cta_location: CtaLocation;
  phone_number: string;
}) {
  push({ event: "phone_call_click", ...args });
}

export function trackGetDirectionsClick(args: { cta_location: CtaLocation }) {
  push({ event: "get_directions_click", ...args });
}

export function trackContentInquiryClick(args: {
  cta_location: CtaLocation;
  content_topic: ContentTopic;
}) {
  push({ event: "content_inquiry_click", ...args });
}

export function trackAppointmentRequest(args: {
  cta_location: CtaLocation;
  visit_purpose: VisitPurpose;
  visit_day: string;
  visit_time: string;
}) {
  push({ event: "appointment_request", ...args });
}

export function trackSaveContactClick(args: { cta_location: CtaLocation }) {
  push({ event: "save_contact_click", ...args });
}

export function trackReviewClick(args: { cta_location: CtaLocation }) {
  push({ event: "review_click", ...args });
}

// One event for every social profile/post link; `platform` tells them apart, so a single
// custom dimension covers Instagram now and Facebook later.
export function trackSocialClick(args: { cta_location: CtaLocation; platform: SocialPlatform; link_url: string }) {
  push({ event: "social_click", ...args });
}

/**
 * One listener for the calculators and finders ([data-tool]) and every FAQ list (.faq).
 * tool_use fires once per tool per page visit, with the tool's name only: never what was typed.
 */
export function listenForToolsAndFaqs() {
  let path = '';
  const used = new Set<string>();
  const onUse = (e: Event) => {
    if (!(e.target instanceof Element)) return;
    const question = e.type === 'click' ? e.target.closest('.faq summary') : null;
    if (question && !question.closest('details')?.open) {
      push({ event: 'faq_open', faq_question: question.textContent?.trim().slice(0, 100) });
    }
    const tool = e.target.closest<HTMLElement>('[data-tool]')?.dataset.tool;
    if (!tool || !e.target.closest('button, input, [role="slider"]')) return;
    if (path !== window.location.pathname) {
      path = window.location.pathname;
      used.clear();
    }
    if (used.has(tool)) return;
    used.add(tool);
    push({ event: 'tool_use', tool_name: tool });
  };
  document.addEventListener('click', onUse);
  document.addEventListener('input', onUse);
  return () => {
    document.removeEventListener('click', onUse);
    document.removeEventListener('input', onUse);
  };
}
