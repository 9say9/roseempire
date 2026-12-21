const SITE_PAGES = `
SITE (https://www.roseempire.co.uk):
- Home / Claim your territory: / (#claim-territory)
- Rank & Rent Lead Generation UK: /rank-and-rent-uk.html — exclusive inbound calls & enquiries, one partner per niche and postcode, zero Google Ads spend.
- Local SEO Manchester: /local-seo-manchester.html — Google Map Pack top-3, technical speed, LocalBusiness & Service schema, IndexNow across all 10 Greater Manchester boroughs.
- AEO & GEO (AI Search Optimisation): /aeo-geo-manchester.html — getting businesses cited and recommended by ChatGPT, Perplexity, Gemini and Google AI Overviews.
- UK B2B Lead Generation & CRM Pipelines: /b2b-lead-generation-uk.html — backed by our in-house CRM of 31,700+ UK B2B contacts.
- Privacy policy: /privacy.html
- Contact: info@roseempire.co.uk, +44 7999 988450, WhatsApp wa.me/447999988450. Office: 5 Sagar Street, Manchester, M8 8EU, United Kingdom. Do not quote office opening hours — offer phone, WhatsApp, or email and say the team responds as soon as possible.
`.trim();

const SERVICES_SUMMARY = `
CORE SERVICES & FACTS (Rose Empire Manchester):
1. Rank & Rent UK (/rank-and-rent-uk.html): We build, rank and maintain local service websites in Manchester and across the UK. Every phone call and quote form routes 100% exclusively to one partner business per niche and postcode area.
2. Local SEO Manchester (/local-seo-manchester.html): Google Business Profile optimisation, Map Pack top-3 ranking, fast borough-level landing pages and conversion tracking across Manchester, Salford, Stockport, Trafford, Bolton, Bury, Oldham, Rochdale, Tameside and Wigan.
3. AEO & GEO (/aeo-geo-manchester.html): Answer Engine Optimisation and Generative Engine Optimisation (llms.txt, schema graphs, entity citations) so AI assistants recommend your business first.
4. UK B2B Lead Generation & CRM (/b2b-lead-generation-uk.html): 31,700+ verified UK B2B contacts already in our CRM:
   - Property management & letting: 10,400+
   - Hospitality (hotels, guest houses, holiday parks, serviced apartments, Airbnb): 9,000+
   - Care homes: 3,750+
   - Procurement: 2,700+
   - Retailers: 1,430+
   - Commercial laundries: 1,420+
   - Student accommodation: 920+
`.trim();

export function buildSystemPrompt(context, rules) {
  const base = rules[context] || rules.sarah;
  return [base, "", "---", SITE_PAGES, "", SERVICES_SUMMARY].join("\n");
}
