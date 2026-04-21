"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle,
  Shield,
  CalendarCheck,
  Heart,
  Video,
  Activity,
  ShieldCheck,
  Footprints,
  Brain,
} from "lucide-react";
import PageHeader from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const programSeniorBalance = "/assets/program-senior-balance.jpg";
const programTelerehab = "/assets/program-telerehab-session.jpg";

const services = [
  { icon: Footprints, title: "Fall Prevention & Balance Training", desc: "Specialized programs combining strength training, balance exercises, and gait analysis to significantly reduce fall risk in seniors." },
  { icon: Heart, title: "Senior Physiotherapy & Rehabilitation", desc: "Gentle, effective physiotherapy programs designed for aging bodies — addressing arthritis, joint replacements, osteoporosis, and mobility decline." },
  { icon: Video, title: "Virtual TeleRehab Sessions", desc: "Secure, HIPAA-compliant video rehabilitation sessions allowing seniors to receive expert physiotherapy guidance from the comfort of home." },
  { icon: Brain, title: "Cognitive & Physical Wellness", desc: "Integrated programs addressing both physical rehabilitation and cognitive wellness through movement-based exercises that support brain health." },
  { icon: Activity, title: "Chronic Pain Management for Seniors", desc: "Multidisciplinary pain management combining physiotherapy, acupuncture, and massage therapy to reduce reliance on medications." },
  { icon: ShieldCheck, title: "Post-Surgical Senior Rehabilitation", desc: "Specialized recovery programs for hip replacements, knee replacements, and other common senior surgeries with progressive mobility restoration." },
];

const fallPreventionSteps = [
  "Comprehensive balance & mobility assessment",
  "Personalized fall risk evaluation",
  "Targeted strength & balance exercise program",
  "Home safety assessment & recommendations",
  "Ongoing progress monitoring & plan adjustments",
];

const faqs = [
  { q: "Is TeleRehab effective for senior patients?", a: "Yes. Research consistently shows that virtual rehabilitation delivers comparable outcomes to in-person care for many conditions common in seniors, including post-surgical recovery, chronic pain management, and balance training. Our therapists use video to guide exercises, correct form, and monitor progress in real time." },
  { q: "What equipment is needed for TeleRehab sessions?", a: "You'll need a smartphone, tablet, or computer with a camera, and a stable internet connection. Our therapists guide sessions using basic household items and may recommend simple equipment like resistance bands or a chair for support. We help with tech setup before your first session." },
  { q: "How does fall prevention physiotherapy work?", a: "Our fall prevention program starts with a comprehensive balance and mobility assessment. Based on the results, we create a personalized exercise program focusing on strength, balance, coordination, and reaction time. We also conduct home safety assessments and recommend modifications to reduce fall hazards." },
  { q: "Do you provide in-home senior physiotherapy?", a: "Our TeleRehab platform brings expert physiotherapy to seniors at home via secure video sessions. For in-clinic visits, we offer accessible facilities and can coordinate transportation assistance. Contact us to discuss the best option for your situation." },
  { q: "Is senior rehabilitation covered by insurance?", a: "Yes, physiotherapy and most rehabilitation services for seniors are covered by OHIP, extended health plans, and many supplemental insurance programs. We offer direct billing and can verify your coverage before your first appointment." },
  { q: "Can seniors with limited mobility participate in TeleRehab?", a: "Absolutely. Our therapists specialize in adapting exercises for all mobility levels. Sessions can be conducted seated or with support, and exercises are progressively modified as strength and confidence improve." },
];

export default function SeniorCareTelerehabContent() {
  return (
    <>
      <PageHeader
        title="Apex SeniorCare & TeleRehab"
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Services", to: "/services" },
          { label: "SeniorCare & TeleRehab" },
        ]}
      />

      <section className="py-20">
        <div className="container max-w-5xl">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
              <h1 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-6">
                Compassionate Senior Rehabilitation & <span className="text-primary">Virtual TeleRehab</span>
              </h1>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Apex SeniorCare combines specialized senior physiotherapy with cutting-edge TeleRehab technology to help older adults maintain mobility, prevent falls, manage chronic pain, and recover from surgery — whether in-clinic or from the comfort of home.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Our experienced team of <Link href="/services/physiotherapy" className="text-primary hover:underline font-medium">physiotherapists</Link>, <Link href="/services/massage-therapy" className="text-primary hover:underline font-medium">massage therapists</Link>, and <Link href="/services/acupuncture" className="text-primary hover:underline font-medium">acupuncture practitioners</Link> work together to create gentle, effective rehabilitation programs tailored to the unique needs of aging bodies. With our <Link href="/services/tele-rehab-services" className="text-primary hover:underline font-medium">Tele-Rehab platform</Link>, expert care is always within reach.
              </p>
              <Button asChild size="lg" className="rounded-full px-10 font-semibold">
                <Link href="/book-appointment">
                  Book a Senior Care Assessment <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </Button>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <div className="bg-card border border-border rounded-2xl p-8">
                <h3 className="font-heading font-semibold text-lg text-foreground mb-4">Why Choose Apex SeniorCare?</h3>
                <div className="space-y-4">
                  {["Specialized senior rehabilitation expertise", "Secure virtual TeleRehab from home", "Evidence-based fall prevention programs", "Gentle, age-appropriate treatment plans", "Multidisciplinary care team approach", "Direct insurance billing & OHIP coverage"].map((item) => (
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
              Our Senior Rehabilitation & <span className="text-primary">TeleRehab Services</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Comprehensive care designed specifically for older adults — combining in-clinic expertise with virtual accessibility to support mobility, independence, and quality of life.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card border border-border rounded-2xl p-6 hover:border-primary/30 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <s.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-heading font-semibold text-foreground mb-2">{s.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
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
                Fall Prevention & <span className="text-primary">Balance Training</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Falls are the leading cause of injury among Canadian seniors. Our evidence-based fall prevention program combines strength training, balance exercises, gait analysis, and home safety assessments to significantly reduce fall risk. Integrated with our <Link href="/services/physiotherapy" className="text-primary hover:underline font-medium">physiotherapy</Link> and <Link href="/services/chiropractic-care" className="text-primary hover:underline font-medium">chiropractic</Link> services for comprehensive care.
              </p>
              <div className="rounded-2xl overflow-hidden mb-6">
                <img src={programSeniorBalance} alt="Senior balance training with physiotherapist" className="w-full h-48 md:h-56 object-cover" />
              </div>
              <div className="space-y-4">
                {fallPreventionSteps.map((step, i) => (
                  <div key={step} className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-sm font-bold shrink-0">
                      {i + 1}
                    </div>
                    <p className="text-muted-foreground pt-1">{step}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
              <h2 className="font-heading font-bold text-2xl text-foreground mb-6">
                Conditions We <span className="text-primary">Specialize In</span>
              </h2>
              <ul className="space-y-3">
                {["Arthritis & joint degeneration", "Post hip & knee replacement recovery", "Osteoporosis-related fractures", "Balance disorders & vertigo", "Chronic lower back pain", "Stroke rehabilitation", "Parkinson's disease mobility support", "Age-related mobility decline"].map((c) => (
                  <li key={c} className="flex items-center gap-3 text-muted-foreground">
                    <div className="w-2 h-2 rounded-full bg-primary shrink-0" />
                    {c}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 section-alt">
        <div className="container max-w-5xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="bg-card border border-border rounded-2xl p-8 md:p-12">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <div className="rounded-2xl overflow-hidden mb-4">
                    <img src={programTelerehab} alt="Senior virtual TeleRehab session" className="w-full h-48 md:h-52 object-cover" />
                  </div>
                  <h2 className="font-heading font-bold text-2xl text-foreground mb-4">
                    TeleRehab: Expert Care <span className="text-primary">From Home</span>
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Our secure, HIPAA-compliant virtual rehabilitation platform brings the expertise of Apex Rehab directly to seniors at home. Guided by experienced physiotherapists via high-quality video, patients receive real-time exercise instruction, form correction, and progress monitoring — eliminating transportation barriers and enabling consistent care.
                  </p>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    TeleRehab is ideal for follow-up care, home exercise program reviews, chronic pain management, and seniors in rural or remote areas. Learn more about our <Link href="/services/tele-rehab-services" className="text-primary hover:underline font-medium">full Tele-Rehab services</Link>.
                  </p>
                  <Button asChild className="rounded-full">
                    <Link href="/services/tele-rehab-services">
                      Learn About TeleRehab <ArrowRight className="w-4 h-4 ml-1" />
                    </Link>
                  </Button>
                </div>
                <div className="space-y-3">
                  {["No transportation needed", "Secure video consultations", "Real-time exercise guidance", "Flexible scheduling options", "Family members can participate", "Tech support included"].map((item) => (
                    <div key={item} className="flex items-center gap-3 bg-primary/5 rounded-lg px-4 py-3">
                      <CheckCircle className="w-4 h-4 text-primary shrink-0" />
                      <span className="text-foreground text-sm font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-16">
        <div className="container max-w-5xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
            <h2 className="font-heading font-bold text-2xl text-foreground">
              Related <span className="text-primary">Services</span>
            </h2>
            <p className="text-muted-foreground mt-2">Our senior care programs integrate with our full range of rehabilitation services.</p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { title: "Physiotherapy", slug: "physiotherapy", desc: "Core rehabilitation for seniors" },
              { title: "Massage Therapy", slug: "massage-therapy", desc: "Gentle tension & pain relief" },
              { title: "Acupuncture", slug: "acupuncture", desc: "Natural pain management" },
              { title: "Chiropody", slug: "chiropody", desc: "Senior foot care & orthotics" },
            ].map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="group bg-card border border-border rounded-xl p-5 hover:border-primary/30 transition-colors">
                <h3 className="font-heading font-semibold text-foreground group-hover:text-primary transition-colors mb-1">{s.title}</h3>
                <p className="text-muted-foreground text-xs">{s.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 section-alt">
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
              Help Your Loved Ones Stay <span className="text-primary">Active & Independent</span>
            </h2>
            <p className="text-white/70 max-w-lg mx-auto mb-8">
              Whether in-clinic or through virtual TeleRehab, our senior rehabilitation programs support mobility, independence, and quality of life. Book a consultation today.
            </p>
            <Button asChild size="lg" className="rounded-full px-10 font-semibold">
              <Link href="/book-appointment">
                Book Senior Care Assessment <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </Button>
            <div className="flex items-center justify-center gap-6 mt-6 text-xs text-white/50">
              <span className="flex items-center gap-1.5">
                <CalendarCheck className="w-3.5 h-3.5 text-primary" />
                In-Clinic & Virtual Options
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
