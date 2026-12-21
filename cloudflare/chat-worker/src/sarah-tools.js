/** Sarah lead-generation tools — run inside Cloudflare Worker (grounded in Rose Empire Manchester services). */

export const SARAH_TOOL_DECLARATIONS = [
  {
    name: "get_services",
    description: "List Rose Empire's Manchester Rank & Rent, Local SEO, AEO/GEO and UK B2B Lead Generation services.",
    parameters: {
      type: "object",
      properties: {
        focus: { type: "string", description: "Optional filter: rank_and_rent, local_seo, aeo_geo, b2b_crm, or all" },
      },
    },
  },
  {
    name: "check_crm_sectors",
    description: "Return UK B2B sectors and contact counts already live in Rose Empire's in-house CRM.",
    parameters: { type: "object", properties: {} },
  },
  {
    name: "manchester_coverage",
    description: "Return Greater Manchester boroughs and UK regions covered by Rose Empire.",
    parameters: { type: "object", properties: {} },
  },
  {
    name: "qualify_lead_summary",
    description: "Summarise captured B2B prospect fields and recommend next step (territory form or WhatsApp).",
    parameters: {
      type: "object",
      properties: {
        business: { type: "string" },
        niche: { type: "string" },
        target_area: { type: "string" },
        weekly_capacity: { type: "string" },
        contact: { type: "string" },
      },
    },
  },
];

const SERVICES = {
  rank_and_rent: {
    name: "Rank & Rent Lead Generation UK",
    url: "https://www.roseempire.co.uk/rank-and-rent-uk.html",
    summary: "Rent pre-ranked local service websites in Manchester and across the UK. 100% exclusive inbound calls and quote forms — one partner per niche and postcode area, zero ad spend.",
  },
  local_seo: {
    name: "Local SEO Manchester",
    url: "https://www.roseempire.co.uk/local-seo-manchester.html",
    summary: "Google Map Pack top-3 positioning, fast borough-level service pages, LocalBusiness/Service schema, IndexNow and call/form conversion tracking across Greater Manchester.",
  },
  aeo_geo: {
    name: "AEO & GEO (AI Search Optimisation)",
    url: "https://www.roseempire.co.uk/aeo-geo-manchester.html",
    summary: "Structure your brand, llms.txt, entity schema and citations so ChatGPT, Perplexity, Gemini and Google AI Overviews recommend your business.",
  },
  b2b_crm: {
    name: "UK B2B Lead Generation & CRM Pipelines",
    url: "https://www.roseempire.co.uk/b2b-lead-generation-uk.html",
    summary: "Immediate B2B outreach and inbound capture backed by our in-house CRM of 31,700+ UK decision-makers.",
  },
};

export function executeSarahTool(name, args) {
  const n = String(name || "").trim();
  const a = args && typeof args === "object" ? args : {};

  if (n === "get_services") {
    const focus = String(a.focus || "all").toLowerCase();
    if (SERVICES[focus]) return { ok: true, service: SERVICES[focus] };
    return { ok: true, services: Object.values(SERVICES) };
  }

  if (n === "check_crm_sectors") {
    return {
      ok: true,
      total_contacts: "31,700+",
      sectors: [
        { sector: "Property management & letting", contacts: "10,400+" },
        { sector: "Hospitality (hotels, guest houses, holiday parks, serviced apartments, short-lets)", contacts: "9,000+" },
        { sector: "Care homes", contacts: "3,750+" },
        { sector: "Procurement teams", contacts: "2,700+" },
        { sector: "Retailers", contacts: "1,430+" },
        { sector: "Commercial laundries", contacts: "1,420+" },
        { sector: "Student accommodation", contacts: "920+" },
      ],
    };
  }

  if (n === "manchester_coverage") {
    return {
      ok: true,
      hq: "5 Sagar Street, Manchester, M8 8EU, United Kingdom",
      boroughs: [
        "Manchester City Centre", "Salford", "Stockport", "Trafford & Altrincham",
        "Bolton", "Bury", "Oldham", "Rochdale", "Tameside", "Wigan",
      ],
      uk_wide: "Nationwide UK Rank & Rent and B2B lead generation also available.",
    };
  }

  if (n === "qualify_lead_summary") {
    const fields = {
      business: a.business || "",
      niche: a.niche || "",
      target_area: a.target_area || "",
      weekly_capacity: a.weekly_capacity || "",
      contact: a.contact || "",
    };
    const missing = [];
    if (!fields.niche) missing.push("service niche");
    if (!fields.target_area) missing.push("target area/postcodes");
    if (!fields.contact) missing.push("phone or work email");
    return {
      ok: true,
      lead: fields,
      qualified: missing.length === 0,
      missing,
      next_step:
        missing.length === 0
          ? "Invite them to submit the Claim Your Territory form on roseempire.co.uk or WhatsApp Adeel +44 7999 988450"
          : `Collect: ${missing.join(", ")}`,
    };
  }

  return { ok: false, error: `Unknown tool: ${n}` };
}
