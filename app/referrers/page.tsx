import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileCheck, Shield, Timer, Users } from "lucide-react";
import PageHeader from "@/components/layout/PageHeader";
import FceVsFmcDecisionTool from "@/components/tools/FceVsFmcDecisionTool";
import InsuranceBillingChecker from "@/components/tools/InsuranceBillingChecker";
import { referrers } from "@/data/referrers";

export const metadata: Metadata = {
  title: "For Referrers",
  description:
    "B2B hub for Ontario disability case managers, WSIB coordinators, personal injury lawyers, IME companies, employers, and senior care facilities.",
  alternates: { canonical: "/referrers" },
  openGraph: {
    type: "website",
    url: "https://apexrehab.ca/referrers",
    title: "Apex Rehab — For Referrers",
    description:
      "Defensible FCE, RTW, medico-legal, and biometric assessment reports. Direct billing, 5-day turnaround, Apex Vault archival.",
  },
};

export default function ReferrersHubPage() {
  return (
    <>
      <PageHeader
        title="For Referrers"
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "For Referrers" }]}
      />

      <section className="py-20">
        <div className="container">
          <div className="text-center mb-14 max-w-3xl mx-auto">
            <span className="text-primary text-sm uppercase tracking-widest font-medium">
              B2B Assessment Partner
            </span>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mt-3 mb-4">
              One clinic. <span className="text-primary">Six specialized</span> referral channels.
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Apex Rehab delivers defensible functional and biometric assessments for Ontario's disability, WSIB, medico-legal, IME, employer, and senior-care markets. Pick your channel below — every path has a dedicated intake, an SLA, and a direct-billing workflow.
            </p>
          </div>

          {/* Four value-prop tiles */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
            {[
              { icon: Timer, title: "5-day turnaround", body: "Standard · 72-hour rush for litigation" },
              { icon: FileCheck, title: "Defensible reports", body: "WSIB, insurer, and court-ready" },
              { icon: Shield, title: "PHIPA-compliant", body: "Encrypted, role-access, auditable" },
              { icon: Users, title: "Direct billing", body: "Carriers, WSIB, law firms, IMEs" },
            ].map((v) => (
              <div
                key={v.title}
                className="bg-card border border-border rounded-2xl p-5 text-center"
              >
                <v.icon className="w-6 h-6 text-primary mx-auto mb-3" />
                <h3 className="font-heading font-semibold text-foreground mb-1">{v.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{v.body}</p>
              </div>
            ))}
          </div>

          {/* Referrer channel grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {referrers.map((r) => (
              <Link
                key={r.slug}
                href={`/referrers/${r.slug}`}
                className="group card-gradient-hover bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all"
              >
                <div className="relative aspect-[16/9] overflow-hidden">
                  <img
                    src={r.image}
                    alt=""
                    className="w-full h-full object-cover transition-transform duration-[650ms] ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-apex-navy/80 via-apex-navy/40 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-5">
                    <h3 className="font-heading font-bold text-white text-xl">{r.title}</h3>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {r.heroIntro.length > 160 ? r.heroIntro.slice(0, 160).trim() + "…" : r.heroIntro}
                  </p>
                  <span className="inline-flex items-center gap-1 text-primary text-sm font-medium group-hover:gap-2 transition-all">
                    {r.ctaLabel} <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 section-alt">
        <div className="container">
          <div className="text-center mb-10 max-w-2xl mx-auto">
            <span className="text-primary text-sm uppercase tracking-widest font-medium">Quick Tools</span>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mt-3 mb-3">
              Decide which assessment to refer
            </h2>
            <p className="text-muted-foreground">
              Two-minute tools designed for case managers, lawyers, and B2B referrers.
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
            <FceVsFmcDecisionTool source="referrers/hub" />
            <InsuranceBillingChecker source="referrers/hub" />
          </div>
        </div>
      </section>

      <section className="py-16 bg-apex-navy text-white">
        <div className="container text-center">
          <h2 className="font-heading font-bold text-2xl md:text-3xl mb-3">
            Can't find your referral type?
          </h2>
          <p className="text-white/70 mb-6 max-w-2xl mx-auto">
            Physicians, adjusters, trainers, insurers, and other referrers — we'll point you to the right intake.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-apex-amber text-apex-amber-foreground font-semibold rounded-full px-6 py-3 hover:bg-apex-amber/90 transition-colors"
          >
            Contact our B2B team <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
