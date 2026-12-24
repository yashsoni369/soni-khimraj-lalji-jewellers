// Copy for the service pages. Keep to confirmed facts about the shop
// (see memory/client-nap-and-access.md); anything unconfirmed is marked TODO(owner).
import type { PageType } from '@/lib/routes';
import type { CoinMetal } from '@/lib/coinPrice';
import type { CollectionCategory, LeadIntent, VisitPurpose } from '@/lib/tracking';

export interface PageSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  /** Internal links shown under the section text */
  links?: { label: string; to: string }[];
  /** A real photo shown with the section */
  photo?: { src: string; width: number; height: number; alt: string };
}

export interface PageFaq {
  q: string;
  a: string;
}

export type PageCta =
  | { kind: 'whatsapp'; label: string; message: string; intent: LeadIntent; category?: CollectionCategory }
  | { kind: 'book_visit'; label: string; purpose: VisitPurpose };

export interface ServicePageContent {
  key: PageType;
  eyebrow: string;
  h1: string;
  intro: string;
  image: { src: string; width: number; height: number; alt: string };
  /** Shown in the hero and repeated at the end of the page */
  primaryCta: PageCta;
  secondaryCta?: PageCta;
  sections: PageSection[];
  faqs: PageFaq[];
  related: PageType[];
  /** Service schema name; omitted for non-service pages */
  serviceType?: string;
  /** Items listed in the Service schema's OfferCatalog (no prices) */
  offers?: string[];
  /** Gold & Silver Coins only: data for the sizes, the calculator, the gift corner and the comparison */
  coins?: CoinsContent;
  /** Diamond page only: the comparison, the sample report, carat sizes and the counter cards */
  diamond?: DiamondContent;
  /** Repair page only: the problem picker, the repair slip, the ring sizer and the redesign steps */
  repair?: RepairContent;
  /** Gold Dream Scheme only: the steps beside the scheme card and the rules panel */
  scheme?: {
    steps: { title: string; text: string }[];
    rules: { title: string; text: string; hi: string; note?: string; strict?: boolean }[];
  };
  /** Gold-rate page only: copy for the per-gram and last-days tables (data comes from the loader) */
  rateTables?: {
    perGramHeading: string;
    perGramNote: string;
    historyHeading: string;
    historyNote: string;
    silverHeading: string;
    silverNote: string;
    /** Marathi heading for the rate line (searchers type "आज सोन्याचा दर घाटकोपर") */
    marathiHeading: string;
  };
}

export type { CoinMetal };
export interface CoinOccasion {
  id: 'dhanteras' | 'akshaya' | 'diwali' | 'wedding' | 'baby' | 'home';
  name: string;
  hi: string;
  big: string;
  text: string;
  textHi: string;
  /** coins drawn in the panel */
  coins: [CoinMetal, number][];
  /** what "Price this" fills into the calculator */
  metal: CoinMetal;
  weight: number;
  /** panel colours: two ground tones, accent, light accent, ink on the accent button */
  colours: [string, string, string, string, string];
}
export interface CoinsContent {
  heroHi: string;
  weights: Record<CoinMetal, number[]>;
  limits: Record<CoinMetal, [number, number]>;
  /** approximate MMTC-PAMP gold coin diameters in mm (designs vary) */
  sizeMm: Record<number, number>;
  occasions: CoinOccasion[];
  compare: {
    coin: { tag: string; title: string; hi: string; purity: string; purityPct: number; points: [string, string][] };
    jewellery: { tag: string; title: string; hi: string; purity: string; purityPct: number; points: [string, string][] };
  };
}

export interface DiamondReportLine {
  label: string;
  value: string;
  text: string;
  hi: string;
}
export interface DiamondCounterCard {
  title: string;
  text: string;
  hi: string;
  /** a tray or hero photo name in /images/redesign; none = the drawn design sketch */
  photo?: { name: string; wide?: boolean; focus: string };
  cta: string;
  /** the WhatsApp message after the greeting */
  ask: string;
}
export interface DiamondContent {
  compare: {
    natural: { title: string; from: string; hi: string };
    lab: { title: string; from: string; hi: string };
    same: string[];
    proofHi: string;
  };
  report: DiamondReportLine[];
  reportNote: string;
  /** carat → approximate diameter in mm of a round brilliant */
  carats: [number, number][];
  caratHi: string;
  counter: DiamondCounterCard[];
  counterNote: string;
}

export type RepairProblemId = 'chain' | 'clasp' | 'ring' | 'stone' | 'dull' | 'ear' | 'payal' | 'bangle';
export interface RepairProblem {
  id: RepairProblemId;
  title: string;
  hi: string;
  fix: string;
  fixHi: string;
  /** typical time, shown with "usually" */
  time: string;
  /** the WhatsApp message after the greeting */
  ask: string;
}
export interface RepairContent {
  heroHi: string;
  pickerHi: string;
  problems: RepairProblem[];
  /** step titles for "How it works"; the step text is the section's bullets */
  steps: string[];
  slipHi: string;
  slip: { piece: string; work: string; ready: string; weightIn: number; added: number; customer: string; shop: string };
  sizeHi: string;
  redesign: { title: string; text: string }[];
}

/** The three non-service pages (our story, collections, gemstones): head and schema data only; their body lives in components/pages. */
export const EDITORIAL_PAGES: Record<
  'our_story' | 'collections' | 'gemstones',
  { h1: string; image: { src: string; alt: string } }
> = {
  our_story: {
    h1: 'Our Story: Family Jewellers on Jivdaya Lane, Ghatkopar West',
    image: { src: '/images/redesign/hero-our-story-1920.webp', alt: 'Our story' },
  },
  collections: {
    h1: 'Gold & Diamond Jewellery Designs in Ghatkopar',
    image: { src: '/images/redesign/hero-collections-1920.webp', alt: 'Collections' },
  },
  gemstones: {
    h1: 'Rashi Gemstones in Ghatkopar',
    image: { src: '/images/redesign/hero-gemstones-1920.webp', alt: 'Gemstones' },
  },
};

const G = 'Namaste Mr. Soni';

export type ServiceContentKey =
  | 'gold_rate'
  | 'bridal'
  | 'old_gold_exchange'
  | 'silver'
  | 'gold_dream_scheme'
  | 'gold_silver_coins'
  | 'diamond_jewellery'
  | 'jewellery_repair'
  | 'piercing';

export const PAGE_CONTENT: Record<ServiceContentKey, ServicePageContent> = {
  gold_rate: {
    key: 'gold_rate',
    eyebrow: 'Updated every trading day',
    h1: 'Gold Rate Today in Ghatkopar, Mumbai',
    intro:
      'Check today’s benchmark gold rate for 24K, 22K (916) and 18K gold, plus silver, before you visit our shop on Jivdaya Lane, Ghatkopar West. For our exact shop rate including making charges, message us on WhatsApp.',
    image: {
      src: '/images/gold-bangle.webp',
      width: 800,
      height: 533,
      alt: 'Gold bangle – check today’s 22K gold rate in Ghatkopar',
    },
    primaryCta: {
      kind: 'whatsapp',
      label: 'Get Our Shop’s Rate on WhatsApp',
      message: `${G}, could you share today's 22K and 18K gold rate at your shop?`,
      intent: 'gold_rate',
    },
    rateTables: {
      perGramHeading: 'Gold rate per gram in Ghatkopar today',
      perGramNote: 'Market rate, before 3% GST and making charges.',
      historyHeading: 'Gold rate in Ghatkopar: today and last 4 days',
      historyNote: 'Market rate per 10 grams for today and the last 4 trading days. Weekends and market holidays have no rate.',
      silverHeading: 'Silver rate today in Ghatkopar',
      silverNote: 'Market rate for 999 silver, before 3% GST and making charges.',
      marathiHeading: 'आज घाटकोपरमधील सोन्याचा दर',
    },
    sections: [
      {
        heading: 'Which gold rate is shown here?',
        paragraphs: [
          'The rates above are the day’s market rate for gold and silver in India. An opening and a closing rate are published on trading days; weekends and market holidays have no new rate.',
          'The market rate excludes 3% GST and making charges, so the final price of a piece of jewellery at any shop will be higher. Ask us on WhatsApp and we will share our current shop rate for the purity you want.',
        ],
      },
      {
        heading: '24K vs 22K vs 18K gold',
        bullets: [
          '24K (999) – 99.9% pure gold. Used for coins and bars; too soft for most jewellery.',
          '22K (916) – 91.6% gold. The standard for Indian gold jewellery such as bangles, chains, necklaces and mangalsutras.',
          '18K (750) – 75% gold. Stronger, so it is used for diamond and stone-set jewellery.',
        ],
      },
      {
        heading: 'How the price of gold jewellery is worked out',
        paragraphs: [
          'Jewellery price = gold rate for the purity × weight, plus making charges, plus 3% GST. Stone-set pieces also include the value of the stones. We explain every part of the bill before you buy.',
        ],
      },
      {
        heading: 'Always check the BIS hallmark',
        paragraphs: [
          'Every gold piece we sell carries the BIS hallmark with a 6-digit HUID code. You can verify the purity of any hallmarked piece yourself on the BIS Care app.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What is the 22K gold rate today in Ghatkopar?',
        a: 'The live market rate for 22K (916) gold is shown at the top of this page per 10 grams. For our shop rate including making charges, WhatsApp us on +91 91361 75991.',
      },
      {
        q: 'What is the gold rate per gram today in Ghatkopar?',
        a: 'The per gram rate is the per 10 gram rate divided by 10. The table on this page shows today’s market rate for 1 g, 8 g, 10 g and 100 g of 24K, 22K and 18K gold, before 3% GST and making charges.',
      },
      {
        q: 'What is the 916 gold rate today in Ghatkopar?',
        a: '916 gold is 22 carat gold (91.6% pure). Its rate is the 22K (916) price in the tables on this page, per gram and per 10 grams, from today’s market rate.',
      },
      {
        q: 'What is 22 carat 916 KDM gold?',
        a: 'KDM is an older trade name for 22 carat jewellery. Today the proof of 916 purity is the BIS hallmark with a 6-digit HUID code, which you can check on the BIS Care app. Every gold piece we sell is BIS hallmarked.',
      },
      {
        q: 'What is the silver rate today in Ghatkopar?',
        a: 'The silver table on this page shows today’s market rate for 999 silver per gram, per 10 grams, per 100 grams and per kg. For our shop price on silver jewellery and articles, WhatsApp us on +91 91361 75991.',
      },
      {
        q: 'Why is the shop price higher than the gold rate?',
        a: 'The benchmark gold rate excludes 3% GST and making charges. The final jewellery price adds both, and the value of any stones.',
      },
      {
        q: 'When does the gold rate change?',
        a: 'The market rate is published as an opening and a closing rate on trading days. On days the market is closed, the last published rate is shown with its date.',
      },
    ],
    related: ['old_gold_exchange', 'bridal', 'silver'],
  },

  bridal: {
    key: 'bridal',
    eyebrow: 'For the bride and her family',
    h1: 'Bridal Jewellery in Ghatkopar West',
    intro:
      'Bridal Kundan and Polki sets, BIS hallmarked gold necklaces, mangalsutras and made-to-order pieces – chosen with your family at our shop on Jivdaya Lane, Ghatkopar West, where families have trusted us since 1990.',
    image: {
      src: '/images/bridal-pearl-necklace-ghatkopar.webp',
      width: 1200,
      height: 800,
      alt: 'Bridal necklace in a red jewellery box at Soni Khimraj Lalji Jewellers, Ghatkopar West',
    },
    primaryCta: { kind: 'book_visit', label: 'Book a Bridal Appointment', purpose: 'bridal' },
    secondaryCta: {
      kind: 'whatsapp',
      label: 'Ask for the bridal catalogue',
      message: `${G}, please share your bridal jewellery catalogue on WhatsApp.`,
      intent: 'catalogue_browse',
      category: 'bridal',
    },
    serviceType: 'Bridal jewellery',
    sections: [
      {
        heading: 'What you will find',
        bullets: [
          'Bridal Kundan, Polki and temple jewellery sets',
          'BIS hallmarked 22K (916) gold necklaces, haar, bangles and earrings',
          '22K gold mangalsutras, and diamond mangalsutras in 18K gold',
          'Diamond and laboratory-grown diamond pieces for engagement and reception',
          'Custom and made-to-order pieces from your design or photo',
        ],
        links: [{ label: 'Diamond jewellery in Ghatkopar', to: '/diamond-jewellery-ghatkopar' }],
      },
      {
        heading: 'How a bridal visit works',
        bullets: [
          'Book a time that suits your family – we are open every day, 10 AM to 9:30 PM.',
          'Tell us the functions, outfits and budget, and we will bring out the right pieces.',
          'Want something different? Share a design or photo and our karigars can make it to order.',
          'Every gold piece is BIS hallmarked with a HUID code you can check on the BIS Care app.',
        ],
      },
      {
        heading: 'Exchange old gold towards bridal jewellery',
        paragraphs: [
          'Many families use old gold towards the bride’s jewellery. We test the purity of your old gold in front of you and give you its value against new pieces.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Do I need an appointment for bridal shopping?',
        a: 'Walk-ins are welcome every day from 10 AM to 9:30 PM. Booking a time lets us keep the counter and pieces ready for your family.',
      },
      {
        q: 'Can you make a bridal set to my design?',
        a: 'Yes. Share a design, photo or idea and our karigars will make it to order.',
      },
      {
        q: 'Can I use my old gold for bridal jewellery?',
        a: 'Yes. We test its purity in front of you and give you its value against new jewellery.',
      },
    ],
    related: ['diamond_jewellery', 'old_gold_exchange', 'gold_rate'],
  },

  old_gold_exchange: {
    key: 'old_gold_exchange',
    eyebrow: 'Payment or new designs',
    h1: 'Old Gold Exchange and Cash for Gold in Ghatkopar West',
    intro:
      'Sell your old or unused gold, or turn it into new jewellery. Bring it to our shop on Jivdaya Lane, Ghatkopar West, opposite Savla Hospital. We test the purity in front of you and tell you its value, then you choose payment or exchange.',
    image: {
      src: '/images/gold-wedding-bands-ghatkopar.webp',
      width: 1600,
      height: 1067,
      alt: 'Gold rings – exchange old gold for new jewellery in Ghatkopar West',
    },
    primaryCta: {
      kind: 'whatsapp',
      label: 'Get My Old Gold Valued',
      message: `${G}, I'd like to get my old gold valued for sale or exchange. Approximate weight: ___ g. I can share a photo here.`,
      intent: 'old_gold_valuation',
      category: 'exchange',
    },
    secondaryCta: { kind: 'book_visit', label: 'Book a visit', purpose: 'old_gold_exchange' },
    serviceType: 'Old gold exchange',
    sections: [
      {
        heading: 'How old gold exchange works',
        bullets: [
          'Walk in, or send us a photo and approximate weight on WhatsApp for a first idea.',
          'At the shop, we test the purity of your old gold in front of you, free of charge.',
          'Its value is worked out after testing, piece by piece, on the day’s gold rate for that purity and weight.',
          'You choose: take the payment, or put the value towards new jewellery from our collection or a piece made to order.',
        ],
      },
      {
        heading: 'Payment or exchange?',
        bullets: [
          'Payment: the value of your gold, paid to you today.',
          'Exchange: its value goes towards new BIS hallmarked jewellery or a piece made to order.',
        ],
      },
      {
        heading: 'What to bring',
        bullets: [
          'Your gold.',
          'A photo ID such as Aadhaar, and your PAN card for larger amounts.',
          'The original bill if you have it; it helps but isn’t required.',
        ],
      },
      {
        heading: 'Why exchange with us',
        bullets: [
          'Purity tested in front of you – nothing happens out of sight.',
          'Valued by a Govt. approved gold valuer.',
          'The family jeweller of Ghatkopar West since 1990.',
          'Every new gold piece is BIS hallmarked with a HUID code.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How is my old gold valued?',
        a: 'We test its purity in front of you, then value it on the day’s gold rate for that purity and weight. Stones and other non-gold parts are not counted. You can take that value as payment or put it towards new jewellery.',
      },
      {
        q: 'Do you buy old gold in Ghatkopar?',
        a: 'Yes. We test it in front of you, tell you its value, and you can take the payment or use it towards new jewellery.',
      },
      {
        q: 'What do I need to bring to sell old gold?',
        a: 'A photo ID such as Aadhaar, and your PAN card for larger amounts. Bring the original bill if you have it; it helps but isn’t required.',
      },
      {
        q: 'Can I get an idea of the value before visiting?',
        a: 'Yes. Send a photo and approximate weight on WhatsApp (+91 91361 75991) and we will guide you. The final value is confirmed after testing at the shop.',
      },
      {
        q: 'Where can I check today’s gold rate?',
        a: 'See our Gold Rate Today page for the daily market rate for 24K, 22K and 18K gold.',
      },
    ],
    related: ['gold_rate', 'jewellery_repair', 'gold_silver_coins'],
  },

  silver: {
    key: 'silver',
    eyebrow: 'Silver for every occasion',
    h1: 'Silver Jewellery & Articles in Ghatkopar',
    intro:
      'Along with gold and diamond jewellery, we keep silver jewellery, gift articles and pooja items at our shop on Jivdaya Lane, Ghatkopar West. Ask for our latest silver catalogue on WhatsApp or drop in any day from 10 AM to 9:30 PM.',
    image: {
      src: '/images/silver-shelves-shop-ghatkopar-west.webp',
      width: 1200,
      height: 800,
      alt: 'Silver glasses, bowls and plates on the shelves inside Soni Khimraj Lalji Jewellers, Jivdaya Lane, Ghatkopar West',
    },
    primaryCta: {
      kind: 'whatsapp',
      label: 'Ask for the Silver Catalogue',
      message: `${G}, please share your latest silver jewellery and silver articles catalogue on WhatsApp.`,
      intent: 'silver_catalogue',
      category: 'silver',
    },
    serviceType: 'Silver jewellery and articles',
    sections: [
      {
        heading: 'What we have in silver',
        bullets: [
          'Silver jewellery, including payal',
          'Silver glasses, plates and bowls',
          'Silver gift articles',
          'Silver pooja items and idols',
          'Silver coins',
        ],
        links: [{ label: 'Gold and silver coins in Ghatkopar', to: '/gold-silver-coins-ghatkopar' }],
      },
      {
        heading: 'Silver gifts',
        paragraphs: ['Silver glasses, bowls, plates and coins for weddings, births and festivals. Ask for gift options on WhatsApp.'],
        photo: {
          src: '/images/silver-shelves-shop-ghatkopar-west.webp',
          width: 1200,
          height: 800,
          alt: 'Silver glasses, bowls and plates on the shelves inside Soni Khimraj Lalji Jewellers, Jivdaya Lane, Ghatkopar West',
        },
      },
      {
        heading: 'Today’s silver rate',
        paragraphs: [
          'The market silver rate for 1 gram, 10 grams, 100 grams and 1 kg is shown on our Gold Rate Today page. For the price of a particular piece, ask us on WhatsApp.',
        ],
        links: [{ label: 'Silver rate today in Ghatkopar', to: '/gold-rate-today-ghatkopar#rate-silver' }],
      },
    ],
    faqs: [
      {
        q: 'Do you sell silver jewellery in Ghatkopar West?',
        a: 'Yes – silver jewellery, gift articles and pooja items, at our shop on Jivdaya Lane, Ghatkopar West.',
      },
      {
        q: 'Can I see the silver collection before visiting?',
        a: 'Yes. Message us on WhatsApp (+91 91361 75991) and we will share photos of what is in stock.',
      },
      {
        q: 'Do you have silver payal in Ghatkopar?',
        a: 'Yes, at our shop on Jivdaya Lane, Ghatkopar West. Ask on WhatsApp for designs in stock.',
      },
    ],
    related: ['gold_silver_coins', 'gold_rate', 'bridal'],
  },

  // Terms from the shop's scheme card and the owner (2026-11-30). Advance against jewellery only:
  // never a cash refund (BUDS Act 2019), and no girvi/pledge wording.
  gold_dream_scheme: {
    key: 'gold_dream_scheme',
    eyebrow: 'Pay 12 months, we add 2',
    h1: 'Gold Dream Scheme: Monthly Gold Savings in Ghatkopar West',
    intro:
      'Pay a fixed amount every month for 12 months, and we add 2 months’ worth as a bonus. Use the full amount for gold or diamond jewellery at our shop on Jivdaya Lane, Ghatkopar West, opposite Savla Hospital.',
    image: {
      src: '/images/gold-bangle.webp',
      width: 800,
      height: 533,
      alt: 'Gold jewellery – Gold Dream Scheme monthly savings plan',
    },
    primaryCta: {
      kind: 'whatsapp',
      label: 'Ask About the Scheme',
      message: `${G}, please share the details of the Gold Dream Scheme.`,
      intent: 'scheme_enquiry',
    },
    secondaryCta: { kind: 'book_visit', label: 'Book a visit', purpose: 'general' },
    serviceType: 'Gold savings scheme',
    sections: [
      {
        heading: 'How the scheme works',
        bullets: [
          'Choose a monthly amount: ₹500, ₹1,000, ₹2,000, ₹3,000, ₹4,000 or ₹5,000.',
          'Pay it at the shop every month for 12 months.',
          'We add 2 months’ worth as a bonus when all 12 payments are made.',
          'Use the full amount for gold or diamond jewellery from our shop.',
        ],
      },
      {
        heading: 'What you get',
        bullets: [
          '₹500 a month: you pay ₹6,000, we add ₹1,000, you get ₹7,000 of jewellery',
          '₹1,000 a month: you pay ₹12,000, we add ₹2,000, you get ₹14,000 of jewellery',
          '₹2,000 a month: you pay ₹24,000, we add ₹4,000, you get ₹28,000 of jewellery',
          '₹3,000 a month: you pay ₹36,000, we add ₹6,000, you get ₹42,000 of jewellery',
          '₹4,000 a month: you pay ₹48,000, we add ₹8,000, you get ₹56,000 of jewellery',
          '₹5,000 a month: you pay ₹60,000, we add ₹10,000, you get ₹70,000 of jewellery',
        ],
      },
      {
        heading: 'Scheme rules',
        bullets: [
          'No stopping once you start: the scheme runs for all 12 months.',
          'There is no cash refund.',
          'The amount is used for gold or diamond jewellery only, not for coins or silver.',
          'Missed a month? Pay it later; the bonus still applies once all 12 payments are made.',
        ],
      },
    ],
    scheme: {
      steps: [
        { title: 'Get your scheme card', text: 'Choose a monthly amount, from ₹500. The same amount every month.' },
        { title: 'Pay at the shop for 12 months', text: 'Each payment is written on your card with the date and signed. Missed a month? Pay it later.' },
        { title: 'We add 2 months as a bonus', text: 'When all 12 payments are made, two more months’ worth is added.' },
        { title: 'Choose your jewellery', text: 'Use the full amount for gold or diamond jewellery from our shop.' },
      ],
      rules: [
        {
          title: 'No stopping once you start',
          text: 'The scheme runs for all 12 months. You can’t stop it in between.',
          hi: 'एक बार शुरू करने के बाद बीच में बंद नहीं कर सकते।',
          note: 'If you truly can’t continue, what you paid can be used for gold jewellery, without the bonus.',
          strict: true,
        },
        { title: 'No cash refund', text: 'The scheme amount is used only for jewellery.', hi: 'पैसे नकद वापस नहीं मिलेंगे, सिर्फ़ गहने मिलेंगे।', strict: true },
        { title: 'Gold or diamond jewellery only', text: 'Not for coins or silver.', hi: 'सिर्फ़ सोने या हीरे के गहने, सिक्के या चांदी नहीं।' },
        { title: 'Missed a month? Pay it later', text: 'The 2-month bonus still applies once all 12 payments are made.', hi: 'महीना छूट गया? बाद में भर दें, बोनस फिर भी मिलेगा।' },
      ],
    },
    faqs: [
      {
        q: 'What is the Gold Dream Scheme?',
        a: 'A monthly savings plan at our Ghatkopar West shop. You pay a fixed amount for 12 months, we add 2 months’ worth as a bonus, and you use the full amount for gold or diamond jewellery.',
      },
      {
        q: 'What is the minimum monthly amount?',
        a: '₹500 a month. The usual amounts are ₹500, ₹1,000, ₹2,000, ₹3,000, ₹4,000 and ₹5,000; other amounts up to ₹1,00,000 a month are confirmed with Mr. Soni when you join.',
      },
      {
        q: 'What if I miss a month?',
        a: 'Pay it later. The 2-month bonus still applies once all 12 payments are made.',
      },
      {
        q: 'Can I take the money back in cash?',
        a: 'No. The scheme amount is used only for jewellery. Once you start, the scheme runs for all 12 months; if you truly can’t continue, what you paid can be used for gold jewellery, without the bonus.',
      },
      {
        q: 'Can I stop the scheme in between?',
        a: 'No. Once you start, the scheme runs for all 12 months. If you truly can’t continue, what you paid can be used for gold jewellery, without the bonus.',
      },
      {
        q: 'Can I use the scheme for coins or silver?',
        a: 'No. The scheme is for gold or diamond jewellery only.',
      },
    ],
    related: ['bridal', 'diamond_jewellery', 'gold_rate'],
  },

  gold_silver_coins: {
    key: 'gold_silver_coins',
    eyebrow: 'For gifts, festivals and savings',
    h1: 'Gold and Silver Coins in Ghatkopar West',
    intro:
      'Buy MMTC-PAMP gold and silver coins, or our own gold and silver coins, at our shop on Jivdaya Lane, Ghatkopar West, opposite Savla Hospital. Message us on WhatsApp for today’s price and the weights in stock.',
    image: {
      src: '/images/redesign/hero-coins-1920.webp',
      width: 1920,
      height: 1072,
      alt: 'Gold and silver coins at Soni Khimraj Lalji Jewellers, Ghatkopar West',
    },
    primaryCta: {
      kind: 'whatsapp',
      label: 'Ask Today’s Coin Price',
      message: `${G}, what is today's price for a ___ g gold/silver coin?`,
      intent: 'coin_enquiry',
    },
    serviceType: 'Gold and silver coins',
    offers: [
      'MMTC-PAMP 24K gold coins (1 g, 2 g, 5 g, 10 g)',
      'MMTC-PAMP silver coins',
      'Soni Khimraj Lalji gold coins',
      'Soni Khimraj Lalji silver coins',
    ],
    sections: [
      {
        heading: 'Coins we keep',
        bullets: [
          'MMTC-PAMP gold coins, 24K, in 1 g, 2 g, 5 g and 10 g',
          'MMTC-PAMP silver coins',
          'Our own gold and silver coins, popular as gifts for festivals, weddings and new beginnings',
        ],
      },
      {
        heading: 'How a coin is priced',
        paragraphs: [
          'A coin’s price is the day’s gold or silver rate for its weight and purity, plus a small charge for minting and packing, plus 3% GST. Coins carry much lower charges than jewellery, which is why they’re often bought for saving. Ask us for today’s price of the exact coin you want.',
        ],
      },
      {
        heading: 'Gold coin or gold jewellery?',
        bullets: [
          'Our gold coins are 24K gold, in 1 g, 2 g, 5 g and 10 g, kept for saving or gifting.',
          'Jewellery is usually 22K (916) gold and carries making charges for the design.',
          'You can see today’s benchmark rate on our Gold Rate Today page.',
        ],
        links: [{ label: 'Gold rate today in Ghatkopar', to: '/gold-rate-today-ghatkopar' }],
      },
      { heading: 'Coins for gifts and festivals', paragraphs: ['Common choices among families who shop with us.'] },
    ],
    coins: {
      heroHi: 'सोने और चांदी के सिक्के, आज के रेट पर।',
      weights: { gold: [1, 2, 5, 10], silver: [10, 20, 50, 100] },
      limits: { gold: [0.5, 100], silver: [1, 1000] },
      sizeMm: { 1: 14, 2: 16, 5: 20, 10: 25 },
      occasions: [
        { id: 'dhanteras', name: 'Dhanteras', hi: 'धनतेरस', big: '1 g – 2 g gold', coins: [['gold', 1], ['gold', 2]], metal: 'gold', weight: 1,
          text: 'A small gold coin is the traditional buy; many families add a silver coin for the puja.', textHi: 'छोटा सोने का सिक्का, पूजा के लिए चांदी का सिक्का।',
          colours: ['#3a2606', '#0d0a04', '#f2c14e', '#fff1c2', '#1b1204'] },
        { id: 'akshaya', name: 'Akshaya Tritiya', hi: 'अक्षय तृतीया', big: '2 g – 5 g gold', coins: [['gold', 2], ['gold', 5]], metal: 'gold', weight: 2,
          text: 'Gold for a good start to the year: a 2 g or 5 g coin.', textHi: 'शुभ शुरुआत के लिए 2 या 5 ग्राम सोने का सिक्का।',
          colours: ['#4a2400', '#120800', '#ff9a2e', '#ffe0b0', '#1f0e00'] },
        { id: 'diwali', name: 'Diwali', hi: 'दिवाली', big: 'Silver coins', coins: [['silver', 10], ['silver', 10], ['gold', 1]], metal: 'silver', weight: 10,
          text: 'Silver coins for many guests; a gold coin for close family.', textHi: 'कई मेहमानों के लिए चांदी के सिक्के, अपनों के लिए सोने का।',
          colours: ['#3b0f2c', '#100510', '#ff9f2e', '#ffd9a8', '#1e0a14'] },
        { id: 'wedding', name: 'Wedding', hi: 'शादी', big: '5 g – 10 g gold', coins: [['gold', 5], ['gold', 10]], metal: 'gold', weight: 5,
          text: 'A 5 g or 10 g gold coin as a shagun gift, or silver coins as return gifts.', textHi: 'शगुन में 5 या 10 ग्राम सोने का सिक्का।',
          colours: ['#4a0b0b', '#140303', '#ffb000', '#ffe3a3', '#200606'] },
        { id: 'baby', name: 'New baby', hi: 'बच्चे का जन्म', big: '1 g gold or silver', coins: [['gold', 1], ['silver', 10]], metal: 'gold', weight: 1,
          text: 'A 1 g gold coin or a silver coin to welcome the baby.', textHi: 'नन्हे मेहमान के लिए 1 ग्राम सोने का या चांदी का सिक्का।',
          colours: ['#16343a', '#081416', '#ffc4ad', '#ffe7dc', '#2a1810'] },
        { id: 'home', name: 'New home', hi: 'गृह प्रवेश', big: 'Silver coin', coins: [['silver', 20], ['gold', 1]], metal: 'silver', weight: 20,
          text: 'A silver coin for the griha pravesh puja, or a small gold coin.', textHi: 'गृह प्रवेश पूजा के लिए चांदी का सिक्का।',
          colours: ['#13361b', '#061208', '#9fd36b', '#e3f5cf', '#0d1f08'] },
      ],
      compare: {
        coin: {
          tag: 'To save and to gift', title: 'Gold coin', hi: 'बचत और तोहफ़े के लिए', purity: '24K purity', purityPct: 99.99,
          points: [
            ['Only a small minting charge', 'You pay mostly for the gold itself'],
            ['Sealed card, 1 g to 10 g', 'MMTC-PAMP and our own coins'],
            ['Best for savings and gifts', 'Dhanteras, weddings, a new baby'],
          ],
        },
        jewellery: {
          tag: 'To wear and to pass on', title: 'Gold jewellery', hi: 'पहनने और संजोने के लिए', purity: '22K (916) purity', purityPct: 91.6,
          points: [
            ['Making charges for the design', 'The craft of the karigar is part of the price'],
            ['BIS hallmark with HUID', 'Check it yourself on the BIS Care app'],
            ['Best for wearing and weddings', 'Bangles, chains, necklaces, mangalsutras'],
          ],
        },
      },
    },
    faqs: [
      {
        q: 'Do you sell MMTC-PAMP coins in Ghatkopar?',
        a: 'Yes. We keep MMTC-PAMP gold and silver coins at our shop on Jivdaya Lane, Ghatkopar West. WhatsApp +91 91361 75991 for the weights in stock today.',
      },
      {
        q: 'What is the price of a 1 gram gold coin today?',
        a: 'It is the day’s 24K gold rate for 1 gram, plus a small minting charge and 3% GST. Message us for today’s exact price.',
      },
      {
        q: 'Do you have silver coins for Diwali and gifts?',
        a: 'Yes, MMTC-PAMP silver coins and our own silver coins. Ask on WhatsApp for designs and weights.',
      },
      {
        q: 'Can I sell back or exchange my gold or silver coins?',
        a: 'Yes. We test the coin in front of you, tell you its value, and you can take the money or put it towards new jewellery.',
      },
    ],
    related: ['gold_rate', 'silver', 'old_gold_exchange'],
  },

  diamond_jewellery: {
    key: 'diamond_jewellery',
    eyebrow: 'Natural and laboratory-grown, both certified',
    h1: 'Diamond Jewellery in Ghatkopar West',
    intro:
      'Diamond rings, earrings, pendants and mangalsutras with natural or laboratory-grown diamonds, each with its certificate, set in BIS hallmarked gold. Kisna diamond jewellery is also available at our Jivdaya Lane shop.',
    image: {
      src: '/images/redesign/tray-diamond-studs-1200.webp',
      width: 1200,
      height: 1200,
      alt: 'Diamond studs in gold at Soni Khimraj Lalji Jewellers, Ghatkopar West',
    },
    primaryCta: {
      kind: 'whatsapp',
      label: 'Ask for Diamond Designs',
      message: `${G}, please share your diamond jewellery designs on WhatsApp.`,
      intent: 'catalogue_browse',
      category: 'diamond',
    },
    secondaryCta: { kind: 'book_visit', label: 'Book a visit', purpose: 'general' },
    serviceType: 'Diamond and laboratory-grown diamond jewellery',
    offers: [
      'Diamond rings',
      'Diamond earrings and studs',
      'Diamond mangalsutras and pendants',
      'Laboratory-grown diamond jewellery',
      'Kisna diamond jewellery',
    ],
    sections: [
      {
        heading: 'Natural or laboratory-grown?',
        paragraphs: [
          'Both are real diamonds with the same hardness and sparkle. A natural diamond is mined; a laboratory-grown diamond is grown in a laboratory and costs less for the same size. Every diamond piece we sell comes with its certificate, which states which one it is, so you always know what you’re buying. Laboratory-grown diamonds come with an IGI or GIA certificate.',
        ],
      },
      {
        heading: 'What to check before you buy',
        bullets: [
          'The diamond certificate: natural or laboratory-grown, carat, and colour and clarity where graded',
          'The BIS hallmark and HUID code on the gold',
          'A clear bill showing the gold, the diamonds and the making charges separately',
        ],
      },
      {
        heading: 'Diamond size by carat',
        paragraphs: [
          'A round diamond of 1 carat is about 6.4 mm across; 0.5 carat is about 5.2 mm and 2 carats about 8.1 mm. Carat is weight (1 carat is 0.2 grams); the size across also depends on the cut.',
        ],
      },
      {
        heading: 'What you will find',
        bullets: [
          'Diamond rings, including engagement and solitaire rings',
          'Diamond earrings and studs',
          'Diamond mangalsutras and pendants',
          'Kisna diamond jewellery',
          'Pieces made to order from your design',
        ],
      },
    ],
    diamond: {
      compare: {
        natural: { title: 'Natural diamond', from: 'Formed deep in the earth, then mined', hi: 'प्राकृतिक हीरा: धरती से निकला' },
        lab: { title: 'Laboratory-grown diamond', from: 'Grown in a laboratory, in a few weeks', hi: 'लैबोरेटरी में बना हीरा' },
        same: ['Same look', 'Same sparkle', 'Same hardness'],
        proofHi: 'आँख से फ़र्क नहीं दिखता, सर्टिफ़िकेट बताता है।',
      },
      report: [
        { label: 'Natural or laboratory-grown', value: 'Laboratory-grown diamond', text: 'The most important line. It says “natural diamond” or “laboratory-grown diamond”.', hi: 'सबसे ज़रूरी लाइन: प्राकृतिक या लैबोरेटरी में बना हीरा।' },
        { label: 'Report number', value: 'SAMPLE 1234567', text: 'Type this number on the laboratory’s website. The same report should come up.', hi: 'रिपोर्ट नंबर लैब की वेबसाइट पर डालकर जाँचें।' },
        { label: 'Carat weight', value: '0.50 ct', text: 'The stone’s weight. 1 carat is 0.2 grams.', hi: 'वज़न: 1 कैरेट = 0.2 ग्राम।' },
        { label: 'Colour', value: 'F', text: 'From D, the whitest, towards yellow. D to J look white to most eyes.', hi: 'रंग: D सबसे सफ़ेद।' },
        { label: 'Clarity', value: 'VS1', text: 'How clean the stone is under a jeweller’s loupe. VS and better look clean to the eye.', hi: 'साफ़ाई: VS या उससे बेहतर आँख से साफ़ दिखता है।' },
      ],
      reportNote: 'GIA reports for laboratory-grown diamonds now say “Premium” or “Standard” instead of colour and clarity grades. IGI reports still give the grades.',
      carats: [
        [0.25, 4.1],
        [0.5, 5.2],
        [1, 6.4],
        [1.5, 7.4],
        [2, 8.1],
      ],
      caratHi: '1 कैरेट का हीरा लगभग 6.4 मिलीमीटर का होता है।',
      counter: [
        { title: 'Rings', text: 'Solitaires, engagement rings and everyday diamond bands.', hi: 'हीरे की अंगूठियाँ', photo: { name: 'hero-diamond', wide: true, focus: '75% 60%' }, cta: 'See ring designs', ask: 'please share your diamond ring designs.' },
        { title: 'Earrings and studs', text: 'Small studs for every day, bigger drops for weddings.', hi: 'हीरे के टॉप्स और इयररिंग्स', photo: { name: 'tray-diamond-studs', focus: '50% 55%' }, cta: 'See earring designs', ask: 'please share your diamond earring and stud designs.' },
        { title: 'Pendants', text: 'A single stone or a cluster on a fine gold chain.', hi: 'हीरे के पेंडेंट', photo: { name: 'tray-diamond-studs', focus: '45% 80%' }, cta: 'See pendant designs', ask: 'please share your diamond pendant designs.' },
        { title: 'Mangalsutras', text: 'Black beads in gold with a diamond pendant.', hi: 'हीरे वाला मंगलसूत्र', photo: { name: 'tray-mangalsutra', focus: '50% 50%' }, cta: 'See mangalsutra designs', ask: 'please share your diamond mangalsutra designs.' },
        { title: 'Made to order', text: 'Bring a photo or an old piece; we make it with the stone you choose.', hi: 'आपकी डिज़ाइन, आपका हीरा', cta: 'Share your design', ask: 'I would like a diamond piece made to my design.' },
      ],
      counterNote: 'Kisna diamond jewellery is also available at our shop.',
    },
    faqs: [
      {
        q: 'Do you sell laboratory-grown diamonds in Ghatkopar?',
        a: 'Yes, with an IGI or GIA certificate, set in BIS hallmarked gold.',
      },
      {
        q: 'Are laboratory-grown diamonds real diamonds?',
        a: 'Yes. They are real diamonds grown in a laboratory; the certificate states that a stone is laboratory-grown.',
      },
      {
        q: 'Do you have Kisna diamond jewellery?',
        a: 'Yes, Kisna diamond jewellery is available at our shop. Ask on WhatsApp for designs in stock.',
      },
    ],
    related: ['bridal', 'collections', 'gold_rate'],
  },

  piercing: {
    key: 'piercing',
    eyebrow: 'By hand, the traditional way',
    h1: 'Ear and Nose Piercing in Ghatkopar West',
    intro:
      'We pierce ears and noses by hand, with a needle, at our shop on Jivdaya Lane, Ghatkopar West, opposite Savla Hospital. Piercing is free when you buy the gold or silver stud from us. Babies, children and adults can walk in any day, 10 AM to 9:30 PM.',
    image: {
      src: '/images/redesign/hero-collections-1920.webp',
      width: 1920,
      height: 1072,
      alt: 'Gold earrings and jewellery on the counter – ear and nose piercing in Ghatkopar West',
    },
    primaryCta: {
      kind: 'whatsapp',
      label: 'Ask About Piercing',
      message: `${G}, I'd like to ask about ear / nose piercing. It is for a baby / child / adult: ___`,
      intent: 'piercing_enquiry',
    },
    serviceType: 'Ear and nose piercing',
    sections: [
      {
        heading: 'How piercing works at our shop',
        bullets: [
          'Walk in any day, Thursday too. You don’t need to book.',
          'Choose a gold or silver stud at the counter.',
          'We pierce by hand, with a needle.',
          'The stud goes in, and the piercing itself is free.',
        ],
      },
      {
        heading: 'What it costs',
        bullets: [
          'Piercing: free when you buy the stud from us.',
          'The stud: priced by weight on the day’s gold or silver rate, plus making charges and 3% GST.',
          'Bringing your own stud? Ask us on WhatsApp first.',
        ],
        links: [{ label: 'See today’s gold and silver rate', to: '/gold-rate-today-ghatkopar' }],
      },
      {
        heading: 'Piercing for babies and children',
        paragraphs: [
          'We pierce babies, children and adults. The American Academy of Pediatrics says there is little risk at any age when piercing is done carefully and looked after properly. Its general advice is to wait until a child is old enough to help care for it.',
          'For a baby, speak to your child’s doctor first.',
        ],
      },
      {
        heading: 'Looking after a new piercing',
        bullets: [
          'Keep the first stud in for at least 6 weeks, at night too. A nose piercing can take a few months to heal.',
          'Wash your hands before you touch it.',
          'Clean it once a day with mild, fragrance-free soap and water, then rinse well.',
          'Don’t use hydrogen peroxide on it.',
          'See a doctor quickly if it is swollen, hot, very painful or has pus. Leave the stud in unless the doctor tells you to take it out.',
        ],
        paragraphs: [
          'This is general advice from the American Academy of Dermatology and the UK’s NHS. It doesn’t replace your doctor.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How much does ear piercing cost in Ghatkopar?',
        a: 'At our shop, ear and nose piercing is free when you buy the gold or silver stud from us. You pay only for the stud, priced by weight on the day’s rate plus making charges and 3% GST.',
      },
      {
        q: 'Do you use a needle or a piercing gun?',
        a: 'A needle, by hand. We do not use a piercing gun.',
      },
      {
        q: 'Do you pierce babies’ ears?',
        a: 'Yes, we pierce babies, children and adults. For a baby, speak to your child’s doctor first.',
      },
      {
        q: 'Do I need to book for ear or nose piercing?',
        a: 'No. Walk in any day from 10 AM to 9:30 PM, Thursday included, at Jivdaya Lane, Ghatkopar West, opposite Savla Hospital.',
      },
      {
        q: 'How long does a new piercing take to heal?',
        a: 'Keep the first stud in an ear piercing for at least 6 weeks. A nose piercing can take a few months.',
      },
    ],
    related: ['jewellery_repair', 'gold_rate', 'collections'],
  },

  jewellery_repair: {
    key: 'jewellery_repair',
    eyebrow: 'Fixed, resized, remade',
    h1: 'Jewellery Repair and Custom Jewellery in Ghatkopar West',
    intro:
      'Broken chain, loose clasp or a ring that no longer fits? Bring it to our shop on Jivdaya Lane, Ghatkopar West. We repair, resize and polish gold and silver jewellery, make pieces to your design, and remake old jewellery into something new.',
    image: {
      src: '/images/redesign/hero-repair-1920.webp',
      width: 1920,
      height: 1072,
      alt: 'Jewellery repair at Soni Khimraj Lalji Jewellers, Ghatkopar West',
    },
    primaryCta: {
      kind: 'whatsapp',
      label: 'Send a Photo of Your Piece',
      message: `${G}, I'd like to get a piece of jewellery repaired or made. I'll share a photo here.`,
      intent: 'repair_enquiry',
      category: 'custom',
    },
    secondaryCta: { kind: 'book_visit', label: 'Book a visit', purpose: 'custom_order' },
    serviceType: 'Jewellery repair and custom jewellery',
    sections: [
      {
        heading: 'Repairs',
        bullets: ['Broken chains, clasps, hooks and links', 'Soldering', 'Ring resizing', 'Polishing and cleaning'],
      },
      {
        heading: 'How it works',
        bullets: [
          'Show us the piece at the counter, or send a photo on WhatsApp.',
          'We tell you the cost and when it will be ready before we start.',
          'For custom pieces, we agree the design, gold weight and price with you first.',
          'When you collect it, we weigh it again in front of you; anything added is written on your slip.',
        ],
      },
      {
        heading: 'Ring resizing and ring size',
        paragraphs: [
          'Indian ring sizes go from 1 to 30, and each size is about 0.4 mm wider inside: size 12 is about 16.3 mm across and size 13 about 16.7 mm. A ring can usually be made about 2 sizes bigger or smaller; we check the design first.',
        ],
      },
      {
        heading: 'Custom and redesign',
        bullets: [
          'Made to your design, sketch or photo',
          'Old jewellery redesigned into a new piece, using your own gold',
          'You can see the design and the approximate weight before we start',
        ],
      },
    ],
    repair: {
      heroHi: 'टूटा गहना? हम ठीक करते हैं, आपके सामने तौलकर।',
      pickerHi: 'क्या टूटा है? किसी भी दुकान का गहना, हम ठीक करते हैं।',
      problems: [
        { id: 'chain', title: 'Broken chain', hi: 'टूटी चेन', fix: 'We solder the broken link with gold of the same purity, then file and polish it so the join doesn’t show.', fixHi: 'टूटी कड़ी को उसी कैरेट के सोने से जोड़ते हैं।', time: 'Same day', ask: 'my chain is broken.' },
        { id: 'clasp', title: 'Loose clasp or hook', hi: 'ढीला हुक', fix: 'We tighten or replace the clasp, hook or lock, so the chain stays shut.', fixHi: 'हुक या लॉक कसते या बदलते हैं।', time: 'Same day', ask: 'the clasp or hook of my jewellery is loose.' },
        { id: 'ring', title: 'Ring doesn’t fit', hi: 'अंगूठी छोटी या बड़ी', fix: 'We make the ring bigger or smaller. We check the design first; most rings can move about 2 sizes.', fixHi: 'अंगूठी बड़ी या छोटी करते हैं।', time: '1 to 2 days', ask: 'my ring needs resizing.' },
        { id: 'stone', title: 'Loose or missing stone', hi: 'ढीला या गिरा नग', fix: 'We tighten the setting, or set a matching stone if one is missing.', fixHi: 'नग कसते हैं, या नया नग लगाते हैं।', time: '2 to 3 days', ask: 'a stone in my jewellery is loose or missing.' },
        { id: 'dull', title: 'Dull or blackened', hi: 'काला या फीका पड़ गया', fix: 'We clean and polish it back to a bright finish. Polishing removes a tiny amount of metal; we weigh it before and after.', fixHi: 'साफ़ और पॉलिश करके फिर से चमकाते हैं।', time: '1 to 2 days', ask: 'my jewellery needs cleaning and polishing.' },
        { id: 'ear', title: 'Earring screw or post', hi: 'झुमके की चूड़ी', fix: 'We replace a lost screw back, fix a bent post or a broken jhumka hook.', fixHi: 'झुमके की चूड़ी या कांटा ठीक करते हैं।', time: 'Same day', ask: 'my earring screw or post needs fixing.' },
        { id: 'payal', title: 'Payal or anklet hook', hi: 'पायल का हुक', fix: 'We fix the hook and loose ghungroo on silver payals and anklets.', fixHi: 'पायल का हुक और घुंघरू ठीक करते हैं।', time: 'Same day', ask: 'my payal needs repair.' },
        { id: 'bangle', title: 'Dented or cracked bangle', hi: 'पिचकी या टूटी चूड़ी', fix: 'We reshape dents and solder small cracks, then polish.', fixHi: 'चूड़ी का गड्ढा या दरार ठीक करते हैं।', time: '2 to 3 days', ask: 'my bangle is dented or cracked.' },
      ],
      steps: ['We weigh it in front of you', 'Cost and time, before we start', 'Design agreed first', 'Weighed again at pickup'],
      slipHi: 'देते समय और लेते समय, दोनों बार आपके सामने वज़न।',
      slip: { piece: '22K gold chain', work: 'Solder 1 link', ready: 'Today, 6 pm', weightIn: 12.34, added: 0.02, customer: 'R. Shah', shop: 'K. Soni' },
      sizeHi: 'अंगूठी आमतौर पर 2 साइज़ तक बड़ी या छोटी हो सकती है।',
      redesign: [
        { title: 'Tested', text: 'Your old gold is tested and weighed in front of you.' },
        { title: 'Agreed', text: 'Design, gold weight and price agreed before we start.' },
        { title: 'Made', text: 'Our karigar makes it from your gold.' },
        { title: 'Hallmarked', text: 'The new piece gets its own BIS hallmark and HUID.' },
      ],
    },
    faqs: [
      {
        q: 'Can you repair a broken gold chain?',
        a: 'Yes. Bring it to our shop or send a photo on WhatsApp, and we will tell you the cost and time first.',
      },
      {
        q: 'Can you resize a ring?',
        a: 'Yes, gold and silver rings can usually be made bigger or smaller. We check the ring first.',
      },
      {
        q: 'Can you make new jewellery from my old gold?',
        a: 'Yes. We test your old gold in front of you and use it towards the new design.',
      },
      {
        q: 'Do you repair jewellery bought from another shop?',
        a: 'Yes. We repair gold and silver jewellery bought from any shop. Bring it in or send a photo on WhatsApp.',
      },
    ],
    related: ['old_gold_exchange', 'bridal', 'collections'],
  },
};
