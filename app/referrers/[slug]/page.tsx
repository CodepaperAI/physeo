import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, FileCheck, Target } from "lucide-react";
import PageHeader from "@/components/layout/PageHeader";
import B2BReferralForm from "@/components/forms/B2BReferralForm";
import { referrers } from "@/data/referrers";

export function generateStaticParams() {
  return referrers.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const r = referrers.find((x) => x.slug === slug);
  if (!r) return { title: "Referrer Not Found" };
  return {
    title: r.title,
    description: r.metaDescription,
    alternates: { canonical: `/referrers/${r.slug}` },
    openGraph: {
      type: "website",
      url: `https://apexrehab.ca/referrers/${r.slug}`,
      title: `${r.title} — Apex Rehab`,
      description: r.metaDescription,
    },
  };
}

export default async function ReferrerDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const r = referrers.find((x) => x.slug === slug);
  if (!r) notFound();

  const otherReferrers = referrers.filter((x) => x.slug !== slug).slice(0, 3);

  return (
    <>
      <PageHeader
        title={r.title}
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "For Referrers", to: "/referrers" },
          { label: r.shortLabel },
        ]}
      />

      {/* HERO */}
      <section className="py-16 bg-apex-navy text-white overflow-hidden relative">
        <div className="absolute inset-0 opacity-[0.08]">
          <div className="absolute top-10 right-10 w-96 h-96 rounded-full bg-apex-teal blur-3xl" />
          <div className="absolute bottom-10 left-10 w-80 h-80 rounded-full bg-apex-amber blur-3xl" />
        </div>
        <div className="container relative z-10">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 text-apex-amber text-sm uppercase tracking-widest font-semibold mb-4">
              <Target className="w-4 h-4" /> {r.shortLabel} Channel
            </span>
            <h1 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl leading-tight mb-6">
              {r.heroHeadline}
            </h1>
            <p className="text-white/75 text-lg leading-relaxed mb-8">
              {r.heroIntro}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="#referrer-form"
                className="inline-flex items-center gap-2 bg-apex-amber text-apex-amber-foreground font-semibold rounded-full px-6 py-3 hover:bg-apex-amber/90 transition-colors"
              >
                {r.ctaLabel} <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="#deliverables"
                className="inline-flex items-center gap-2 bg-white/10 border border-white/30 text-white font-semibold rounded-full px-6 py-3 hover:bg-white hover:text-apex-navy transition-colors"
              >
                What you get
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* PAIN POINTS */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <span className="text-primary text-sm uppercase tracking-widest font-medium">The status quo</span>
            <h2 className="font-heading font-bold text-3xl text-foreground mt-3 mb-4">
              What's broken about the <span className="text-primary">typical</span> assessment partner
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-4 max-w-3xl mx-auto">
            {r.painPoints.map((p) => (
              <div
                key={p}
                className="bg-card border border-destructive/20 rounded-xl p-4 flex items-start gap-3"
              >
                <span className="w-6 h-6 rounded-full bg-destructive/10 text-destructive font-bold text-sm flex items-center justify-center shrink-0 mt-0.5">
                  !
                </span>
                <p className="text-muted-foreground text-sm leading-relaxed">{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DELIVERABLES */}
      <section id="deliverables" className="py-16 section-alt">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <span className="text-primary text-sm uppercase tracking-widest font-medium">What Apex delivers</span>
            <h2 className="font-heading font-bold text-3xl text-foreground mt-3 mb-4">
              A <span className="text-primary">structured partnership</span>, not a one-off assessment
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {r.deliverables.map((d) => (
              <div key={d.title} className="bg-card border border-border rounded-2xl p-6">
                <div className="flex items-start gap-3 mb-3">
                  <Check className="w-5 h-5 text-primary shrink-0 mt-1" />
                  <h3 className="font-heading font-semibold text-lg text-foreground">{d.title}</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed text-sm pl-8">{d.body}</p>
              </div>
            ))}
          </div>

          <div className="max-w-4xl mx-auto mt-10 grid sm:grid-cols-2 gap-4">
            <div className="bg-card border border-border rounded-2xl p-5">
              <p className="text-xs uppercase tracking-widest text-primary font-semibold mb-1">Turnaround</p>
              <p className="text-foreground font-medium leading-relaxed">{r.turnaround}</p>
            </div>
            <div className="bg-card border border-border rounded-2xl p-5">
              <p className="text-xs uppercase tracking-widest text-primary font-semibold mb-1">Billing</p>
              <p className="text-foreground font-medium leading-relaxed">{r.billing}</p>
            </div>
          </div>
        </div>
      </section>

      {/* TYPICAL REFERRALS */}
      <section className="py-16">
        <div className="container max-w-3xl">
          <div className="text-center mb-10">
            <span className="text-primary text-sm uppercase tracking-widest font-medium">Typical referrals we see</span>
            <h2 className="font-heading font-bold text-3xl text-foreground mt-3 mb-4">
              Files in <span className="text-primary">your rotation</span>
            </h2>
          </div>
          <ul className="grid sm:grid-cols-2 gap-3">
            {r.typicalReferrals.map((t) => (
              <li
                key={t}
                className="flex items-start gap-3 bg-card border border-border rounded-xl p-4"
              >
                <FileCheck className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="text-foreground text-sm leading-relaxed">{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* REFERRAL FORM */}
      <section id="referrer-form" className="py-20 section-alt">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <span className="text-primary text-sm uppercase tracking-widest font-medium">Refer a file</span>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mt-3 mb-4">
                Submit a <span className="text-primary">{r.shortLabel}</span> intake
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Our B2B team responds within one business day with scheduling, intake documents, and invoicing details. No portal signup required.
              </p>
              <div className="space-y-3 text-sm text-muted-foreground">
                <p className="flex items-start gap-2"><Check className="w-4 h-4 text-primary mt-1 shrink-0" /> PHIPA-compliant — do not submit personal health information in this form.</p>
                <p className="flex items-start gap-2"><Check className="w-4 h-4 text-primary mt-1 shrink-0" /> Sample report provided after initial conversation.</p>
                <p className="flex items-start gap-2"><Check className="w-4 h-4 text-primary mt-1 shrink-0" /> Volume agreements available for regular referrers.</p>
              </div>
            </div>
            <B2BReferralForm
              source={`referrers/${r.slug}`}
              defaultRole={r.role}
              submitLabel={r.ctaLabel}
            />
          </div>
        </div>
      </section>

      {/* OTHER REFERRER CHANNELS */}
      <section className="py-16">
        <div className="container">
          <h2 className="font-heading font-bold text-2xl md:text-3xl text-foreground mb-8 text-center">
            Other <span className="text-primary">Referral Channels</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {otherReferrers.map((o) => (
              <Link
                key={o.slug}
                href={`/referrers/${o.slug}`}
                className="group bg-card border border-border rounded-2xl p-6 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all"
              >
                <h3 className="font-heading font-semibold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
                  {o.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-3">
                  {o.heroHeadline}
                </p>
                <span className="inline-flex items-center gap-1 text-primary text-sm font-medium group-hover:gap-2 transition-all">
                  Learn More <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
