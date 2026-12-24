# GA4 tracking

For **www.sonikhimrajlaljijewellers.com** · GA4 property "Soni Khimraj Lalji Jewellers" (`534455152`) · measurement ID `G-4R59PN3Y3V`

## How it works
- `app/root.tsx` loads the Google tag (`gtag.js`) and runs `gtag('config', 'G-4R59PN3Y3V')`. That sends page views. GA4 enhanced measurement ("page changes based on browser history") counts client-side page changes too.
- Every call-to-action sends its event straight to GA4 from `lib/tracking.ts` with `gtag('event', …)`. GA4 sends each hit with `fetch(…, { keepalive: true })`, so it survives the visitor leaving for WhatsApp, the dialer or Maps; no extra option is needed (`transport_type` is a Universal Analytics leftover).
- **There is no Google Tag Manager.** Container `GTM-KJGS93VK` was removed from the site on 2026-11-08: nobody could open it, so it couldn't be updated or audited. Don't add it back. If a non-Google tag is ever needed (e.g. a Meta Pixel), create a **new** container owned by the client's Google account, with Apex36 as a second admin, and move the events into it.

## Events
Every event also carries `page_type`: `home`, `gold_rate`, `bridal`, `old_gold_exchange`, `silver`, `gold_dream_scheme`, `our_story`, `collections`, `gemstones`, `gold_silver_coins`, `diamond_jewellery`, `jewellery_repair`, `piercing` or `not_found`. New lead intents: `coin_enquiry`, `repair_enquiry` (30 Nov 2026) and `piercing_enquiry` (24 Dec 2026).

| Event | When | Parameters | Key event |
|---|---|---|---|
| `whatsapp_click` | Any WhatsApp button or link | `cta_location`, `lead_intent`, `collection_category`, `product_name` | Yes |
| `phone_call_click` | Any phone number tap | `cta_location`, `phone_number` | Yes |
| `get_directions_click` | Map / directions links | `cta_location` | Yes |
| `appointment_request` | "Book a visit" form sent | `cta_location`, `visit_purpose`, `visit_day`, `visit_time` | Yes |
| `content_inquiry_click` | "Ask Mr. Soni" knowledge buttons | `cta_location`, `content_topic` | No |
| `save_contact_click` | "Save our number" (vCard) | `cta_location` | Yes (23 Nov 2026) |
| `review_click` | "Leave a Google review" | `cta_location` | Yes (24 Dec 2026) |
| `tool_use` | First use of a calculator or finder in a page visit | `tool_name`: `gold_estimator`, `coin_calculator`, `scheme_calculator`, `gem_finder`, `ring_sizer`, `repair_picker` | No |
| `faq_open` | A visitor opens an FAQ question (not the one open by default) | `faq_question` (our own text, up to 100 characters) | No |
| `social_click` | Instagram links: the home "From our Instagram" strip (each post and the follow button) and the footer icon | `cta_location` (`instagram_strip`, `footer_social`), `platform` (`instagram`), `link_url` | No |

A fast double tap on the same button counts once (1-second guard in `lib/tracking.ts`).

`tool_use` and `faq_open` come from one listener, `listenForToolsAndFaqs()`. To track a new tool, add `data-tool="name"` to its section. It never sends what a visitor types (names, weights or amounts).

## GA4 setup (checked 2026-12-24)
- **Custom dimensions (event scope):** `page_type`, `cta_location`, `lead_intent`, `collection_category`, `product_name`, `phone_number`, `content_topic`, `visit_purpose`, `platform`, `tool_name`, `faq_question` (the last three registered 2026-12-24; `platform` was listed here before but had never been created). `visit_day`/`visit_time` and `link_url` are sent but deliberately not registered (too many distinct values).
- **Key events:** `whatsapp_click`, `phone_call_click`, `get_directions_click`, `appointment_request`, `save_contact_click`, `review_click`. The default `purchase`, `qualify_lead` and `close_convert_lead` are unused.
- **Enhanced measurement:** on, including page changes based on browser history.
- **Data retention:** 14 months.
- **Dashboard:** Reports → Custom dashboards → "Shop dashboard" (24 Dec 2026): enquiries by channel, action, page and button, visitors by source, city and day, tools used and FAQs opened.
- **Channel group:** "Shop channels" is the primary group since 24 Dec 2026. It adds "Google profile" (campaign begins with `gbp` and source is `google`) above Organic Search. Earlier dates keep the default grouping; use the source table for those.

## Adding a new event
1. Add a `track…` function in `lib/tracking.ts` and call it from the component.
2. If a new parameter should be reportable, create an event-scoped custom dimension in GA4 (Admin → Data display → Custom definitions).
3. If it's a lead, mark it as a key event (Admin → Data display → Key events).
4. Add it to the table above.

## Still to do (owner / Apex36)
- [ ] **Optional, internal traffic:** Admin → Data streams → web stream → Configure tag settings → Define internal traffic → add the shop Wi-Fi's public IP so staff visits don't count.
- [ ] **Google Business Profile visits:** covered in `docs/google-business-profile-actions.md` (website URL with `utm_source=google&utm_medium=organic&utm_campaign=gbp`). These show in GA4 as `google / organic`, campaign `gbp`.
