import type { Metadata } from "next";
import { LocalLanding } from "@/components/local/LocalLanding";
import SchemaScript from "@/components/seo/SchemaScript";
import {
  localBusinessSchema,
  breadcrumbListSchema,
  LOCATIONS,
} from "@/lib/schema";

export const metadata: Metadata = {
  title: "Physiotherapy in Mississauga — Apex Rehab",
  description:
    "Evidence-based physiotherapy in Mississauga. Direct insurance billing, WSIB and MVA accepted, biometric assessment built into every plan. Book at our Derry Rd East clinic.",
  alternates: { canonical: "/mississauga-physiotherapy" },
  openGraph: {
    type: "website",
    url: "https://apexrehab.ca/mississauga-physiotherapy",
    title: "Physiotherapy in Mississauga — Apex Rehab",
    description:
      "Evidence-based physiotherapy at Apex Rehab Mississauga. Direct billing, WSIB & MVA accepted, biometric assessment built in.",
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
            { name: "Physiotherapy Mississauga", url: "/mississauga-physiotherapy" },
          ]),
        ]}
      />
      <LocalLanding
        city="Mississauga"
        service="Physiotherapy"
        serviceSlug="physiotherapy"
        h1="Physiotherapy in Mississauga"
        intro="Apex Rehab is a Mississauga physiotherapy clinic delivering evidence-based treatment for injury recovery, chronic pain, and post-surgical rehabilitation — with biometric assessment built into every plan and direct billing for most major insurers, WSIB, and MVA claims."
        bodyParagraphs={[
          "Our Mississauga clinic — Unit 3A, 1200 Derry Road East — serves residents and workers across Meadowvale, Streetsville, Erin Mills, Heartland, Malton, and central Mississauga. Whether you're recovering from a sports injury, navigating a WSIB claim, healing after surgery, or managing chronic neck and back pain, our registered physiotherapists combine manual therapy, therapeutic exercise, electrotherapy, and structured progress tracking to get you back to full function.",
          "What sets Apex Rehab apart in Mississauga is the Apex Vault Passport — every assessment we perform (strength, range of motion, balance, gait, functional capacity) is archived under your record. If you return six months or three years from now, your physiotherapist starts from documented, objective baseline data, not from a fresh subjective interview. That same record becomes a defensible audit trail for WSIB case managers, MVA insurers, and disability adjudicators.",
          "We accept direct billing from most major Canadian extended health plans — Sun Life, Manulife, Canada Life, GreenShield, Blue Cross, Desjardins, and others — and invoice WSIB and MVA carriers directly with your claim number. No referral is required for physiotherapy in Ontario, but if your insurer asks for one, our team can help you get it.",
          "Same-day and next-day appointments are usually available, including evening slots until 7 PM Monday through Friday and Saturday morning hours. Booking online or by phone takes under two minutes. Our Mississauga location has free on-site parking and is reachable from the QEW, Hwy 401, and Hwy 403 within 10 minutes.",
        ]}
        whyApex={[
          {
            title: "Biometric assessment built in",
            body: "Every patient gets baseline strength, mobility, and functional measurements — archived in the Apex Vault Passport so progress (or decline) is visible across years.",
          },
          {
            title: "Direct billing, WSIB & MVA expertise",
            body: "We invoice insurers and WSIB directly. Our reports are written in the language adjudicators expect — defensible for any file review.",
          },
          {
            title: "Evening & Saturday hours",
            body: "11 AM–7 PM Mon–Fri and 10 AM–2 PM Saturday. Same-day and next-day bookings are usually available.",
          },
        ]}
        conditions={[
          "Lower back and neck pain",
          "Sports and overuse injuries",
          "Post-surgical rehabilitation (knee, shoulder, hip)",
          "Sciatica and disc-related pain",
          "Frozen shoulder and rotator cuff issues",
          "Workplace injuries (WSIB)",
          "Motor vehicle accident recovery (MVA)",
          "Chronic pain and fibromyalgia management",
          "Arthritis and joint mobility",
          "TMJ disorders",
          "Postural correction and ergonomics",
          "Pre- and post-natal physiotherapy",
        ]}
        nearbyLandmarks={[
          "Heartland Town Centre",
          "Square One Shopping Centre",
          "Meadowvale Town Centre",
          "Mississauga Civic Centre",
        ]}
        parkingNotes="Free on-site parking for patients in front of and behind the clinic. Accessible parking spaces available."
        directions="Located at Unit 3A, 1200 Derry Road East — at the intersection of Derry and Hurontario. Approximately 10 minutes from Hwy 401, 7 minutes from Hwy 403, and 12 minutes from the QEW. Mi-Way bus routes 39 and 56 stop within a 5-minute walk."
        mapEmbedQuery="Apex Rehab, 1200 Derry Rd East, Mississauga, ON"
        related={[
          { title: "FCE in Mississauga", href: "/mississauga-functional-capacity-evaluation" },
          { title: "Physiotherapy in Brampton", href: "/brampton-physiotherapy" },
          { title: "WSIB Rehabilitation in Brampton", href: "/brampton-wsib-rehabilitation" },
          { title: "Apex Vault Passport", href: "/apex-vault" },
          { title: "All Services", href: "/services" },
          { title: "For Referrers", href: "/referrers" },
        ]}
      />
    </>
  );
}
