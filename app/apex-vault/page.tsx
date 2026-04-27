import type { Metadata } from "next";
import ApexVaultContent from "./apex-vault-content";
import SchemaScript from "@/components/seo/SchemaScript";
import {
  productSchema,
  faqPageSchema,
  breadcrumbListSchema,
  howToSchema,
  SITE_URL,
} from "@/lib/schema";

export const metadata: Metadata = {
  title: "Apex Vault Biometric Passport",
  description:
    "Track your strength, movement, and function over time with the Apex Vault Passport — Ontario's first longitudinal biometric rehabilitation record.",
  alternates: { canonical: "/apex-vault" },
  openGraph: {
    type: "website",
    url: "https://apexrehab.ca/apex-vault",
    title: "Apex Vault — Ontario's Biometric Rehabilitation Passport",
    description:
      "A lifelong, objective record of your strength, movement, autonomic balance, and functional capacity — assessed, archived, and tracked at Apex Rehab.",
    images: [{ url: "/apex-logo.png", width: 512, height: 512, alt: "Apex Vault" }],
  },
};

const VAULT_FAQS = [
  {
    q: "What is the Apex Vault Passport?",
    a: "The Apex Vault Passport is Ontario's first longitudinal biometric rehabilitation record. Every assessment we perform — strength, movement, autonomic balance, gait, functional capacity — is archived under your patient record so every future test compares directly against your history.",
  },
  {
    q: "Who is the Vault designed for?",
    a: "Patients tracking recovery across multiple episodes of care; employers benchmarking workforce capacity; case managers and lawyers building defensible medico-legal files; athletes managing return-to-sport; and seniors monitoring fall risk and functional decline.",
  },
  {
    q: "How long does an Apex Vault assessment take?",
    a: "It depends on the product. An FMC snapshot is under 2 hours. A full FCE is 4–6 hours, sometimes split across two days. Individual biometric tests (grip, HRV, 3D movement) run 20–60 minutes each.",
  },
  {
    q: "Is the Apex Vault covered by insurance?",
    a: "Individual biometric tests delivered inside a physiotherapy visit are typically covered under extended health plans. WSIB, MVA insurers, disability insurers, and IME companies fund full FCEs directly — we invoice them for you. Annual Vault subscriptions are self-pay or employer-funded.",
  },
  {
    q: "How is my Vault data protected?",
    a: "Apex Rehab is PIPEDA and Ontario PHIPA compliant. All Vault records are stored encrypted at rest, access is role-restricted, and you own your data — you can request a full export or deletion at any time.",
  },
  {
    q: "What's the difference between FCE and FMC?",
    a: "An FCE (Functional Capacity Evaluation) is the full medico-legal-grade report (4–6 hours, defensible in WSIB and court settings). An FMC (Functional Movement Capacity) is a faster baseline snapshot (under 2 hours) for wellness, athletic, and corporate contexts.",
  },
];

const VAULT_JOURNEY = [
  { name: "Referral", text: "Self-referral, WSIB, insurer, employer, or clinician initiates the file." },
  { name: "Intake", text: "Goals, history, and file-specific requirements captured." },
  { name: "Biometric Assessment", text: "Validated battery — strength, movement, autonomic, gait." },
  { name: "Report Generation", text: "Written, defensible report delivered in 5 business days." },
  { name: "Vault Record", text: "Every result archived in your longitudinal Apex Vault Passport." },
  { name: "Follow-Up Tracking", text: "Repeat tests compare directly against your history — progress made visible." },
];

export default function ApexVaultPage() {
  return (
    <>
      <SchemaScript
        schemas={[
          productSchema({
            name: "Apex Vault Biometric Passport",
            description:
              "Ontario's first longitudinal biometric rehabilitation record — strength, movement, autonomic, gait, and functional capacity assessments archived across a patient's lifetime.",
            url: `${SITE_URL}/apex-vault`,
            offers: [
              {
                name: "FMC Snapshot",
                price: "295",
                priceCurrency: "CAD",
                description: "Functional Movement Capacity baseline assessment, under 2 hours.",
              },
              {
                name: "Full FCE",
                price: "895",
                priceCurrency: "CAD",
                description: "Comprehensive Functional Capacity Evaluation, defensible for WSIB and medico-legal files.",
              },
              {
                name: "Annual Vault Subscription",
                price: "1450",
                priceCurrency: "CAD",
                description: "Quarterly FMC, annual HRV and 3D movement profile, year-over-year comparison.",
              },
            ],
          }),
          faqPageSchema(VAULT_FAQS),
          howToSchema({
            name: "The Apex Vault Assessment Journey",
            description:
              "Six-step path from referral to longitudinal tracking that every Apex Vault assessment follows.",
            steps: VAULT_JOURNEY,
            totalTime: "PT5H",
          }),
          breadcrumbListSchema([
            { name: "Home", url: "/" },
            { name: "Apex Vault", url: "/apex-vault" },
          ]),
        ]}
      />
      <ApexVaultContent />
    </>
  );
}
