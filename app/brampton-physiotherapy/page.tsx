import type { Metadata } from "next";
import { LocalLanding } from "@/components/local/LocalLanding";
import SchemaScript from "@/components/seo/SchemaScript";
import {
  localBusinessSchema,
  breadcrumbListSchema,
  LOCATIONS,
} from "@/lib/schema";

export const metadata: Metadata = {
  title: "Physiotherapy in Brampton — Apex Rehab",
  description:
    "Apex Rehab serves Brampton with biometric-grade physiotherapy, WSIB and MVA rehabilitation, and Tele-Rehab from home. Direct billing, evening hours.",
  alternates: { canonical: "/brampton-physiotherapy" },
  openGraph: {
    type: "website",
    url: "https://apexrehab.ca/brampton-physiotherapy",
    title: "Physiotherapy in Brampton — Apex Rehab",
    description:
      "Biometric-grade physiotherapy and WSIB rehab serving Brampton. Direct billing, Tele-Rehab available, evening and Saturday hours.",
  },
};

const brampton = LOCATIONS.find((l) => l.id === "brampton")!;

export default function Page() {
  return (
    <>
      <SchemaScript
        schemas={[
          localBusinessSchema(brampton, { includeRating: false }),
          breadcrumbListSchema([
            { name: "Home", url: "/" },
            { name: "Physiotherapy Brampton", url: "/brampton-physiotherapy" },
          ]),
        ]}
      />
      <LocalLanding
        city="Brampton"
        service="Physiotherapy"
        serviceSlug="physiotherapy"
        h1="Physiotherapy in Brampton"
        intro="Apex Rehab serves Brampton residents with evidence-based physiotherapy, WSIB and MVA rehabilitation, and the Apex Vault Biometric Passport. In-clinic and Tele-Rehab visits are both available, with direct insurance billing and a 7-minute drive from most central Brampton neighborhoods."
        bodyParagraphs={[
          "Brampton patients access Apex Rehab two ways: at our Mississauga flagship clinic at 1200 Derry Rd East — a 12–15 minute drive from most of Brampton via Hwy 410 — or virtually through our Tele-Rehab program for patients who can't easily travel. Whichever route you pick, the same biometric-grade assessment and Apex Vault archival applies.",
          "We're particularly active in Brampton with WSIB return-to-work programs and motor-vehicle-accident rehabilitation. Brampton's industrial corridor along Steeles, Queen, and Bovaird produces a steady stream of workplace injury claims, and our clinic is built for that workflow — direct WSIB billing, FCE-anchored RTW programs, and reports written in WSIB case management language. Our Brampton patients also include drivers and warehouse workers from the Pearson airport employment cluster.",
          "Tele-Rehab is fully covered under most extended health plans. After an initial assessment (in-clinic or virtual), follow-up sessions can run over secure video — particularly useful for patients in Heart Lake, Springdale, Mount Pleasant, Castlemore, and other neighborhoods where a same-day in-clinic visit isn't practical. Programs are guided by your physiotherapist with prescribed exercises, video form-checks, and live progression.",
          "A dedicated Brampton clinic is in development. Until it opens, every Brampton patient is welcomed at the Mississauga location with priority booking, and Tele-Rehab is available for follow-up visits. Direct billing accepted: Sun Life, Manulife, Canada Life, GreenShield, Blue Cross, Desjardins, and most other Canadian carriers. WSIB and MVA invoiced directly.",
        ]}
        whyApex={[
          {
            title: "Brampton-friendly access",
            body: "12–15 minutes from central Brampton via Hwy 410. Tele-Rehab available for follow-up visits if you can't travel.",
          },
          {
            title: "WSIB & MVA expertise",
            body: "Built for Brampton's industrial-injury workflow. Direct billing, FCE-anchored RTW programs, defensible reporting.",
          },
          {
            title: "Biometric assessment built in",
            body: "Apex Vault Passport archives every visit's strength, movement, and functional data — so progress is measurable, not just felt.",
          },
        ]}
        conditions={[
          "Workplace injuries (WSIB) — manufacturing, warehousing, transport",
          "Motor vehicle accident recovery (MVA)",
          "Lower back, neck, and shoulder pain",
          "Repetitive strain from industrial and desk work",
          "Post-surgical rehabilitation",
          "Sports and recreational injuries",
          "Sciatica and chronic pain syndromes",
          "Pre- and post-natal physiotherapy",
          "Senior fall prevention and balance training",
          "TMJ and jaw dysfunction",
          "Tele-Rehab for mobility-limited patients",
          "Return-to-work and return-to-sport programs",
        ]}
        nearbyLandmarks={[
          "Bramalea City Centre",
          "Trinity Common Mall",
          "Brampton Civic Hospital area",
          "Heart Lake Conservation Area",
        ]}
        parkingNotes="Patients access via the Mississauga clinic with free on-site parking, or Tele-Rehab from home — no commute, no parking, secure video session."
        directions="Patients drive from Brampton via Hwy 410 to Hwy 401 (12–15 minutes) or Hurontario Street to Derry Road East. The Mississauga clinic is at Unit 3A, 1200 Derry Rd East. Brampton Transit and ZUM bus routes connect to MiWay routes 39 and 56 within a 30-minute transit window."
        mapEmbedQuery="Brampton, ON"
        related={[
          { title: "WSIB Rehab in Brampton", href: "/brampton-wsib-rehabilitation" },
          { title: "Physiotherapy in Mississauga", href: "/mississauga-physiotherapy" },
          { title: "FCE in Mississauga", href: "/mississauga-functional-capacity-evaluation" },
          { title: "Tele-Rehab Services", href: "/services/tele-rehab-services" },
          { title: "Apex Vault Passport", href: "/apex-vault" },
          { title: "For Referrers", href: "/referrers" },
        ]}
      />
    </>
  );
}
