import type { Metadata } from "next";
import { LocalLanding } from "@/components/local/LocalLanding";
import SchemaScript from "@/components/seo/SchemaScript";
import {
  localBusinessSchema,
  breadcrumbListSchema,
  LOCATIONS,
} from "@/lib/schema";

export const metadata: Metadata = {
  title: "Functional Capacity Evaluation (FCE) in Mississauga — Apex Rehab",
  description:
    "WSIB-, insurer-, and court-accepted Functional Capacity Evaluations in Mississauga. 5-day turnaround, 72-hour rush available, direct billing.",
  alternates: { canonical: "/mississauga-functional-capacity-evaluation" },
  openGraph: {
    type: "website",
    url: "https://apexrehab.ca/mississauga-functional-capacity-evaluation",
    title: "FCE in Mississauga — Apex Rehab",
    description:
      "Defensible Functional Capacity Evaluations in Mississauga — WSIB, insurer, and medico-legal grade. 5-day standard turnaround.",
  },
};

const mississauga = LOCATIONS.find((l) => l.id === "mississauga")!;

export default function Page() {
  return (
    <>
      <SchemaScript
        schemas={[
          localBusinessSchema(mississauga),
          breadcrumbListSchema([
            { name: "Home", url: "/" },
            { name: "FCE Mississauga", url: "/mississauga-functional-capacity-evaluation" },
          ]),
        ]}
      />
      <LocalLanding
        city="Mississauga"
        service="Functional Capacity Evaluation"
        serviceSlug="functional-capacity-evaluation"
        h1="Functional Capacity Evaluation (FCE) in Mississauga"
        intro="Apex Rehab delivers defensible Functional Capacity Evaluations in Mississauga for WSIB case managers, disability insurers, IME companies, personal injury counsel, and self-referred patients. 5-business-day turnaround standard, 72-hour rush for litigation deadlines, every result archived in the Apex Vault Passport."
        bodyParagraphs={[
          "A Functional Capacity Evaluation (FCE) is a structured, objective assessment of a person's ability to perform work-related physical tasks. It measures strength, range of motion, lifting and carrying capacity, balance, endurance, and pain response using validated protocols — and produces a written report that is accepted by WSIB, insurers, employers, and Ontario courts. Apex Rehab's Mississauga FCE service is built specifically for the medico-legal, WSIB, and disability-insurance markets that dominate Ontario referral traffic.",
          "The full FCE takes 4–6 hours, sometimes split across two days for patients with significant pain or fatigue limitations. The shorter Functional Movement Capacity (FMC) snapshot takes under 2 hours and is typically used for wellness, return-to-sport, or athletic baseline contexts rather than legal files. Both produce an Apex Vault Passport entry — meaning the same patient can be re-examined six, 12, or 36 months later with direct comparison against their original baseline.",
          "Standard turnaround from assessment to written report is 5 business days. Rush 72-hour turnaround is available for litigation deadlines at additional fee. Reports are written to the standards adjudicators expect: validity and effort measures documented, normative comparison tables, defensible expert opinion framed in the language of the relevant legal or insurance context. We handle plaintiff, defence, IME-scheduled, and treating-clinic-referred files with no conflict.",
          "Mississauga is the heart of Ontario's GTA-West medico-legal and insurance corridor — many of our referrers (case managers, IME companies, law firms) are based in Mississauga, Toronto, Brampton, Oakville, and Burlington. Direct billing is available for WSIB, MVA insurers, LTD carriers, and IME scheduling companies. Self-pay patients are also accepted; full FCE pricing starts at $895 (FMC snapshot from $295). The clinic is a 10-minute drive from Hwy 401 and Hwy 403 with free on-site parking.",
        ]}
        whyApex={[
          {
            title: "Defensible reporting",
            body: "Validity, effort, and consistency measures documented in every report. Defensible under cross-examination in Ontario courts.",
          },
          {
            title: "Vault-archived for re-examination",
            body: "Every dataset is stored. If the file returns 12 or 24 months later, we re-examine against your documented baseline — not from zero.",
          },
          {
            title: "5-day turnaround · 72-hr rush",
            body: "Standard 5 business days from assessment to written report. Rush 72-hour turnaround available for litigation deadlines.",
          },
        ]}
        conditions={[
          "WSIB workplace injury claims",
          "Long-term disability claim adjudication",
          "Motor vehicle accident catastrophic determinations",
          "IME scheduling company files (plaintiff or defence)",
          "Personal injury litigation",
          "Return-to-work capacity assessments",
          "Pre-employment fitness-for-duty (safety-sensitive roles)",
          "Chronic pain and functional overlay",
          "Catastrophic impairment (CAT) determinations",
          "Annual functional re-assessment for active LTD files",
          "Self-pay athletic / corporate baseline (FMC snapshot)",
          "Disability tax credit supporting documentation",
        ]}
        nearbyLandmarks={[
          "Heartland Town Centre",
          "Mississauga GO Station",
          "Square One Shopping Centre",
          "Trillium Health Centre",
        ]}
        parkingNotes="Free on-site patient parking — full FCE patients have a guaranteed reserved spot. Accessible parking spaces directly at the entrance."
        directions="Located at Unit 3A, 1200 Derry Road East — central Mississauga, 10 minutes from Hwy 401 (exit 342 / Dixie Rd) and 7 minutes from Hwy 403. Patients travel from Toronto, Brampton, Oakville, Burlington, and Etobicoke regularly. Hotel partners available for out-of-town referrers' clients."
        mapEmbedQuery="Apex Rehab, 1200 Derry Rd East, Mississauga, ON"
        related={[
          { title: "FCE service overview", href: "/services/functional-capacity-evaluation" },
          { title: "Apex Vault Passport", href: "/apex-vault" },
          { title: "WSIB Rehab in Brampton", href: "/brampton-wsib-rehabilitation" },
          { title: "Personal Injury Lawyers", href: "/referrers/personal-injury-lawyers" },
          { title: "Disability Case Managers", href: "/referrers/disability-case-managers" },
          { title: "IME Scheduling Companies", href: "/referrers/ime-companies" },
        ]}
      />
    </>
  );
}
