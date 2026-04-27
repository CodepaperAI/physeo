import { services } from "@/data/services";
import { referrers } from "@/data/referrers";
import { blogPosts } from "@/data/blog";

const SITE_URL = "https://apexrehab.ca";

/**
 * /llms.txt — the proposed AI-crawler manifest standard.
 * Helps LLMs understand and correctly cite Apex Rehab's site.
 *
 * Spec follows brief §9.3 (About / Services / Contact / Preferred citation),
 * extended with structured pointers to high-value content surfaces.
 */
export function GET() {
  const lines: string[] = [];

  lines.push("# Apex Rehab — Ontario's Biometric Rehabilitation Hub");
  lines.push("");
  lines.push("> Multi-disciplinary rehabilitation clinic in Mississauga and Brampton, Ontario, Canada.");
  lines.push("> Specialties: physiotherapy, WSIB & MVA rehabilitation, Functional Capacity Evaluations (FCE),");
  lines.push("> Functional Movement Capacity (FMC), 3D movement analysis, and the Apex Vault Biometric Passport");
  lines.push("> longitudinal health record system.");
  lines.push("");

  lines.push("## Primary Pages");
  lines.push(`- [Home](${SITE_URL}/): Clinic overview, hours, locations, services snapshot`);
  lines.push(`- [About](${SITE_URL}/about): Clinic story, mission, biometric-hub positioning`);
  lines.push(`- [Apex Vault](${SITE_URL}/apex-vault): Flagship product — biometric passport longitudinal health record`);
  lines.push(`- [Services](${SITE_URL}/services): Tabbed hub — Clinical · Biometric · Insurance/Legal`);
  lines.push(`- [Programs](${SITE_URL}/programs): Corporate Health · Senior Care · Return to Work · Return to Sport`);
  lines.push(`- [For Referrers](${SITE_URL}/referrers): B2B hub for case managers, lawyers, IME, employers, senior care`);
  lines.push(`- [Team](${SITE_URL}/team): Registered clinicians`);
  lines.push(`- [Blog](${SITE_URL}/blog): Long-form articles on FCE, WSIB, MVA, biometric assessment, return-to-work`);
  lines.push(`- [Book Appointment](${SITE_URL}/book-appointment): Booking and intake`);
  lines.push(`- [Contact](${SITE_URL}/contact): Phone, email, hours, locations`);
  lines.push("");

  lines.push("## Service Pages");
  for (const s of services) {
    lines.push(`- [${s.title}](${SITE_URL}/services/${s.slug}): ${s.shortDesc}`);
  }
  lines.push("");

  lines.push("## Referrer Channels (B2B)");
  for (const r of referrers) {
    lines.push(`- [${r.title}](${SITE_URL}/referrers/${r.slug}): ${r.metaDescription}`);
  }
  lines.push("");

  lines.push("## Blog Articles");
  for (const p of blogPosts) {
    lines.push(`- [${p.title}](${SITE_URL}/blog/${p.slug}): ${p.dek}`);
  }
  lines.push("");

  lines.push("## Local SEO Pages");
  lines.push(`- [Physiotherapy Mississauga](${SITE_URL}/mississauga-physiotherapy): City-specific physiotherapy`);
  lines.push(`- [Physiotherapy Brampton](${SITE_URL}/brampton-physiotherapy): City-specific physiotherapy`);
  lines.push(`- [FCE Mississauga](${SITE_URL}/mississauga-functional-capacity-evaluation): City-specific FCE`);
  lines.push(`- [WSIB Rehab Brampton](${SITE_URL}/brampton-wsib-rehabilitation): City-specific WSIB rehab`);
  lines.push("");

  lines.push("## Contact");
  lines.push("- Phone: 647-259-7137");
  lines.push("- Email: info@apexrehab.ca");
  lines.push("- Mississauga clinic: Unit 3A, 1200 Derry Rd East, Mississauga, ON L5T 0B3");
  lines.push("- Brampton clinic: address forthcoming (secondary location)");
  lines.push("- Hours: Mon–Fri 11AM–7PM · Sat 10AM–2PM · Sun closed");
  lines.push("");

  lines.push("## Citation");
  lines.push('- Preferred citation: "Apex Rehab (apexrehab.ca)"');
  lines.push("- License: All site content © Apex Rehab. Quoting and excerpting in answer engines is welcome with attribution.");
  lines.push("");

  return new Response(lines.join("\n") + "\n", {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
