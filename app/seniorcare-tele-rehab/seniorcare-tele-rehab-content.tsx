"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Home,
  Video,
  Activity,
  Heart,
  Shield,
  Dumbbell,
  CheckCircle,
  Users,
  Eye,
  Footprints,
  MonitorSmartphone,
  Bone,
  Hand,
  Sparkles,
  ArrowRight,
  CalendarCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const heroSeniorcare = "/assets/hero-seniorcare.jpg";
const programSeniorHomeRehab = "/assets/program-senior-home-rehab.jpg";
const programTelerehab = "/assets/program-telerehab-session.jpg";
const programActiveAging = "/assets/program-active-aging.jpg";
const programSeniorBalance = "/assets/program-senior-balance.jpg";

const programs = [
  {
    title: "In-Home Rehabilitation Services",
    subtitle: "Expert physiotherapy and rehab delivered in the comfort of your home — no travel required.",
    image: programSeniorHomeRehab,
    imageAlt: "In-home senior rehabilitation session",
    cta: "Book Home Visit Consultation",
    features: [
      { icon: Activity, label: "Physiotherapy at Home" },
      { icon: Bone, label: "Chiropractic Care" },
      { icon: Hand, label: "Therapeutic Massage" },
      { icon: Heart, label: "Post-Surgical Rehab" },
      { icon: Shield, label: "Pain Management" },
      { icon: Dumbbell, label: "Mobility Training" },
    ],
    description:
      "Our in-home rehabilitation team brings evidence-based physiotherapy treatments, gentle chiropractic care, therapeutic massage, and structured post-surgical recovery programs directly to seniors and individuals with limited mobility. Personalized care plans address injury recovery, chronic pain, and mobility improvement — all without leaving home.",
  },
  {
    title: "TeleRehab Virtual Care",
    subtitle: "Secure video rehabilitation connecting you with experienced therapists from anywhere.",
    image: programTelerehab,
    imageAlt: "Virtual TeleRehab session with senior patient",
    cta: "Schedule TeleRehab Session",
    features: [
      { icon: MonitorSmartphone, label: "Virtual Consultations" },
      { icon: Activity, label: "Guided Exercises" },
      { icon: Eye, label: "Posture Coaching" },
      { icon: Footprints, label: "Mobility Training" },
      { icon: CheckCircle, label: "Follow-Up Sessions" },
    ],
    description:
      "Our virtual rehabilitation platform connects you with experienced therapists from the comfort of your home — no travel, no waiting rooms. Receive real-time exercise instruction, form correction, and progress monitoring through secure video consultations. Ideal for follow-up care, home exercise reviews, chronic pain management, and seniors in rural or remote areas.",
  },
  {
    title: "Active Aging Program (50+)",
    subtitle: "Stay active, prevent mobility decline, and support long-term independence through targeted wellness.",
    image: programActiveAging,
    imageAlt: "Active aging exercise group for seniors",
    cta: "Book Active Aging Assessment",
    features: [
      { icon: Eye, label: "Posture Screening" },
      { icon: Footprints, label: "Balance Training" },
      { icon: Sparkles, label: "Flexibility Exercises" },
      { icon: MonitorSmartphone, label: "Ergonomic Education" },
      { icon: Bone, label: "Spine Health" },
    ],
    description:
      "Programs designed for adults 50+ to keep them active, prevent mobility decline, and support long-term independence through targeted assessments, exercise programs, and ongoing education. Our multidisciplinary team creates personalized wellness plans that address balance, flexibility, posture, and overall musculoskeletal health.",
  },
  {
    title: "Fall Prevention Program",
    subtitle: "Comprehensive assessment and strength training to reduce fall risk and build confidence.",
    image: programSeniorBalance,
    imageAlt: "Senior fall prevention balance training",
    cta: "Schedule Fall Risk Assessment",
    features: [
      { icon: Shield, label: "Fall Risk Assessment" },
      { icon: Footprints, label: "Balance Testing" },
      { icon: Activity, label: "Gait Analysis" },
      { icon: Home, label: "Home Safety Evaluation" },
      { icon: Dumbbell, label: "Strength Training" },
    ],
    description:
      "Falls are a major cause of injury among seniors. Our comprehensive fall prevention program identifies risk factors through detailed balance and mobility assessments, then builds targeted strength and stability programs to prevent falls before they happen. Includes home safety evaluations and ongoing progress monitoring.",
  },
];

const partnerTypes = ["Retirement homes", "Assisted living facilities", "Senior communities", "Long-term care residences"];

const partnerServices = ["Mobility clinics", "Fall-risk screening", "Group exercise sessions", "TeleRehab monitoring"];

const sectionBgs = ["", "bg-secondary", "bg-primary/5", "bg-secondary"];

export default function SeniorcareTeleRehabContent() {
  return (
    <>
      <section className="relative h-[85vh] min-h-[600px] overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroSeniorcare} alt="Senior rehabilitation care at home" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[rgba(46,110,190,0.78)] via-[rgba(79,134,217,0.72)] to-[rgba(111,163,232,0.35)]" />
        </div>
        <div className="container relative z-10 h-full flex items-center">
          <div className="max-w-2xl">
            <span className="inline-block text-primary font-medium text-sm uppercase tracking-widest mb-4">SeniorCare & TeleRehab</span>
            <h1 className="font-heading font-bold text-5xl md:text-7xl text-white leading-tight whitespace-pre-line mb-4">Rehabilitation Care in the Comfort of Your Home</h1>
            <p className="text-white/70 text-lg mb-8 max-w-lg">Our SeniorCare and TeleRehab programs deliver physiotherapy, chiropractic care, and mobility support directly to seniors and individuals with limited mobility.</p>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="rounded-full px-8 text-base font-semibold">
                <Link href="/book-appointment">Book Home Visit</Link>
              </Button>
              <Button asChild size="lg" className="rounded-full px-8 text-base font-semibold">
                <Link href="/book-appointment">Start TeleRehab Session</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container max-w-5xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-6">Bringing Rehabilitation to You</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Aging, surgery, and mobility challenges can make traveling to clinics difficult. For many patients, getting to an appointment is the biggest barrier to recovery.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                The Apex SeniorCare &amp; TeleRehab Division provides rehabilitation services through home visits and virtual care programs to help patients maintain independence and mobility — on their own terms.
              </p>
            </div>
            <div className="rounded-2xl overflow-hidden">
              <img src={programSeniorHomeRehab} alt="In-home senior rehabilitation" className="w-full h-64 md:h-80 object-cover" />
            </div>
          </div>
        </div>
      </section>

      {programs.map((program, index) => {
        const imageLeft = index % 2 === 0;
        return (
          <section key={program.title} className={`py-20 ${sectionBgs[index] || ""}`}>
            <div className="container max-w-6xl">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="bg-card border border-border rounded-2xl shadow-lg overflow-hidden"
              >
                <div className={`grid lg:grid-cols-2 gap-0 ${!imageLeft ? "lg:[direction:rtl]" : ""}`}>
                  <div className="relative overflow-hidden lg:[direction:ltr]">
                    <img
                      src={program.image}
                      alt={program.imageAlt}
                      className="w-full h-72 lg:h-full lg:min-h-[480px] object-cover"
                    />
                  </div>

                  <div className="p-8 md:p-10 lg:p-12 flex flex-col justify-center lg:[direction:ltr]">
                    <h2 className="font-heading font-bold text-2xl md:text-3xl text-foreground mb-2">{program.title}</h2>
                    <p className="text-primary font-medium text-sm mb-5">{program.subtitle}</p>
                    <p className="text-muted-foreground leading-relaxed mb-6">{program.description}</p>

                    <div className="flex flex-wrap gap-2 mb-8">
                      {program.features.map((feat) => (
                        <Badge
                          key={feat.label}
                          variant="secondary"
                          className="px-3.5 py-1.5 text-xs font-medium gap-1.5 hover:bg-primary/10 hover:text-primary transition-colors cursor-default"
                        >
                          <feat.icon className="w-3.5 h-3.5" />
                          {feat.label}
                        </Badge>
                      ))}
                    </div>

                    <div>
                      <Button asChild className="rounded-full px-8 font-semibold">
                        <Link href="/book-appointment">
                          {program.cta} <ArrowRight className="w-4 h-4 ml-1" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>
        );
      })}

      <section className="py-20">
        <div className="container">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground text-center mb-4">Retirement Home Partnerships</h2>
          <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-12 leading-relaxed">
            We partner with retirement homes, assisted living facilities, senior communities, and long-term care residences to deliver consistent rehabilitation support.
          </p>
          <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            <div className="bg-card border border-border rounded-2xl p-8 shadow-sm">
              <h3 className="font-heading font-semibold text-lg text-foreground mb-4 flex items-center gap-2">
                <Users className="w-5 h-5 text-primary" /> Partner Types
              </h3>
              <ul className="space-y-3">
                {partnerTypes.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-foreground text-sm">
                    <CheckCircle className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-card border border-border rounded-2xl p-8 shadow-sm">
              <h3 className="font-heading font-semibold text-lg text-foreground mb-4 flex items-center gap-2">
                <Eye className="w-5 h-5 text-primary" /> Services Provided
              </h3>
              <ul className="space-y-3">
                {partnerServices.map((s) => (
                  <li key={s} className="flex items-start gap-3 text-foreground text-sm">
                    <CheckCircle className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-[hsl(var(--apex-dark))] rounded-2xl p-10 md:p-14 text-center"
          >
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-white mb-4">
              Help Your Loved Ones Stay <span className="text-primary">Active & Independent</span>
            </h2>
            <p className="text-white/70 max-w-lg mx-auto mb-8">
              Whether in-clinic, at home, or through virtual TeleRehab, our senior rehabilitation programs support mobility, independence, and quality of life. Book a consultation today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="rounded-full px-10 font-semibold">
                <Link href="/book-appointment">
                  Book Senior Care Assessment <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </Button>
              <Button asChild size="lg" className="rounded-full px-10 font-semibold">
                <Link href="/contact">Contact Apex Rehab</Link>
              </Button>
            </div>
            <div className="flex items-center justify-center gap-6 mt-6 text-xs text-white/50">
              <span className="flex items-center gap-1.5">
                <CalendarCheck className="w-3.5 h-3.5 text-primary" />
                In-Clinic, Home & Virtual Options
              </span>
              <span className="flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-primary" />
                OHIP & Insurance Accepted
              </span>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
