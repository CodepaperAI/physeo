"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Monitor,
  Users,
  Activity,
  CheckCircle,
  Building2,
  Truck,
  Factory,
  Briefcase,
  HardHat,
  MapPin,
  ClipboardList,
  BarChart3,
  FileText,
  Search,
} from "lucide-react";

const heroCorporate = "/assets/hero-corporate.jpg";
const programErgonomic = "/assets/program-ergonomic-assessment.jpg";
const programWorkshop = "/assets/program-corporate-workshop.jpg";

const corporateServices = [
  { icon: Monitor, title: "Posture & Desk-Work Workshops", description: "Interactive sessions teaching employees proper desk ergonomics, stretch routines, and posture correction techniques to prevent chronic pain." },
  { icon: Search, title: "Ergonomic Workstation Assessments", description: "On-site evaluation of workstations, seating, monitor placement, and equipment to reduce strain and improve comfort." },
  { icon: Activity, title: "Employee Movement Screening", description: "Functional movement assessments that identify musculoskeletal risk factors before they lead to injury or lost productivity." },
  { icon: Users, title: "Return-to-Work Support Programs", description: "Structured rehabilitation plans that help injured employees transition safely back to full duties with reduced re-injury risk." },
  { icon: Building2, title: "Corporate Wellness Programs", description: "Comprehensive wellness initiatives including fitness guidance, injury prevention education, and ongoing employee health monitoring." },
];

const steps = [
  { icon: ClipboardList, title: "Workplace Consultation", description: "We meet with your team to understand workplace demands, injury history, and health goals." },
  { icon: Activity, title: "On-Site Employee Screening", description: "Our clinicians perform movement and posture assessments directly at your workplace." },
  { icon: BarChart3, title: "Data Analysis", description: "We analyze posture, movement patterns, and ergonomic risks to identify key problem areas." },
  { icon: FileText, title: "Report & Recommendations", description: "You receive a comprehensive corporate health report with actionable strategies to reduce injuries." },
];

const industries = [
  { icon: Truck, label: "Logistics" },
  { icon: Building2, label: "Warehousing" },
  { icon: Factory, label: "Manufacturing" },
  { icon: Briefcase, label: "Corporate Offices" },
  { icon: HardHat, label: "Industrial Workplaces" },
];

const serviceAreas = ["Mississauga", "Brampton", "Greater Toronto Area"];

const programs = [
  { tier: "Bronze", name: "Awareness Program", features: ["Workplace injury awareness sessions", "Basic ergonomic guidelines", "Digital resource package"] },
  { tier: "Silver", name: "Prevention Program", features: ["On-site posture workshops", "Workstation assessment for key roles", "Employee movement screening", "Summary report with recommendations"] },
  { tier: "Gold", name: "Corporate Wellness Program", features: ["Full ergonomic assessment", "Movement screening for all employees", "Quarterly wellness workshops", "Detailed corporate health report", "Ongoing consultation support"] },
  { tier: "Platinum", name: "Corporate Rehab Partner", features: ["Everything in Gold", "Dedicated clinic liaison", "Return-to-work program management", "Priority booking for employees", "Annual health strategy review"] },
];

export default function CorporateHealthContent() {
  return (
    <>
      <section className="relative h-[85vh] min-h-[600px] overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroCorporate} alt="Corporate wellness assessment" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[rgba(46,110,190,0.78)] via-[rgba(79,134,217,0.72)] to-[rgba(111,163,232,0.35)]" />
        </div>
        <div className="container relative z-10 h-full flex items-center">
          <div className="max-w-2xl">
            <span className="inline-block text-primary font-medium text-sm uppercase tracking-widest mb-4">Corporate Health Programs</span>
            <h1 className="font-heading font-bold text-5xl md:text-7xl text-white leading-tight whitespace-pre-line mb-4">Workplace Injury Prevention & Corporate Wellness</h1>
            <p className="text-white/70 text-lg mb-8 max-w-lg">Apex Rehab provides workplace ergonomics programs, movement screening, and injury prevention strategies designed to keep employees healthy, productive, and injury-free.</p>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="rounded-full px-8 text-base font-semibold">
                <Link href="/book-appointment">Book Corporate Consultation</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container max-w-5xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-6">The Hidden Cost of Workplace Injuries</h2>
              <p className="text-muted-foreground leading-relaxed mb-8">Many workplace injuries develop gradually due to poor posture, repetitive movements, and improper workstation setup. Early identification of musculoskeletal risks can significantly reduce injuries and improve productivity.</p>
              <div className="space-y-3">
                {["Neck and back pain from prolonged desk work", "Repetitive lifting and strain injuries", "Driver posture problems and discomfort", "Employee absenteeism and lost productivity", "Rising insurance and WSIB costs"].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <span className="text-sm text-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden h-full min-h-[320px]">
              <img src={programErgonomic} alt="Ergonomic workstation assessment" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-secondary">
        <div className="container">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground text-center mb-12">Our Corporate Services</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {corporateServices.map((svc) => (
              <Card key={svc.title} className="border-border hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <svc.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-heading font-semibold text-lg text-foreground mb-2">{svc.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{svc.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container max-w-5xl">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground text-center mb-12">How the Program Works</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="rounded-2xl overflow-hidden h-full min-h-[320px]">
              <img src={programWorkshop} alt="Corporate wellness workshop" className="w-full h-full object-cover" />
            </div>
            <div className="space-y-8">
              {steps.map((step, i) => (
                <div key={step.title} className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center shrink-0">
                    <span className="text-primary-foreground font-bold">{i + 1}</span>
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-foreground mb-1">{step.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-secondary">
        <div className="container">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground text-center mb-12">Industries We Serve</h2>
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {industries.map((ind) => (
              <div key={ind.label} className="flex items-center gap-2 bg-card border border-border rounded-full px-5 py-3">
                <ind.icon className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium text-foreground">{ind.label}</span>
              </div>
            ))}
          </div>
          <h3 className="font-heading font-semibold text-xl text-foreground text-center mb-4">Service Areas</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {serviceAreas.map((area) => (
              <div key={area} className="flex items-center gap-2 text-muted-foreground text-sm">
                <MapPin className="w-4 h-4 text-primary" />
                {area}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground text-center mb-4">Corporate Program Options</h2>
          <p className="text-muted-foreground text-center mb-12">Programs can be customized based on your company's needs.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {programs.map((prog) => (
              <Card key={prog.tier} className="border-border hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary">{prog.tier}</span>
                  <h3 className="font-heading font-semibold text-foreground mt-1 mb-4">{prog.name}</h3>
                  <ul className="space-y-2">
                    {prog.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-primary">
        <div className="container text-center max-w-2xl">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary-foreground mb-6">Support a Healthier Workforce</h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="rounded-full px-8 font-semibold">
              <Link href="/book-appointment">Book Corporate Consultation</Link>
            </Button>
            <Button asChild size="lg" className="rounded-full px-8 font-semibold">
              <Link href="/contact">Contact Apex Rehab</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
