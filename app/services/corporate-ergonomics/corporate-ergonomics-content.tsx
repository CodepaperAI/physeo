"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle,
  Shield,
  CalendarCheck,
  Building2,
  Monitor,
  Users,
  Target,
  HeartPulse,
  Lightbulb,
} from "lucide-react";
import PageHeader from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const programErgonomic = "/assets/program-ergonomic-assessment.jpg";
const programWorkshop = "/assets/program-corporate-workshop.jpg";

const benefits = [
  { icon: Monitor, title: "Ergonomic Workstation Assessments", desc: "Comprehensive evaluation of desk setup, monitor placement, chair positioning, and equipment to reduce strain and prevent repetitive stress injuries." },
  { icon: Users, title: "On-Site Injury Prevention Workshops", desc: "Interactive sessions teaching proper lifting techniques, posture correction, and stretching routines tailored to your workforce." },
  { icon: Target, title: "Return-to-Work Rehabilitation Programs", desc: "Structured physiotherapy and rehabilitation plans to safely reintegrate injured employees back into the workplace." },
  { icon: HeartPulse, title: "Workplace Wellness Programs", desc: "Ongoing wellness initiatives including movement breaks, stress management, and musculoskeletal health screenings for employees." },
  { icon: Lightbulb, title: "Custom Ergonomic Solutions", desc: "Personalized recommendations for ergonomic equipment, workspace modifications, and workflow adjustments to optimize employee health." },
  { icon: Building2, title: "Corporate Health Consulting", desc: "Strategic health and safety consulting to help organizations reduce workplace injury rates and associated costs." },
];

const conditions = [
  "Repetitive strain injuries (RSI)",
  "Carpal tunnel syndrome",
  "Chronic back & neck pain from desk work",
  "Shoulder impingement from poor posture",
  "Tension headaches & migraines",
  "Sciatica from prolonged sitting",
  "Tennis elbow & golfer's elbow",
  "Workplace-related musculoskeletal disorders",
];

const faqs = [
  { q: "What industries benefit from corporate ergonomics programs?", a: "All industries benefit — from office-based companies and tech firms to warehousing, manufacturing, and healthcare facilities. Any workplace where employees perform repetitive tasks, sit for extended periods, or engage in physical labour can reduce injury rates with proper ergonomic interventions." },
  { q: "How does a workplace ergonomic assessment work?", a: "Our certified ergonomic specialists visit your workplace to evaluate individual workstations, observe employee postures and movement patterns, and assess equipment. A detailed report with actionable recommendations is provided, along with follow-up support for implementation." },
  { q: "Can workplace injury prevention reduce our company's costs?", a: "Absolutely. Studies show that ergonomic programs reduce workplace injury claims by up to 60%, decrease absenteeism, and improve employee productivity. The return on investment for ergonomic interventions typically exceeds 3:1." },
  { q: "Do you offer virtual ergonomic assessments for remote workers?", a: "Yes. Through our Tele-Rehab platform, we conduct virtual workstation assessments for remote employees, providing real-time guidance on optimizing home office setups to prevent injury." },
  { q: "How often should workplace ergonomic reviews be conducted?", a: "We recommend annual ergonomic reviews for all employees, with immediate assessments for any employee reporting discomfort or after workstation changes. New employees should receive an ergonomic orientation within their first week." },
];

export default function CorporateErgonomicsContent() {
  return (
    <>
      <PageHeader
        title="Corporate Ergonomics & Workplace Injury Prevention"
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Services", to: "/services" },
          { label: "Corporate Ergonomics" },
        ]}
      />

      <section className="py-20">
        <div className="container max-w-5xl">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
              <h1 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-6">
                Prevent Workplace Injuries with Expert <span className="text-primary">Ergonomic Solutions</span>
              </h1>
              <p className="text-muted-foreground leading-relaxed mb-6">
                At Apex Rehab, our Corporate Ergonomics & Workplace Injury Prevention program helps businesses protect their most valuable asset — their employees. From office workstation assessments to on-site rehabilitation and injury prevention workshops, we deliver evidence-based solutions that reduce workplace injuries, lower costs, and boost productivity.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Whether your team works at desks, in warehouses, or remotely from home, our certified physiotherapists and ergonomic specialists design customized programs that address your unique workplace challenges. We combine <Link href="/services/physiotherapy" className="text-primary hover:underline font-medium">physiotherapy</Link>, <Link href="/services/chiropractic-care" className="text-primary hover:underline font-medium">chiropractic care</Link>, and ergonomic science to create healthier, safer workplaces.
              </p>
              <Button asChild size="lg" className="rounded-full px-10 font-semibold">
                <Link href="/contact">
                  Schedule a Consultation <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </Button>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <div className="rounded-2xl overflow-hidden mb-6">
                <img src={programErgonomic} alt="Ergonomic workstation assessment" className="w-full h-64 object-cover" />
              </div>
              <div className="bg-card border border-border rounded-2xl p-8">
                <h3 className="font-heading font-semibold text-lg text-foreground mb-4">Why Invest in Workplace Ergonomics?</h3>
                <div className="space-y-4">
                  {["Reduce workplace injury claims by up to 60%", "Decrease employee absenteeism & turnover", "Improve productivity & employee satisfaction", "Meet WSIB & occupational health compliance", "Lower long-term healthcare costs"].map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-muted-foreground text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 section-alt">
        <div className="container max-w-5xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-foreground mb-4">
              Our Corporate <span className="text-primary">Ergonomic Services</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Comprehensive workplace health solutions designed to prevent injuries, support rehabilitation, and create sustainable ergonomic practices across your organization.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((b, i) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card border border-border rounded-2xl p-6 hover:border-primary/30 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <b.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-heading font-semibold text-foreground mb-2">{b.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{b.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container max-w-5xl">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <h2 className="font-heading font-bold text-2xl text-foreground mb-6">
                Workplace Injuries & Conditions <span className="text-primary">We Address</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Our multidisciplinary team treats a wide range of workplace-related musculoskeletal conditions through targeted <Link href="/services/physiotherapy" className="text-primary hover:underline font-medium">physiotherapy</Link>, <Link href="/services/massage-therapy" className="text-primary hover:underline font-medium">massage therapy</Link>, and <Link href="/services/acupuncture" className="text-primary hover:underline font-medium">acupuncture</Link> treatments.
              </p>
              <ul className="space-y-3">
                {conditions.map((c) => (
                  <li key={c} className="flex items-center gap-3 text-muted-foreground">
                    <div className="w-2 h-2 rounded-full bg-primary shrink-0" />
                    {c}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
              <div className="rounded-2xl overflow-hidden mb-6">
                <img src={programWorkshop} alt="Corporate wellness workshop" className="w-full h-52 object-cover" />
              </div>
              <h2 className="font-heading font-bold text-2xl text-foreground mb-6">
                Our <span className="text-primary">Process</span>
              </h2>
              <div className="space-y-4">
                {["Initial workplace assessment & risk analysis", "Custom ergonomic improvement plan", "On-site or virtual workshops & training", "Individual employee assessments & treatment", "Ongoing monitoring & program optimization"].map((step, i) => (
                  <div key={step} className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-sm font-bold shrink-0">
                      {i + 1}
                    </div>
                    <p className="text-muted-foreground pt-1">{step}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 section-alt">
        <div className="container max-w-5xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
            <h2 className="font-heading font-bold text-2xl text-foreground">
              Related <span className="text-primary">Rehabilitation Services</span>
            </h2>
            <p className="text-muted-foreground mt-2">Our corporate programs integrate seamlessly with our clinical rehabilitation services.</p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { title: "Physiotherapy", slug: "physiotherapy", desc: "Evidence-based treatment for workplace injuries" },
              { title: "Chiropractic Care", slug: "chiropractic-care", desc: "Spinal alignment for desk-related pain" },
              { title: "Massage Therapy", slug: "massage-therapy", desc: "Tension relief for overworked muscles" },
              { title: "Tele-Rehab", slug: "tele-rehab-services", desc: "Virtual sessions for remote employees" },
            ].map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="group bg-card border border-border rounded-xl p-5 hover:border-primary/30 transition-colors">
                <h3 className="font-heading font-semibold text-foreground group-hover:text-primary transition-colors mb-1">{s.title}</h3>
                <p className="text-muted-foreground text-xs">{s.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="font-heading font-bold text-2xl text-foreground mb-8 text-center">
              Frequently Asked <span className="text-primary">Questions</span>
            </h2>
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((faq, i) => (
                <AccordionItem key={i} value={`faq-${i}`} className="bg-card border border-border rounded-xl px-6 data-[state=open]:border-primary/30">
                  <AccordionTrigger className="font-heading font-semibold text-foreground text-left hover:no-underline py-5">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </section>

      <section className="py-16">
        <div className="container max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-apex-dark rounded-2xl p-10 md:p-14 text-center"
          >
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-white mb-4">
              Protect Your Workforce with <span className="text-primary">Apex Rehab</span>
            </h2>
            <p className="text-white/70 max-w-lg mx-auto mb-8">
              Reduce workplace injuries, lower costs, and boost employee well-being with our corporate ergonomics and rehabilitation programs. Contact us for a free consultation.
            </p>
            <Button asChild size="lg" className="rounded-full px-10 font-semibold">
              <Link href="/contact">
                Get a Free Consultation <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </Button>
            <div className="flex items-center justify-center gap-6 mt-6 text-xs text-white/50">
              <span className="flex items-center gap-1.5">
                <CalendarCheck className="w-3.5 h-3.5 text-primary" />
                On-Site & Virtual Options
              </span>
              <span className="flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-primary" />
                WSIB Compliant Programs
              </span>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
