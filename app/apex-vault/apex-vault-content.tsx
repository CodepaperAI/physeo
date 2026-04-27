"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  BarChart3,
  Briefcase,
  Check,
  ClipboardList,
  Dumbbell,
  FileText,
  FolderClock,
  Gauge,
  HeartPulse,
  LineChart,
  Lock,
  Scale,
  Shield,
  Sparkles,
  Timer,
  Trophy,
  UserRound,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import PageHeader from "@/components/layout/PageHeader";
import { toast } from "@/hooks/use-toast";
import FceVsFmcDecisionTool from "@/components/tools/FceVsFmcDecisionTool";
import InsuranceBillingChecker from "@/components/tools/InsuranceBillingChecker";
import { submitToCrm } from "@/lib/crm";

type AudienceKey = "patients" | "employers" | "case-managers" | "lawyers" | "athletes" | "seniors";

const audiences: { key: AudienceKey; label: string; icon: React.ElementType; body: string }[] = [
  {
    key: "patients",
    label: "Patients",
    icon: UserRound,
    body: "One lifelong record of your strength, movement, and functional capacity — so every future injury, surgery, or rehab episode starts with objective baseline data, not guesswork.",
  },
  {
    key: "employers",
    label: "Employers",
    icon: Briefcase,
    body: "Measure workforce capacity, document ergonomic risk, and track return-to-work outcomes with defensible biometric data. Reduce absenteeism and WSIB exposure.",
  },
  {
    key: "case-managers",
    label: "Case Managers",
    icon: ClipboardList,
    body: "Validated FCE and FMC reports in 5 business days, with longitudinal baseline comparison. Direct billing, rush turnaround, and a dedicated referral portal.",
  },
  {
    key: "lawyers",
    label: "Personal Injury Lawyers",
    icon: Scale,
    body: "Medico-legal-grade functional assessment with objective strength, movement, and autonomic data. Reports defensible in court, archived for re-examination.",
  },
  {
    key: "athletes",
    label: "Athletes",
    icon: Trophy,
    body: "Return-to-sport clearance with 3D movement analysis, symmetry scoring, and progressive benchmarks. Know when you're actually ready — not just when you feel ready.",
  },
  {
    key: "seniors",
    label: "Seniors & LTC",
    icon: HeartPulse,
    body: "Fall-risk and gait assessment with validated scoring, repeated over time. Families and care teams get early warning before a fall happens.",
  },
];

const techStack = [
  {
    icon: Activity,
    title: "3D Movement Capture",
    body: "Markerless full-body kinematics with sub-degree precision — measures joint angles, symmetry, and compensations clinicians can't see by eye.",
  },
  {
    icon: Dumbbell,
    title: "Robotic Strength Measurement",
    body: "Per-joint force, torque, and range captured under controlled load. Left-right symmetry and neuromuscular control quantified every session.",
  },
  {
    icon: Gauge,
    title: "Lower-Limb Biometric Platform",
    body: "Hip, knee, and ankle strength, ROM, and loading profile. Especially effective for post-surgical knee recovery and return-to-sport programs.",
  },
  {
    icon: BarChart3,
    title: "Grip Strength Dynamometry",
    body: "Standardized Jamar-protocol grip testing — a validated single-measure indicator of general health, recovery, and return-to-work readiness.",
  },
  {
    icon: HeartPulse,
    title: "HRV & Autonomic Profiling",
    body: "Heart-rate-variability and autonomic nervous-system tests that quantify recovery, stress load, and pacing capacity beyond what patients can feel.",
  },
];

const journey = [
  { num: "01", title: "Referral", body: "Self-referral, WSIB, insurer, employer, or clinician." },
  { num: "02", title: "Intake", body: "Goals, history, and file-specific requirements captured." },
  { num: "03", title: "Biometric Assessment", body: "Validated battery — strength, movement, autonomic, gait." },
  { num: "04", title: "Report Generation", body: "Written, defensible report delivered in 5 business days." },
  { num: "05", title: "Vault Record", body: "Every result archived in your longitudinal Apex Vault Passport." },
  { num: "06", title: "Follow-Up Tracking", body: "Repeat tests compare directly against your history — progress made visible." },
];

const pricing = [
  {
    name: "FMC Snapshot",
    subtitle: "The baseline, fast.",
    price: "$295",
    unit: "per visit",
    features: [
      "Functional Movement Capacity battery",
      "Under 2 hours, same-day delivery",
      "Strength, mobility, balance, symmetry",
      "Personal Apex Vault record",
      "Self-referral accepted",
    ],
    cta: "Book FMC Snapshot",
    ctaHref: "/book-appointment?service=functional-movement-capacity",
    highlight: false,
  },
  {
    name: "Full FCE",
    subtitle: "The medico-legal-grade evaluation.",
    price: "$895",
    unit: "per file",
    features: [
      "Complete Functional Capacity Evaluation",
      "4–6 hour comprehensive battery",
      "Pain, validity, and effort measures",
      "Defensible written report (5-day turnaround)",
      "WSIB / MVA / medico-legal accepted",
      "Rush 72-hour turnaround available",
    ],
    cta: "Request Full FCE",
    ctaHref: "/book-appointment?service=functional-capacity-evaluation",
    highlight: true,
  },
  {
    name: "Annual Vault Subscription",
    subtitle: "For corporates, athletes, and seniors.",
    price: "$1,450",
    unit: "per year",
    features: [
      "Quarterly FMC re-assessment",
      "Annual HRV & autonomic profile",
      "3D movement analysis included",
      "Year-over-year comparison dashboard",
      "Priority booking",
      "Dedicated account manager (corporate)",
    ],
    cta: "Subscribe",
    ctaHref: "/contact?topic=vault-subscription",
    highlight: false,
  },
];

const faqs: { q: string; a: string }[] = [
  {
    q: "What is the Apex Vault Passport?",
    a: "The Apex Vault Passport is Ontario's first longitudinal biometric rehabilitation record. Every assessment we perform — strength, movement, autonomic balance, gait, functional capacity — is archived under your patient record so every future test compares directly against your history.",
  },
  {
    q: "Who is the Vault designed for?",
    a: "Patients tracking recovery across multiple episodes of care; employers benchmarking workforce capacity; case managers and lawyers building defensible medico-legal files; athletes managing return-to-sport; and seniors monitoring fall risk and functional decline. The same Vault serves all six audiences.",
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
    q: "How does the Vault compare to a consumer wearable?",
    a: "Consumer wearables give you daily estimates from a single sensor. The Apex Vault combines clinical-grade tests (validated dynamometry, markerless 3D kinematics, orthostatic HRV, standardized balance screens) in a controlled environment, producing reports accepted by the courts, WSIB, and insurers.",
  },
  {
    q: "Can my case manager or lawyer refer directly?",
    a: "Yes. Our referral portal (under /referrers) is built for disability case managers, WSIB coordinators, personal injury lawyers, IME scheduling companies, employers, and senior care facilities. Direct billing is available for most B2B channels.",
  },
  {
    q: "How is my Vault data protected?",
    a: "Apex Rehab is PIPEDA and Ontario PHIPA compliant. All Vault records are stored encrypted at rest, access is role-restricted, and you own your data — you can request a full export or deletion at any time.",
  },
  {
    q: "What's the difference between FCE and FMC?",
    a: "An FCE (Functional Capacity Evaluation) is the full medico-legal-grade report (4–6 hours, defensible in WSIB and court settings). An FMC (Functional Movement Capacity) is a faster baseline snapshot (under 2 hours) for wellness, athletic, and corporate contexts.",
  },
  {
    q: "Do I get a copy of my report?",
    a: "Always. Patients receive a plain-language summary; referrers receive the full clinical report; the raw dataset lives in your Vault for as long as you want it to.",
  },
  {
    q: "How soon can I be seen?",
    a: "Standard FMC snapshots are usually available within 3–5 business days. Full FCE files are scheduled within 10–14 business days, or rush (72 hours) for medico-legal files at additional fee.",
  },
];

export default function ApexVaultContent() {
  const [activeAudience, setActiveAudience] = useState<AudienceKey>("patients");
  const [form, setForm] = useState({
    name: "",
    organization: "",
    role: "",
    referralType: "",
    volume: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.organization || !form.role) {
      toast({ title: "Please fill required fields", variant: "destructive" });
      return;
    }
    setLoading(true);
    const res = await submitToCrm({
      source: "apex-vault",
      segment: form.role === "lawyer" ? "lawyer" : form.role === "case-manager" ? "case_manager" : "general",
      fields: { ...form },
    });
    setLoading(false);
    if (res.ok) {
      toast({ title: "Referral enquiry received", description: "Our B2B team will reach out within 1 business day." });
      setForm({ name: "", organization: "", role: "", referralType: "", volume: "", message: "" });
    } else {
      toast({
        title: "Couldn't submit",
        description: `${res.error}. Please call 647-259-7137.`,
        variant: "destructive",
      });
    }
  };

  const activeAudienceRecord = audiences.find((a) => a.key === activeAudience)!;

  return (
    <>
      {/* ───────── SECTION 1: HERO ───────── */}
      <section className="relative overflow-hidden bg-apex-navy text-white">
        <div className="absolute inset-0 opacity-[0.08]">
          <div className="absolute top-20 left-10 w-96 h-96 rounded-full bg-apex-teal blur-3xl" />
          <div className="absolute bottom-10 right-20 w-[28rem] h-[28rem] rounded-full bg-apex-amber blur-3xl" />
        </div>
        <div className="container relative z-10 py-20 md:py-28 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-flex items-center gap-2 text-apex-amber text-sm uppercase tracking-widest font-semibold mb-4">
              <Sparkles className="w-4 h-4" /> Flagship Product
            </span>
            <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl leading-tight mb-6">
              Apex Vault<span className="text-apex-amber align-super text-2xl">™</span>
              <br />
              <span className="text-white/80 text-3xl md:text-4xl lg:text-5xl">Your Lifelong Biometric Health Passport</span>
            </h1>
            <p className="text-white/75 text-lg md:text-xl max-w-xl mb-8 leading-relaxed">
              Ontario's first longitudinal biometric rehabilitation record. Every assessment you ever take at Apex Rehab — strength, movement, autonomic balance, gait — archived, compared, and visualized over years.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg" variant="cta" className="rounded-full px-8">
                <Link href="#pricing">Get Your Passport <ArrowRight className="w-4 h-4 ml-1" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full px-8 font-semibold bg-white/10 border-white/30 text-white hover:bg-white hover:text-apex-navy">
                <Link href="#referrer-form">Referrer Info</Link>
              </Button>
            </div>
          </div>

          {/* Dashboard mockup placeholder */}
          <div className="relative">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-red-400" />
                  <div className="w-2 h-2 rounded-full bg-yellow-400" />
                  <div className="w-2 h-2 rounded-full bg-green-400" />
                </div>
                <span className="text-xs text-white/50 uppercase tracking-widest">Vault · Patient #A0421</span>
              </div>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                  <span className="text-xs text-white/50 uppercase tracking-widest">Grip R</span>
                  <p className="font-heading font-bold text-2xl text-apex-amber">48<span className="text-sm text-white/40 ml-1">kg</span></p>
                  <p className="text-xs text-green-300 mt-1">+6% vs last quarter</p>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                  <span className="text-xs text-white/50 uppercase tracking-widest">Knee Sym.</span>
                  <p className="font-heading font-bold text-2xl text-apex-amber">94<span className="text-sm text-white/40 ml-1">%</span></p>
                  <p className="text-xs text-green-300 mt-1">Within RTS range</p>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                  <span className="text-xs text-white/50 uppercase tracking-widest">HRV (rMSSD)</span>
                  <p className="font-heading font-bold text-2xl text-apex-amber">62<span className="text-sm text-white/40 ml-1">ms</span></p>
                  <p className="text-xs text-yellow-300 mt-1">Watch — elevated stress</p>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                  <span className="text-xs text-white/50 uppercase tracking-widest">Gait Risk</span>
                  <p className="font-heading font-bold text-2xl text-apex-amber">Low</p>
                  <p className="text-xs text-green-300 mt-1">Berg 54/56</p>
                </div>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs text-white/50 uppercase tracking-widest">Capacity · last 12 months</span>
                  <LineChart className="w-4 h-4 text-apex-amber" />
                </div>
                <svg viewBox="0 0 300 60" className="w-full h-14">
                  <polyline
                    fill="none"
                    stroke="hsl(var(--apex-amber))"
                    strokeWidth="2"
                    points="0,45 25,42 50,40 75,38 100,34 125,28 150,24 175,20 200,18 225,14 250,10 275,8 300,6"
                  />
                  <polyline
                    fill="none"
                    stroke="rgba(255,255,255,0.25)"
                    strokeWidth="1"
                    strokeDasharray="2 3"
                    points="0,48 50,44 100,40 150,36 200,32 250,28 300,24"
                  />
                </svg>
              </div>
              <p className="text-[10px] text-white/40 mt-4 text-center uppercase tracking-widest">Illustrative dashboard — real Vault interface launches with your first assessment.</p>
            </div>
          </div>
        </div>
      </section>

      <PageHeader
        title="Apex Vault — Assess. Record. Track."
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "Apex Vault" }]}
      />

      {/* ───────── SECTION 2: WHAT IS IT ───────── */}
      <section className="py-20">
        <div className="container">
          <div className="text-center mb-12 max-w-2xl mx-auto">
            <span className="text-primary text-sm uppercase tracking-widest font-medium">What Is It?</span>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mt-3 mb-4">
              A Longitudinal <span className="text-primary">Biometric Record</span>
            </h2>
            <p className="text-muted-foreground">
              The Vault is built around a three-step cycle that repeats every time you come back to Apex Rehab.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: ClipboardList, title: "Assess", body: "Validated biometric tests — strength, movement, autonomic, gait, functional capacity — performed in-clinic by registered practitioners." },
              { icon: FolderClock, title: "Record", body: "Every result archived under your patient record with timestamp, clinician, test protocol, and raw dataset — encrypted and PHIPA-compliant." },
              { icon: LineChart, title: "Track", body: "Return for reassessment and your new result is instantly compared to every prior test — progress or decline made visible on one page." },
            ].map((step) => (
              <div key={step.title} className="bg-card border border-border rounded-2xl p-8 card-gradient-hover">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                  <step.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-heading font-semibold text-xl text-foreground mb-3">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── SECTION 3: TECHNOLOGY STACK ───────── */}
      <section className="py-20 section-alt">
        <div className="container">
          <div className="text-center mb-12 max-w-2xl mx-auto">
            <span className="text-primary text-sm uppercase tracking-widest font-medium">Technology Stack</span>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mt-3 mb-4">
              Clinical-Grade Instruments, <span className="text-primary">Plainly Explained</span>
            </h2>
            <p className="text-muted-foreground">
              The Vault runs on five complementary measurement systems. We describe each by function, not brand name — what it captures and why it matters.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {techStack.map((t) => (
              <div key={t.title} className="bg-card border border-border rounded-2xl p-6 hover:border-primary/30 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-apex-teal/10 flex items-center justify-center mb-4">
                  <t.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-heading font-semibold text-lg text-foreground mb-2">{t.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{t.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── SECTION 4: WHO IS IT FOR ───────── */}
      <section className="py-20">
        <div className="container">
          <div className="text-center mb-10 max-w-2xl mx-auto">
            <span className="text-primary text-sm uppercase tracking-widest font-medium">Who Is It For?</span>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mt-3 mb-4">
              One Record. <span className="text-primary">Six Audiences.</span>
            </h2>
            <p className="text-muted-foreground">
              Switch to see how the Vault works for your specific context.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {audiences.map((a) => (
              <button
                key={a.key}
                onClick={() => setActiveAudience(a.key)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeAudience === a.key
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:bg-muted"
                }`}
              >
                <a.icon className="w-4 h-4" />
                {a.label}
              </button>
            ))}
          </div>

          <div className="max-w-3xl mx-auto bg-card border border-border rounded-2xl p-8 md:p-10 text-center">
            <activeAudienceRecord.icon className="w-10 h-10 text-primary mx-auto mb-4" />
            <h3 className="font-heading font-semibold text-2xl text-foreground mb-3">
              {activeAudienceRecord.label}
            </h3>
            <p className="text-muted-foreground leading-relaxed text-lg">
              {activeAudienceRecord.body}
            </p>
          </div>
        </div>
      </section>

      {/* ───────── SECTION 5: ASSESSMENT JOURNEY ───────── */}
      <section className="py-20 bg-apex-navy text-white">
        <div className="container">
          <div className="text-center mb-12 max-w-2xl mx-auto">
            <span className="text-apex-amber text-sm uppercase tracking-widest font-semibold">The Journey</span>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-white mt-3 mb-4">
              Six Steps From <span className="text-apex-amber">Referral to Tracking</span>
            </h2>
            <p className="text-white/70">
              Every Vault record follows the same six-step path — whether you're a self-referred patient or a WSIB file.
            </p>
          </div>

          <ol className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {journey.map((step, i) => (
              <motion.li
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="relative bg-white/5 border border-white/10 rounded-2xl p-6"
              >
                <span className="font-heading font-bold text-apex-amber text-3xl block mb-2">{step.num}</span>
                <h4 className="font-heading font-semibold text-white text-lg mb-2">{step.title}</h4>
                <p className="text-white/70 text-sm leading-relaxed">{step.body}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────── SECTION 6: SAMPLE REPORT PREVIEW ───────── */}
      <section className="py-20 section-alt">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-xl border border-border overflow-hidden">
                <div className="bg-apex-navy text-white px-6 py-4 flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-apex-amber">Apex Vault · Sample Report</p>
                    <p className="font-heading font-bold text-lg">Functional Capacity Evaluation</p>
                  </div>
                  <FileText className="w-6 h-6 text-apex-amber" />
                </div>
                <div className="p-6 space-y-4 text-sm">
                  <div className="h-3 bg-muted rounded w-2/3" />
                  <div className="h-3 bg-muted rounded w-full" />
                  <div className="h-3 bg-muted rounded w-4/5" />
                  <div className="grid grid-cols-2 gap-4 my-6">
                    <div className="bg-secondary rounded-lg p-3">
                      <div className="h-2 bg-muted rounded w-1/2 mb-2" />
                      <div className="h-6 bg-apex-teal/20 rounded w-3/4" />
                    </div>
                    <div className="bg-secondary rounded-lg p-3">
                      <div className="h-2 bg-muted rounded w-1/2 mb-2" />
                      <div className="h-6 bg-apex-teal/20 rounded w-2/3" />
                    </div>
                  </div>
                  <div className="h-3 bg-muted rounded w-5/6" />
                  <div className="h-3 bg-muted rounded w-full" />
                  <div className="h-3 bg-muted rounded w-3/4" />
                  <div className="h-20 bg-apex-teal/10 rounded-lg mt-4" />
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent pointer-events-none" />
            </div>

            <div>
              <span className="text-primary text-sm uppercase tracking-widest font-medium">Sample Report Preview</span>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mt-3 mb-6">
                See exactly what a <span className="text-primary">Vault report</span> looks like
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                The Apex Vault report is structured, defensible, and clinically rigorous — formatted to the standards expected by WSIB, insurers, employers, and the courts. Download a sample to see the full layout, data tables, normative comparisons, and recommendations.
              </p>
              <ul className="space-y-3 text-muted-foreground mb-8">
                {[
                  "Objective biometric results with normative comparison",
                  "Symmetry, validity, and pain-response scoring",
                  "Return-to-work and return-to-sport recommendations",
                  "Longitudinal comparison against prior Vault entries",
                ].map((line) => (
                  <li key={line} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
              <Button asChild size="lg" variant="cta" className="rounded-full px-8">
                <Link href="#referrer-form">
                  Request Sample Report <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── SECTION 7: PRICING ───────── */}
      <section id="pricing" className="py-20">
        <div className="container">
          <div className="text-center mb-12 max-w-2xl mx-auto">
            <span className="text-primary text-sm uppercase tracking-widest font-medium">Pricing</span>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mt-3 mb-4">
              Three Ways Into the <span className="text-primary">Vault</span>
            </h2>
            <p className="text-muted-foreground">
              Choose the product that fits your file. All three feed into the same longitudinal record.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {pricing.map((p) => (
              <div
                key={p.name}
                className={`relative bg-card border rounded-2xl p-8 flex flex-col ${
                  p.highlight ? "border-primary shadow-xl shadow-primary/10" : "border-border"
                }`}
              >
                {p.highlight && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-apex-amber text-apex-amber-foreground text-xs font-bold px-4 py-1 rounded-full">
                    Most Requested
                  </span>
                )}
                <h3 className="font-heading font-semibold text-xl text-foreground mb-1">{p.name}</h3>
                <p className="text-muted-foreground text-sm mb-5">{p.subtitle}</p>
                <div className="mb-6">
                  <span className="font-heading font-bold text-4xl text-foreground">{p.price}</span>
                  <span className="text-muted-foreground text-sm ml-1">{p.unit}</span>
                </div>
                <ul className="space-y-3 mb-8 flex-1">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Button asChild className="w-full rounded-full" variant={p.highlight ? "cta" : "default"}>
                  <Link href={p.ctaHref}>{p.cta}</Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── SECTION 7B: INTERACTIVE TOOLS ───────── */}
      <section id="tools" className="py-20">
        <div className="container">
          <div className="text-center mb-12 max-w-2xl mx-auto">
            <span className="text-primary text-sm uppercase tracking-widest font-medium">Decide Faster</span>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mt-3 mb-4">
              Two-minute <span className="text-primary">tools</span>
            </h2>
            <p className="text-muted-foreground">
              Use the FCE-vs-FMC decision tool to pick the right assessment, and the insurance checker to confirm coverage before you book.
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
            <FceVsFmcDecisionTool source="apex-vault" />
            <InsuranceBillingChecker source="apex-vault" />
          </div>
        </div>
      </section>

      {/* ───────── SECTION 8: FAQ ───────── */}
      <section className="py-20 section-alt">
        <div className="container max-w-3xl">
          <div className="text-center mb-12">
            <span className="text-primary text-sm uppercase tracking-widest font-medium">FAQ</span>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mt-3 mb-4">
              Questions the <span className="text-primary">Vault</span> Actually Gets
            </h2>
            <p className="text-muted-foreground">
              The answers are built to also feed FAQ schema for AI-answer engines and search.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="group bg-card border border-border rounded-2xl p-5 open:shadow-md transition-shadow">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h3 className="font-heading font-semibold text-foreground pr-4">{f.q}</h3>
                  <span className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center group-open:rotate-45 transition-transform text-primary font-bold">
                    +
                  </span>
                </summary>
                <p className="mt-4 text-muted-foreground leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── SECTION 9: B2B REFERRAL FORM ───────── */}
      <section id="referrer-form" className="py-20">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <span className="text-primary text-sm uppercase tracking-widest font-medium">B2B Referral</span>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mt-3 mb-4">
                Refer a File or <span className="text-primary">Request a Demo</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                For disability case managers, WSIB coordinators, personal injury lawyers, IME scheduling companies, employers, and senior care facilities. Submit the form and our B2B team will respond within one business day with intake specifics and invoicing details.
              </p>
              <ul className="space-y-4 text-muted-foreground">
                {[
                  { icon: Shield, text: "PHIPA-compliant intake — do not submit personal health information in this form." },
                  { icon: Timer, text: "Standard turnaround 5 business days. Rush (72 hours) available for medico-legal files." },
                  { icon: Users, text: "Dedicated account manager for high-volume referrers." },
                  { icon: Lock, text: "All Vault records are encrypted at rest and role-access controlled." },
                ].map((item) => (
                  <li key={item.text} className="flex items-start gap-3">
                    <item.icon className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <form onSubmit={handleSubmit} className="bg-card border border-border rounded-2xl p-8 space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <Input
                  placeholder="Your Name *"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="rounded-xl bg-secondary"
                />
                <Input
                  placeholder="Organization *"
                  value={form.organization}
                  onChange={(e) => setForm({ ...form, organization: e.target.value })}
                  className="rounded-xl bg-secondary"
                />
              </div>
              <select
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                className="w-full h-10 rounded-xl bg-secondary border border-input px-3 text-sm"
              >
                <option value="">Select Role *</option>
                <option value="case-manager">Disability / WSIB Case Manager</option>
                <option value="lawyer">Personal Injury Lawyer</option>
                <option value="ime">IME Scheduling Company</option>
                <option value="employer">Employer / HR</option>
                <option value="senior-care">Senior Care Facility / LTC</option>
                <option value="physician">Referring Physician</option>
                <option value="other">Other</option>
              </select>
              <select
                value={form.referralType}
                onChange={(e) => setForm({ ...form, referralType: e.target.value })}
                className="w-full h-10 rounded-xl bg-secondary border border-input px-3 text-sm"
              >
                <option value="">Referral Type</option>
                <option value="fce">Full FCE</option>
                <option value="fmc">FMC Snapshot</option>
                <option value="3d-movement">3D Movement Analysis</option>
                <option value="ergonomic">Ergonomic Assessment</option>
                <option value="fall-risk">Fall Risk / Gait Analysis</option>
                <option value="vault-subscription">Annual Vault Subscription</option>
                <option value="demo">Demo / General Enquiry</option>
              </select>
              <Input
                placeholder="Expected Monthly Volume (approx.)"
                value={form.volume}
                onChange={(e) => setForm({ ...form, volume: e.target.value })}
                className="rounded-xl bg-secondary"
              />
              <Textarea
                placeholder="Tell us about the file or your question (do not include personal health information)..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="rounded-xl bg-secondary min-h-[100px]"
              />
              <Button type="submit" variant="cta" className="w-full rounded-full" size="lg" disabled={loading}>
                {loading ? "Submitting..." : "Submit Referral Enquiry"}
              </Button>
              <p className="text-xs text-muted-foreground text-center">
                PHIPA notice — do not submit personal health information in this form.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* ───────── SECTION 10: FOOTER CTA BANNER ───────── */}
      <section className="py-16 bg-apex-amber text-apex-amber-foreground">
        <div className="container text-center">
          <h2 className="font-heading font-bold text-2xl md:text-3xl mb-3">
            Ontario's First Biometric Rehabilitation Passport.
          </h2>
          <p className="text-apex-amber-foreground/80 mb-6">Book a demo today — Mississauga & Brampton, Ontario.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" className="rounded-full px-8 bg-apex-navy text-white hover:bg-apex-navy/90">
              <Link href="/book-appointment">Book a Demo</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full px-8 font-semibold border-apex-navy text-apex-navy hover:bg-apex-navy hover:text-white">
              <Link href="tel:6472597137">Call 647-259-7137</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
