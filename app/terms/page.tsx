import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import SchemaScript from "@/components/seo/SchemaScript";
import { breadcrumbListSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms governing your use of apexrehab.ca, our online services, and the Apex Vault Passport platform.",
  alternates: { canonical: "/terms" },
};

const LAST_UPDATED = "2026-04-27";

export default function TermsPage() {
  return (
    <>
      <SchemaScript
        schemas={[
          breadcrumbListSchema([
            { name: "Home", url: "/" },
            { name: "Terms of Service", url: "/terms" },
          ]),
        ]}
      />
      <PageHeader
        title="Terms of Service"
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "Terms of Service" }]}
      />

      <article className="py-16">
        <div className="container max-w-3xl">
          <p className="text-sm text-muted-foreground mb-8">
            <strong className="text-foreground">Last updated:</strong> {LAST_UPDATED}
          </p>

          <Section title="1. Agreement to terms">
            <p>
              By accessing apexrehab.ca, booking services, or submitting any form, you agree to these Terms of Service and to our <Link href="/privacy" className="text-primary hover:underline">Privacy Policy</Link>. If you do not agree, please do not use the site or our services.
            </p>
          </Section>

          <Section title="2. Use of the website">
            <p>The website is provided for informational and booking purposes. You agree not to:</p>
            <ul className="list-disc list-outside ml-6 space-y-1 mt-3">
              <li>Use the site to violate any law, regulation, or third-party right</li>
              <li>Attempt to gain unauthorized access to systems, accounts, or data</li>
              <li>Interfere with the operation of the site, including by automated scraping at scale</li>
              <li>Submit false or misleading information through forms or intake</li>
              <li>Reproduce, distribute, or commercially exploit site content without written permission</li>
            </ul>
          </Section>

          <Section title="3. No medical advice on the website">
            <p>
              Information published on apexrehab.ca, including blog articles, service descriptions, and quick-answer summaries, is for general educational purposes only. It is not medical advice and does not replace consultation with a registered healthcare professional. Always consult a clinician about your specific health concerns.
            </p>
          </Section>

          <Section title="4. Booking, cancellation, and no-shows">
            <ul className="list-disc list-outside ml-6 space-y-1">
              <li>Appointments must be cancelled at least 24 hours in advance to avoid a cancellation fee</li>
              <li>Functional Capacity Evaluations (FCE) and other long-form assessments require at least 48 hours' notice</li>
              <li>Repeat no-shows may result in pre-payment requirements for future bookings</li>
              <li>Specific cancellation terms for WSIB, MVA, and medico-legal files are governed by the referral contract</li>
            </ul>
          </Section>

          <Section title="5. Fees and billing">
            <p>
              Fees are quoted at the time of booking and may be updated periodically. Direct billing is offered for many extended health plans, WSIB, and MVA insurers — coverage is your responsibility to confirm. Self-pay invoices are due on the day of service unless otherwise agreed.
            </p>
          </Section>

          <Section title="6. Apex Vault Passport">
            <p>
              The Apex Vault Passport is a biometric record archived under your patient file. You retain ownership of your data. You may request a full export or deletion at any time, subject to the regulatory record-retention obligations described in our Privacy Policy. The Vault is provided "as is" — while we use clinical-grade instruments and validated protocols, no biometric measurement is perfectly precise, and Vault records do not constitute medical advice.
            </p>
          </Section>

          <Section title="7. Third-party services">
            <p>
              The website integrates third-party services (booking, payment, analytics, social embeds, chat). Your use of those services is governed by their respective terms. We choose providers carefully but are not responsible for their content or conduct.
            </p>
          </Section>

          <Section title="8. Intellectual property">
            <p>
              All site content — text, graphics, logos, photographs, and the Apex Rehab and Apex Vault names — is the property of Apex Rehab or its licensors and is protected by Canadian and international copyright and trademark law. Limited personal, non-commercial use is permitted.
            </p>
          </Section>

          <Section title="9. Limitation of liability">
            <p>
              To the maximum extent permitted by law, Apex Rehab is not liable for any indirect, incidental, consequential, or punitive damages arising out of your use of the website. Our total liability for any claim arising out of website use is limited to the fees you paid us in the 12 months prior to the claim.
            </p>
          </Section>

          <Section title="10. Governing law">
            <p>
              These Terms are governed by the laws of the Province of Ontario and the federal laws of Canada applicable in Ontario. Disputes will be resolved in the courts of Ontario.
            </p>
          </Section>

          <Section title="11. Changes">
            <p>
              We may update these Terms periodically. The "last updated" date at the top of this page reflects the most recent change. Continued use of the site after a change constitutes acceptance of the revised Terms.
            </p>
          </Section>

          <Section title="12. Contact">
            <p>
              Questions about these Terms can be sent to <a href="mailto:info@apexrehab.ca" className="text-primary hover:underline">info@apexrehab.ca</a> or by mail to Apex Rehab, Unit 3A, 1200 Derry Road East, Mississauga, ON L5T 0B3.
            </p>
          </Section>

          <p className="mt-12 text-sm text-muted-foreground">
            See also: <Link href="/privacy" className="text-primary hover:underline">Privacy Policy</Link> · <Link href="/accessibility" className="text-primary hover:underline">Accessibility Statement</Link>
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
