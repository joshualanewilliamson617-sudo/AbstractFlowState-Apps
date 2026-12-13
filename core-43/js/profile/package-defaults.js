// Default packages, taken from spartanburg-ai-sites-research/pricing-and-packages.md section 4
// ("my recommendation" prices from the research, Dec 2026). Lane edits these in Profile > Packages.
// Ranges come straight from the research; the default price is the middle of the range, rounded.

export const RESEARCH_SOURCE = 'spartanburg-ai-sites-research/pricing-and-packages.md, section 4 (recommended starter packages)';

export const PACKAGE_DEFAULTS = [
  {
    id: 'pkg-never-miss', name: 'Never Miss a Job', slug: 'never-miss-a-job', source: 'research', categories: ['hvac', 'plumbing', 'electrical', 'contractor', 'auto'],
    setupMinCents: 75000, setupMaxCents: 150000, setupDefaultCents: 110000,
    monthlyMinCents: 14900, monthlyMaxCents: 19900, monthlyDefaultCents: 17900, termMonths: 12,
    included: ['5-page site: home, services, service areas, reviews, contact', 'Call and Book buttons pinned on phones',
      'AI chatbot trained on your services and area: answers 24/7 and collects name, phone, address and problem',
      'Quote / service request form with alerts by text and email', 'Business email on your domain',
      'Google Business Profile cleanup and a review-request link', 'Hosting, small text edits and a monthly report'],
    notIncluded: ['Paid ads', 'Booking software subscription (connect your existing Housecall Pro or Jobber at no extra cost)', 'Professional photography'],
    addOns: [{ name: 'Connect Housecall Pro or Jobber booking', setupCents: 0, monthlyCents: 0 }],
    why: 'The average repair job is $318–$350 (Angi 2026, via Qvery). One extra job a month covers the monthly fee.',
  },
  {
    id: 'pkg-get-quote', name: 'Get the Quote', slug: 'get-the-quote', source: 'research', categories: ['lawn', 'cleaning', 'pressure'],
    setupMinCents: 50000, setupMaxCents: 90000, setupDefaultCents: 70000,
    monthlyMinCents: 9900, monthlyMaxCents: 12900, monthlyDefaultCents: 11900, termMonths: 12,
    included: ['3–5 page site with before-and-after gallery, service list, "starting at" prices and service-area towns',
      'Instant quote form (address, service, photos)', 'AI chatbot for after-hours questions', 'Business email',
      'Hosting, small text edits and a monthly report'],
    notIncluded: ['Paid ads', 'Booking software subscription (optional link to Jobber or Square booking)'],
    addOns: [{ name: 'Link to Jobber or Square booking', setupCents: 0, monthlyCents: 0 }],
    why: 'Weekly lawn and biweekly cleaning customers stay for months, so each lost lead is worth several visits.',
  },
  {
    id: 'pkg-order-direct', name: 'Order Direct', slug: 'order-direct', source: 'research', categories: ['restaurant', 'foodtruck'],
    setupMinCents: 50000, setupMaxCents: 90000, setupDefaultCents: 70000,
    monthlyMinCents: 9900, monthlyMaxCents: 14900, monthlyDefaultCents: 12900, termMonths: 12,
    included: ['1–3 page mobile site: menu, hours, location or truck schedule, catering form',
      'Commission-free online ordering through Square Online, connected for you',
      'AI chatbot for hours, menu, catering and allergy questions (with a "call to confirm" safety note)',
      'Text or email signup for specials', 'Hosting, small text edits and a monthly report'],
    notIncluded: ['Card processing fees (paid to Square)', 'A custom ordering app (quoted separately if needed)'],
    addOns: [{ name: 'Custom ordering app (quoted separately)', setupCents: null, monthlyCents: null }],
    why: 'A truck selling $2,000/mo through DoorDash delivery at 15–30% pays $300–$600/mo in commission (estimate from published rates).',
  },
  {
    id: 'pkg-entry', name: 'Low-cost entry offer', slug: 'entry-offer', source: 'research', categories: [],
    setupMinCents: 0, setupMaxCents: 30000, setupDefaultCents: 15000,
    monthlyMinCents: 12900, monthlyMaxCents: 12900, monthlyDefaultCents: 12900, termMonths: 12,
    included: ['For Facebook-only businesses that balk at a setup fee', 'Same core site, chatbot and lead capture as the matching package',
      'Hosting, small text edits and a monthly report'],
    notIncluded: ['Requires a 12-month term'],
    addOns: [],
    why: 'Close to the "monthly website" model agencies already sell ($900 + $99/mo).',
  },
];
