import type { Metadata } from "next";
import Link from "next/link";
import { Shield, Lock, FileText, MailOpen } from "lucide-react";
import PageHeader from "@/components/layout/PageHeader";
import SchemaScript from "@/components/seo/SchemaScript";
import { breadcrumbListSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Apex Rehab collects, uses, stores, and protects your personal and personal-health information under PIPEDA and Ontario PHIPA.",
  alternates: { canonical: "/privacy" },
};

const LAST_UPDATED = "2026-04-27";

export default function PrivacyPolicyPage() {
  return (
    <>
      <SchemaScript
        schemas={[
          breadcrumbListSchema([
            { name: "Home", url: "/" },
            { name: "Privacy Policy", url: "/privacy" },
          ]),
        ]}
      />
      <PageHeader
        title="Privacy Policy"
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "Privacy Policy" }]}
      />

      <article className="py-16">
        <div className="container max-w-3xl">
          <p className="text-sm text-muted-foreground mb-8">
            <strong className="text-foreground">Last updated:</strong> {LAST_UPDATED}
          </p>

          <div className="grid sm:grid-cols-2 gap-4 mb-10">
            {[
              { icon: Shield, label: "PIPEDA", body: "Personal Information Protection and Electronic Documents Act" },
              { icon: Lock, label: "PHIPA", body: "Ontario Personal Health Information Protection Act" },
              { icon: FileText, label: "CASL", body: "Canadian Anti-Spam Legislation — explicit opt-in for email" },
              { icon: MailOpen, label: "Right to access", body: "You can request, correct, or delete your data at any time" },
            ].map((p) => (
              <div key={p.label} className="bg-card border border-border rounded-2xl p-5 flex items-start gap-3">
                <p.icon className="w-5 h-5 text-primary mt-1 shrink-0" />
                <div>
                  <h3 className="font-heading font-semibold text-foreground">{p.label}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{p.body}</p>
                </div>
              </div>
            ))}
          </div>

          <Section title="1. Who we are">
            <p>
              Apex Rehab is a multi-disciplinary rehabilitation clinic operating in Mississauga, Ontario, with a secondary location in Brampton. We are subject to Canadian federal privacy law (PIPEDA) and Ontario's Personal Health Information Protection Act (PHIPA). Our Privacy Officer can be reached at <a href="mailto:info@apexrehab.ca" className="text-primary hover:underline">info@apexrehab.ca</a> or 647-259-7137.
            </p>
          </Section>

          <Section title="2. What information we collect">
            <p>We collect two distinct categories of information.</p>
            <h4 className="font-heading font-semibold text-foreground mt-4 mb-2">2.1 Personal information</h4>
            <ul className="list-disc list-outside ml-6 space-y-1 mb-4">
              <li>Name, email, phone number, and address provided through our forms</li>
              <li>Information you submit when you book an appointment, ask a question, or sign up for our newsletter</li>
              <li>Technical information collected automatically — IP address, browser type, pages visited, time on site</li>
            </ul>
            <h4 className="font-heading font-semibold text-foreground mt-4 mb-2">2.2 Personal health information (PHI)</h4>
            <p>
              We collect personal health information only after you become a patient and only with your explicit, informed consent. This includes assessment data, treatment notes, biometric measurements stored in the Apex Vault Passport, and reports prepared for insurers, employers, or legal proceedings.
            </p>
            <p className="mt-3 bg-yellow-50 dark:bg-yellow-950/20 border border-yellow-300/50 dark:border-yellow-700/30 rounded-lg p-4 text-foreground">
              <strong>Public forms PHIPA notice:</strong> Do not submit personal health information through our website forms. Public forms are for general enquiries and intake scheduling only. Health information is collected in the clinic, by phone, or via secure portal once consent is in place.
            </p>
          </Section>

          <Section title="3. How we use your information">
            <ul className="list-disc list-outside ml-6 space-y-1">
              <li>Providing and improving rehabilitation services</li>
              <li>Scheduling, intake, and clinical communication</li>
              <li>Producing functional, biometric, and medico-legal reports requested by you or by an authorized referrer</li>
              <li>Direct billing to extended health plans, WSIB, and motor-vehicle insurers</li>
              <li>Sending appointment reminders (with your consent) and newsletter content (with explicit CASL opt-in)</li>
              <li>Site analytics, performance optimization, and security monitoring</li>
            </ul>
          </Section>

          <Section title="4. Who we share your information with">
            <p>
              We do not sell your information. We share information only as required to provide care or as permitted by law.
            </p>
            <ul className="list-disc list-outside ml-6 space-y-1 mt-3">
              <li>Treating clinicians inside Apex Rehab on a need-to-know basis</li>
              <li>Insurers, WSIB, employers, lawyers, and other referrers — only with your explicit consent and only the data they are entitled to</li>
              <li>Our service providers (booking, payment, CRM, analytics, hosting) under written privacy agreements</li>
              <li>Regulators and law enforcement when legally compelled</li>
            </ul>
          </Section>

          <Section title="5. Cookies and tracking">
            <p>
              We use cookies and similar technologies to make the website work, remember your preferences, and understand how visitors use the site. We use Google Analytics 4, Microsoft Clarity, and similar privacy-respecting tools where they have a purpose. You can decline non-essential cookies through the cookie banner — essential cookies (security, session) cannot be turned off because the site will not work without them.
            </p>
          </Section>

          <Section title="6. How long we keep your data">
            <ul className="list-disc list-outside ml-6 space-y-1">
              <li>Personal health records: 10 years from the date of the last visit, or 10 years past the age of majority for minors, per Ontario record-keeping regulation</li>
              <li>Apex Vault Passport biometric records: retained for the lifetime of the patient relationship; deletable on written request</li>
              <li>Marketing and newsletter contacts: until you unsubscribe, then deleted within 30 days</li>
              <li>Server logs and analytics: 24 months</li>
            </ul>
          </Section>

          <Section title="7. Your rights">
            <ul className="list-disc list-outside ml-6 space-y-1">
              <li>Access — you can request a copy of your personal information and personal health information</li>
              <li>Correction — you can request that inaccurate or incomplete data be corrected</li>
              <li>Deletion — you can request deletion of marketing data and Apex Vault biometric data; clinical records are retained per Ontario regulation</li>
              <li>Withdrawal of consent — for any non-essential processing, including marketing and analytics</li>
              <li>Complaint — to our Privacy Officer or to the Office of the Privacy Commissioner of Canada / Information and Privacy Commissioner of Ontario</li>
            </ul>
          </Section>

          <Section title="8. Security">
            <p>
              We protect your information using encryption in transit (HTTPS / TLS 1.2+), encryption at rest, role-based access controls, audit logging, and routine security reviews. Apex Vault biometric data is stored in PHIPA-compliant infrastructure.
            </p>
          </Section>

          <Section title="9. Contact us">
            <p>
              Questions, requests, or complaints can be sent to our Privacy Officer:
            </p>
            <ul className="list-none mt-3 space-y-1">
              <li><strong className="text-foreground">Email:</strong> <a href="mailto:info@apexrehab.ca" className="text-primary hover:underline">info@apexrehab.ca</a></li>
              <li><strong className="text-foreground">Phone:</strong> 647-259-7137</li>
              <li><strong className="text-foreground">Mail:</strong> Apex Rehab Privacy Officer, Unit 3A, 1200 Derry Road East, Mississauga, ON L5T 0B3</li>
            </ul>
          </Section>

          <p className="mt-12 text-sm text-muted-foreground">
            See also: <Link href="/terms" className="text-primary hover:underline">Terms of Service</Link> · <Link href="/accessibility" className="text-primary hover:underline">Accessibility Statement</Link>
          </p>
        </div>
      </article>
    </>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-10">
      <h2 className="font-heading font-bold text-2xl text-foreground mb-4">{title}</h2>
      <div className="text-muted-foreground leading-relaxed space-y-3">{children}</div>
    </section>
  );
}
