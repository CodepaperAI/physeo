"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ActivitySquare,
  ArrowRight,
  Briefcase,
  Check,
  Footprints,
  HeartPulse,
  Target,
  Trophy,
  Users,
  Video,
} from "lucide-react";
import PageHeader from "@/components/layout/PageHeader";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";

type TabId = "corporate" | "senior" | "rtw" | "rts";

const tabs: { id: TabId; label: string; short: string; icon: React.ElementType }[] = [
  { id: "corporate", label: "Corporate Health", short: "Corporate", icon: Briefcase },
  { id: "senior", label: "Senior Care & TeleRehab", short: "Senior", icon: HeartPulse },
  { id: "rtw", label: "Return to Work", short: "RTW", icon: Target },
  { id: "rts", label: "Return to Sport", short: "RTS", icon: Trophy },
];

interface ProgramsContentProps {
  initialTab?: string;
}

function isTab(v: string | undefined): v is TabId {
  return v === "corporate" || v === "senior" || v === "rtw" || v === "rts";
}

export default function ProgramsContent({ initialTab }: ProgramsContentProps) {
  const [active, setActive] = useState<TabId>(isTab(initialTab) ? initialTab : "corporate");

  return (
    <>
      <PageHeader
        title="Apex Rehab Programs"
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "Programs" }]}
      />

      <section className="py-20">
        <div className="container">
          <div className="text-center mb-10 max-w-3xl mx-auto">
            <span className="text-primary text-sm uppercase tracking-widest font-medium">
              Structured Programs
            </span>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mt-3 mb-4">
              Four <span className="text-primary">Pathways</span>, One Biometric Record
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Every program starts with an objective baseline, runs on a structured rehabilitation plan, and ends with measurable outcomes — all archived in the Apex Vault Passport.
            </p>
          </div>

          <Tabs value={active} onValueChange={(v) => setActive(v as TabId)} className="w-full">
            <TabsList className="flex flex-wrap justify-center h-auto gap-1 bg-secondary/60 p-1 mx-auto mb-10">
              {tabs.map((t) => (
                <TabsTrigger
                  key={t.id}
                  value={t.id}
                  className="px-4 py-2 gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  <t.icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{t.label}</span>
                  <span className="sm:hidden">{t.short}</span>
                </TabsTrigger>
              ))}
            </TabsList>

            {/* CORPORATE HEALTH */}
            <TabsContent value="corporate" className="mt-0">
              <ProgramPanel
                title="Corporate Health"
                headline="Reduce WSIB exposure. Keep your workforce productive."
                intro="Ergonomic assessments, early-intervention rehabilitation, pre-employment functional screens, and structured Return to Work programs — purpose-built for Ontario employers."
                image="/assets/program-corporate-workshop.jpg"
                pillars={[
                  { icon: Target, title: "Ergonomic Assessments", body: "On-site or virtual workstation reviews with risk-rated, prioritized remediation plans — office, industrial, or vehicle roles." },
                  { icon: Users, title: "Workforce Wellness", body: "Annual FMC snapshots and ergonomic screens for entire teams. Track workforce capacity over time." },
                  { icon: ActivitySquare, title: "Early Intervention", body: "Rapid-access rehabilitation for early soft-tissue complaints before they become WSIB claims." },
                ]}
                bullets={[
                  "Reduce lost-time claim duration",
                  "Lower WSIB premiums over time",
                  "Employer-facing reports and dashboards",
                  "Volume-pricing available for multi-site employers",
                ]}
                primaryCta={{ label: "Book Workplace Assessment", href: "/referrers/employers-hr" }}
                secondaryCta={{ label: "Explore Ergonomic Assessment", href: "/services/ergonomic-assessment" }}
              />
            </TabsContent>

            {/* SENIOR CARE & TELEREHAB */}
            <TabsContent value="senior" className="mt-0">
              <ProgramPanel
                title="Senior Care & TeleRehab"
                headline="Fall prevention, balance training, and in-home care that keeps seniors independent."
                intro="For retirement residences, long-term-care facilities, home-care programs, and individual seniors — validated fall-risk screening, quantitative gait analysis, balance rehabilitation, and TeleRehab from home."
                image="/assets/program-senior-balance.jpg"
                pillars={[
                  { icon: Footprints, title: "Fall Risk & Gait Analysis", body: "TUG, Berg, Tinetti — plus quantitative gait capture. Validated scores, defensible reports, archived in the Vault." },
                  { icon: ActivitySquare, title: "Balance Rehabilitation", body: "Targeted strength, balance, and coordination programs — delivered in-clinic, on-site at the residence, or via TeleRehab." },
                  { icon: Video, title: "TeleRehab", body: "Virtual visits for mobility-limited seniors. Initial assessment in-clinic or on-site; ongoing sessions over video." },
                ]}
                bullets={[
                  "Annual re-assessment built in — declines spotted early",
                  "Family and staff-facing reports",
                  "On-site service for retirement residences and LTC",
                  "Home-care funded visits accepted",
                ]}
                primaryCta={{ label: "Schedule a Fall Risk Assessment", href: "/referrers/senior-care-facilities" }}
                secondaryCta={{ label: "Explore Fall Risk & Gait Analysis", href: "/services/fall-risk-gait-analysis" }}
              />
            </TabsContent>

            {/* RETURN TO WORK */}
            <TabsContent value="rtw" className="mt-0">
              <ProgramPanel
                title="Return to Work (RTW)"
                headline="Structured, FCE-anchored return to full duties — defensible for WSIB and insurers."
                intro="Apex Rehab's Return to Work program guides injured workers back to sustainable employment with an FCE baseline, graded work-hardening, employer-facing reporting, and a final FCE to close the file."
                image="/assets/program-ergonomic-assessment.jpg"
                pillars={[
                  { icon: Target, title: "FCE Baseline", body: "Start with a validated Functional Capacity Evaluation — your objective starting point." },
                  { icon: ActivitySquare, title: "Graded Rehabilitation", body: "6–12 week structured work-hardening program with progressive load matched to your job demands." },
                  { icon: Users, title: "Employer Coordination", body: "Restriction letters, modified-duties planning, and progress updates sent to employer health-and-safety contacts." },
                ]}
                bullets={[
                  "Direct-bill WSIB and LTD insurers",
                  "Documented progress against job demands",
                  "Final FCE and RTW close-out report",
                  "Part-day → full-time progressive return",
                ]}
                primaryCta={{ label: "Refer a WSIB File", href: "/referrers/wsib-case-managers" }}
                secondaryCta={{ label: "Explore RTW Service", href: "/services/return-to-work" }}
              />
            </TabsContent>

            {/* RETURN TO SPORT */}
            <TabsContent value="rts" className="mt-0">
              <ProgramPanel
                title="Return to Sport (RTS)"
                headline="Biometric-anchored clearance — not when you feel ready, when the data says you are."
                intro="3D movement analysis, robotic strength testing, limb-symmetry scoring, and sport-specific functional testing — evidence-based RTS clearance for athletes at every level."
                image="/assets/therapy-shoulder.jpg"
                pillars={[
                  { icon: Trophy, title: "3D Movement Analysis", body: "Markerless full-body kinematics — joint angles, symmetry, and sport-specific mechanics captured and visualized." },
                  { icon: Target, title: "Symmetry Benchmarks", body: "Lower-limb symmetry ≥ 90%, single-leg hop battery, Y-balance, 505 agility — objective RTS criteria, not guesswork." },
                  { icon: ActivitySquare, title: "Progressive Protocol", body: "8–16 week programs with defined stages — return-to-training, return-to-play, full clearance — each milestone measured." },
                ]}
                bullets={[
                  "ACL, ankle, shoulder, concussion return pathways",
                  "Coach and team-physio report sharing",
                  "Results archived in Apex Vault",
                  "Youth, amateur, varsity, and pro athletes",
                ]}
                primaryCta={{ label: "Book RTS Clearance", href: "/services/return-to-sport" }}
                secondaryCta={{ label: "Explore 3D Movement Analysis", href: "/services/3d-movement-analysis" }}
              />
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <section className="py-16 bg-apex-navy text-white">
        <div className="container text-center">
          <h2 className="font-heading font-bold text-2xl md:text-3xl text-white mb-3">
            Every program feeds the <span className="text-apex-amber">Apex Vault Passport</span>
          </h2>
          <p className="text-white/70 max-w-2xl mx-auto mb-6">
            Your biometric baseline, mid-program progress, and discharge capacity — archived as a longitudinal record for every future clinician, insurer, and employer.
          </p>
          <Button asChild size="lg" variant="cta" className="rounded-full px-8">
            <Link href="/apex-vault">
              Explore the Apex Vault <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}

interface ProgramPanelProps {
  title: string;
  headline: string;
  intro: string;
  image: string;
  pillars: { icon: React.ElementType; title: string; body: string }[];
  bullets: string[];
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
}

function ProgramPanel({
  title,
  headline,
  intro,
  image,
  pillars,
  bullets,
  primaryCta,
  secondaryCta,
}: ProgramPanelProps) {
  return (
    <motion.div
      key={title}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <div className="grid lg:grid-cols-2 gap-10 items-center mb-14">
        <div>
          <span className="text-primary text-sm uppercase tracking-widest font-medium">{title}</span>
          <h3 className="font-heading font-bold text-3xl md:text-4xl text-foreground mt-3 mb-4">
            {headline}
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-6">{intro}</p>
          <ul className="space-y-3 mb-8 text-muted-foreground">
            {bullets.map((b) => (
              <li key={b} className="flex items-start gap-2">
                <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="cta" className="rounded-full px-6">
              <Link href={primaryCta.href}>
                {primaryCta.label} <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </Button>
            <Button asChild variant="outline" className="rounded-full px-6">
              <Link href={secondaryCta.href}>{secondaryCta.label}</Link>
            </Button>
          </div>
        </div>
        <div className="relative rounded-3xl overflow-hidden aspect-[4/3]">
          <img src={image} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-tr from-apex-navy/40 via-transparent to-transparent" />
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {pillars.map((p) => (
          <div key={p.title} className="bg-card border border-border rounded-2xl p-6">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
              <p.icon className="w-5 h-5 text-primary" />
            </div>
            <h4 className="font-heading font-semibold text-lg text-foreground mb-2">{p.title}</h4>
            <p className="text-muted-foreground text-sm leading-relaxed">{p.body}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
