import { services } from "@/data/services";
import { teamMembers } from "@/data/team";
import { referrers } from "@/data/referrers";
import { blogPosts } from "@/data/blog";

const SITE_URL = "https://apexrehab.ca";

/**
 * /sitemap-ai.xml — companion sitemap weighted for AI answer engines.
 *
 * Standard Google sitemap lives at /sitemap.xml. This one ranks pages by
 * the kind of question an AI agent is likely to answer with our content:
 * definitional pages (FCE, FMC, Apex Vault), referrer hubs, and local
 * landing pages all rank near the top.
 */
type Entry = {
  loc: string;
  priority: number;
  changefreq: "weekly" | "monthly";
  /** Hint for AI consumers about why this page exists */
  intent: string;
};

export function GET() {
  const now = new Date().toISOString();

  const entries: Entry[] = [
    { loc: `${SITE_URL}/`, priority: 1.0, changefreq: "weekly", intent: "Clinic overview and primary entry point" },
    { loc: `${SITE_URL}/apex-vault`, priority: 1.0, changefreq: "weekly", intent: "Definitional: Apex Vault biometric passport — flagship product" },
    { loc: `${SITE_URL}/about`, priority: 0.9, changefreq: "monthly", intent: "Definitional: clinic positioning, biometric hub story" },
    { loc: `${SITE_URL}/services`, priority: 0.9, changefreq: "monthly", intent: "Index: tabbed services hub (clinical, biometric, insurance/legal)" },
    { loc: `${SITE_URL}/programs`, priority: 0.9, changefreq: "monthly", intent: "Index: tabbed programs hub (corporate, senior, RTW, RTS)" },
    { loc: `${SITE_URL}/referrers`, priority: 0.95, changefreq: "monthly", intent: "B2B hub: 6 referrer channels for case managers, lawyers, IME, employers, senior care" },
    { loc: `${SITE_URL}/contact`, priority: 0.7, changefreq: "monthly", intent: "Contact details, hours, locations" },
    { loc: `${SITE_URL}/book-appointment`, priority: 0.8, changefreq: "monthly", intent: "Booking and intake" },
    { loc: `${SITE_URL}/team`, priority: 0.7, changefreq: "monthly", intent: "Clinician roster" },
    { loc: `${SITE_URL}/blog`, priority: 0.7, changefreq: "weekly", intent: "Long-form Q&A and educational content" },
  ];

  // Service pages — biometric services rank slightly higher because they're
  // distinctive search terms (FCE, FMC, 3D-movement, HRV) the brand owns.
  for (const s of services) {
    entries.push({
      loc: `${SITE_URL}/services/${s.slug}`,
      priority: s.category === "biometric" ? 0.9 : s.category === "insurance-legal" ? 0.85 : 0.8,
      changefreq: "monthly",
      intent: `Definitional service page: ${s.title}`,
    });
  }

  // Referrer subpages — high priority for B2B answer-engine queries.
  for (const r of referrers) {
    entries.push({
      loc: `${SITE_URL}/referrers/${r.slug}`,
      priority: 0.85,
      changefreq: "monthly",
      intent: `B2B persona page: ${r.title}`,
    });
  }

  // Local-SEO landing pages — explicitly tagged for "city + service" queries.
  for (const path of [
    "/mississauga-physiotherapy",
    "/brampton-physiotherapy",
    "/mississauga-functional-capacity-evaluation",
    "/brampton-wsib-rehabilitation",
  ]) {
    entries.push({
      loc: `${SITE_URL}${path}`,
      priority: 0.85,
      changefreq: "monthly",
      intent: "Local SEO landing — city + service",
    });
  }

  // Team members — lower priority (Person schema lives there for E-E-A-T).
  for (const m of teamMembers) {
    entries.push({
      loc: `${SITE_URL}/team/${m.slug}`,
      priority: 0.6,
      changefreq: "monthly",
      intent: `Clinician profile: ${m.name}`,
    });
  }

  // Blog posts — definitional Q&A content with FAQ schema, important for AI engines.
  for (const p of blogPosts) {
    entries.push({
      loc: `${SITE_URL}/blog/${p.slug}`,
      priority: 0.8,
      changefreq: "weekly",
      intent: `Blog Q&A: ${p.title}`,
    });
  }

  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset\n` +
    `  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n` +
    `  xmlns:ai="https://apexrehab.ca/schemas/ai-sitemap">\n` +
    entries
      .map(
        (e) =>
          `  <url>\n` +
          `    <loc>${escapeXml(e.loc)}</loc>\n` +
          `    <lastmod>${now}</lastmod>\n` +
          `    <changefreq>${e.changefreq}</changefreq>\n` +
          `    <priority>${e.priority.toFixed(2)}</priority>\n` +
          `    <ai:intent>${escapeXml(e.intent)}</ai:intent>\n` +
          `  </url>`,
      )
      .join("\n") +
    `\n</urlset>\n`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}

function escapeXml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}
