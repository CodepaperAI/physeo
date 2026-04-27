import type { Metadata } from "next";
import { LocalLanding } from "@/components/local/LocalLanding";
import SchemaScript from "@/components/seo/SchemaScript";
import {
  localBusinessSchema,
  breadcrumbListSchema,
  LOCATIONS,
} from "@/lib/schema";

export const metadata: Metadata = {
  title: "WSIB Rehabilitation in Brampton — Apex Rehab",
  description:
    "WSIB return-to-work programs and FCE assessments serving Brampton workers. FCE-anchored 6–12 week programs, direct WSIB billing, defensible reporting.",
  alternates: { canonical: "/brampton-wsib-rehabilitation" },
  openGraph: {
    type: "website",
    url: "https://apexrehab.ca/brampton-wsib-rehabilitation",
    title: "WSIB Rehab in Brampton — Apex Rehab",
    description:
      "FCE-anchored return-to-work programs and WSIB rehabilitation for Brampton workers. Direct WSIB billing.",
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
            { name: "WSIB Rehab Brampton", url: "/brampton-wsib-rehabilitation" },
          ]),
        ]}
      />
      <LocalLanding
        city="Brampton"
        service="WSIB Rehabilitation"
        serviceSlug="wsib-rehabilitation"
        h1="WSIB Rehabilitation in Brampton"
        intro="Apex Rehab provides Brampton workers with FCE-anchored Return to Work programs, ergonomic assessments, and biometric-grade WSIB rehabilitation. We bill WSIB directly with your claim number, write reports in the language case managers expect, and archive every file in the Apex Vault for re-examination."
        bodyParagraphs={[
          "Brampton's industrial corridor — manufacturing, warehousing, transport, and the Pearson airport employment cluster — produces a steady volume of WSIB claims. Apex Rehab is built for that workflow. Every WSIB file we receive starts with a Functional Capacity Evaluation (FCE) baseline, runs through a structured 6–12 week graded rehabilitation and work-hardening program, and ends with a final FCE comparing start and end capacity. WSIB case managers get clear, structured progress reports throughout — and the worker gets a defensible record of their recovery.",
          "We accept WSIB referrals directly from case managers, family physicians, and treating clinicians — and self-referrals are welcome too. Once a claim number and case manager contact are provided, we invoice WSIB directly. Reports are written in WSIB case management language and file structure: capacity, restrictions, modified-duty recommendations, and a clear return schedule. For workers who can't easily travel, the initial assessment can happen in our Mississauga clinic (12–15 minutes via Hwy 410) and follow-up rehabilitation visits can run via Tele-Rehab from home.",
          "The Apex Vault Passport is what differentiates us from a typical WSIB physiotherapy clinic. Every assessment is archived — strength, range of motion, balance, gait, functional capacity. If the same worker has a recurrence in two years, we don't start from a fresh subjective interview; we start from documented objective baseline data. That same data becomes a defensible audit trail for WSIB adjudicators reviewing the file.",
          "A dedicated Brampton clinic is in development. Until it opens, every Brampton WSIB patient is welcomed at the Mississauga location with priority booking, and Tele-Rehab is available for follow-up visits where appropriate. WSIB case managers, family physicians, and Brampton employers can refer files directly through the For Referrers portal — our B2B team responds within one business day with intake details and scheduling.",
        ]}
        whyApex={[
          {
            title: "WSIB-format reporting",
            body: "Reports written in case-management language and structure WSIB adjudicators expect. RTW, FCE, and interim progress all aligned to WSIB workflow.",
          },
          {
            title: "FCE-anchored RTW programs",
            body: "Every file starts and ends with an objective FCE. Progress is measured against documented capacity, not patient-reported feelings.",
          },
          {
            title: "Tele-Rehab for follow-up",
            body: "Initial assessment in clinic; follow-up rehab over secure video. Brampton workers don't have to lose half a day for every visit.",
          },
        ]}
        conditions={[
          "Soft-tissue back, shoulder, and neck injuries (manufacturing, warehousing)",
          "Repetitive strain injuries (industrial and desk-based roles)",
          "Lifting and carrying injuries — Pearson airport, distribution centres",
          "Slip and fall injuries on workplace property",
          "Concussion / head injury return-to-work programs",
          "Knee and ankle injuries (warehousing, transport, construction)",
          "Chronic pain syndromes from accepted WSIB claims",
          "Carpal tunnel and other upper-extremity overuse",
          "Modified-duty planning and ergonomic assessment",
          "Catastrophic injury rehabilitation (in coordination with WSIB)",
          "Long-term claim re-assessment and FCE updates",
          "Return-to-work after surgery (knee, shoulder, hip)",
        ]}
        nearbyLandmarks={[
          "Bramalea City Centre",
          "Brampton Civic Hospital",
          "Pearson Airport employment cluster",
          "Heart Lake Conservation Area",
        ]}
        parkingNotes="Free on-site patient parking at the Mississauga clinic. Or skip the commute entirely with Tele-Rehab follow-up sessions."
        directions="Brampton patients travel via Hwy 410 to Hwy 401 (12–15 minutes) or Hurontario Street to Derry Road East. The Mississauga clinic is at Unit 3A, 1200 Derry Rd East — 10 minutes from Hwy 401, 7 minutes from Hwy 403. Brampton Transit ZUM connects to MiWay routes 39 and 56 within 30 minutes of central Brampton."
        mapEmbedQuery="Brampton, ON"
        related={[
          { title: "WSIB Service Overview", href: "/services/wsib-rehabilitation" },
          { title: "Return to Work (RTW)", href: "/services/return-to-work" },
          { title: "WSIB Case Managers", href: "/referrers/wsib-case-managers" },
          { title: "Physiotherapy in Brampton", href: "/brampton-physiotherapy" },
          { title: "FCE in Mississauga", href: "/mississauga-functional-capacity-evaluation" },
          { title: "Tele-Rehab Services", href: "/services/tele-rehab-services" },
        ]}
      />
    </>
  );
}
