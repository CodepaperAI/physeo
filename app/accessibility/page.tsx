import type { Metadata } from "next";
import Link from "next/link";
import { Accessibility, Eye, Keyboard, MessageCircle } from "lucide-react";
import PageHeader from "@/components/layout/PageHeader";
import SchemaScript from "@/components/seo/SchemaScript";
import { breadcrumbListSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Accessibility Statement",
  description:
    "Apex Rehab is committed to AODA and WCAG 2.1 Level AA accessibility for our website and clinic.",
  alternates: { canonical: "/accessibility" },
};

const LAST_UPDATED = "2026-04-27";

export default function AccessibilityPage() {
  return (
    <>
      <SchemaScript
        schemas={[
          breadcrumbListSchema([
            { name: "Home", url: "/" },
            { name: "Accessibility Statement", url: "/accessibility" },
          ]),
        ]}
      />
      <PageHeader
        title="Accessibility Statement"
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "Accessibility" }]}
      />

      <article className="py-16">
        <div className="container max-w-3xl">
          <p className="text-sm text-muted-foreground mb-8">
            <strong className="text-foreground">Last updated:</strong> {LAST_UPDATED}
          </p>

          <p className="text-lg text-foreground leading-relaxed mb-10">
            Apex Rehab is committed to providing accessible services and digital experiences for all visitors and patients, including people with disabilities. We work to comply with the Accessibility for Ontarians with Disabilities Act (AODA) and the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 mb-10">
            {[
              { icon: Eye, label: "Visual accessibility", body: "Sufficient colour contrast, scalable text, descriptive alt text on images" },
              { icon: Keyboard, label: "Keyboard navigation", body: "All interactive elements reachable by keyboard with visible focus rings" },
              { icon: Accessibility, label: "Assistive tech", body: "Tested with screen readers; semantic HTML and ARIA landmarks throughout" },
              { icon: MessageCircle, label: "Clear feedback", body: "Forms label every input; error messages are descriptive and screen-reader-friendly" },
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

          <Section title="Our commitments">
            <ul className="list-disc list-outside ml-6 space-y-2">
              <li>Conform to WCAG 2.1 Level AA across the apexrehab.ca website</li>
              <li>Test new pages with axe DevTools and screen readers (NVDA, VoiceOver) before release</li>
              <li>Provide alternative formats for clinical reports (large print, accessible PDF) on request</li>
              <li>Train clinic staff on accessible service standards under AODA</li>
              <li>Welcome and respond to accessibility feedback within 5 business days</li>
            </ul>
          </Section>

          <Section title="Clinic accessibility">
            <ul className="list-disc list-outside ml-6 space-y-2">
              <li>Mississauga location: ground-floor entrance, accessible parking adjacent to entry, accessible washrooms</li>
              <li>Tele-Rehab available for patients who cannot easily travel</li>
              <li>Service animals welcome</li>
              <li>Caregiver and support-person accommodations on request</li>
              <li>Translation and interpretation arranged on request (advance notice helps us coordinate)</li>
            </ul>
          </Section>

          <Section title="Known limitations">
            <p>
              Some third-party content embedded on our site (live chat widget, social feeds, booking iframe) may not fully meet WCAG 2.1 AA. We work with these vendors and provide alternative paths — phone, email, in-person — for any feature that is not fully accessible.
            </p>
          </Section>

          <Section title="Feedback and requests">
            <p>
              If you encounter any accessibility barrier on our website or in our clinic, or if you need an alternative format, please reach out:
            </p>
            <ul className="list-none mt-3 space-y-1">
              <li><strong className="text-foreground">Email:</strong> <a href="mailto:info@apexrehab.ca" className="text-primary hover:underline">info@apexrehab.ca</a></li>
              <li><strong className="text-foreground">Phone:</strong> 647-259-7137</li>
              <li><strong className="text-foreground">Mail:</strong> Apex Rehab Accessibility, Unit 3A, 1200 Derry Road East, Mississauga, ON L5T 0B3</li>
            </ul>
            <p className="mt-3">
              We aim to acknowledge accessibility feedback within 1 business day and provide a substantive response within 5 business days.
            </p>
          </Section>

          <p className="mt-12 text-sm text-muted-foreground">
            See also: <Link href="/privacy" className="text-primary hover:underline">Privacy Policy</Link> · <Link href="/terms" className="text-primary hover:underline">Terms of Service</Link>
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
