"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import PageHeader from "@/components/layout/PageHeader";
import { services } from "@/data/services";
import { useMotionPresets } from "@/lib/motion";

export default function ServicesContent() {
  const { staggerParent, fadeUp, cardHover } = useMotionPresets();

  return (
    <>
      <PageHeader title="Our Services" breadcrumbs={[{ label: "Home", to: "/" }, { label: "Services" }]} />

      <section className="py-20">
        <div className="container">
          <div className="text-center mb-14">
            <span className="text-primary text-sm uppercase tracking-widest font-medium">What We Offer</span>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mt-3 mb-4">
              Comprehensive <span className="text-primary">Care</span> Solutions
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              From injury recovery to preventive wellness, our multidisciplinary team provides personalized treatment plans across {services.length} specialized services.
            </p>
          </div>

          <motion.div
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={staggerParent}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
          >
            {services.map((s) => (
              <motion.div
                key={s.slug}
                variants={fadeUp}
                {...cardHover}
                className="group card-gradient-hover rounded-2xl"
              >
                <Link
                  href={`/services/${s.slug}`}
                  className="block bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-colors"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={s.image}
                      alt={s.title}
                      className="w-full h-full object-cover transition-transform duration-[650ms] ease-out group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-apex-dark/60 to-transparent" />
                  </div>
                  <div className="p-6">
                    <h3 className="font-heading font-semibold text-xl text-foreground mb-2">{s.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4">{s.shortDesc}</p>
                    <span className="inline-flex items-center gap-1 text-primary text-sm font-medium group-hover:gap-2 transition-all">
                      View Details <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>

          <div className="mt-16">
            <h3 className="font-heading font-bold text-2xl text-foreground text-center mb-8">
              Specialized <span className="text-primary">Programs</span>
            </h3>
            <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
              <Link
                href="/services/corporate-ergonomics"
                className="group bg-card border border-border rounded-2xl p-6 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all"
              >
                <h4 className="font-heading font-semibold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
                  Corporate Ergonomics & Workplace Injury Prevention
                </h4>
                <p className="text-muted-foreground text-sm leading-relaxed mb-3">
                  Protect your workforce with ergonomic assessments, injury prevention workshops, and return-to-work rehabilitation programs.
                </p>
                <span className="inline-flex items-center gap-1 text-primary text-sm font-medium group-hover:gap-2 transition-all">
                  Learn More <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
              <Link
                href="/services/senior-care-telerehab"
                className="group bg-card border border-border rounded-2xl p-6 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all"
              >
                <h4 className="font-heading font-semibold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
                  Apex SeniorCare & TeleRehab
                </h4>
                <p className="text-muted-foreground text-sm leading-relaxed mb-3">
                  Specialized senior rehabilitation with virtual TeleRehab — fall prevention, balance training, and chronic pain management from home.
                </p>
                <span className="inline-flex items-center gap-1 text-primary text-sm font-medium group-hover:gap-2 transition-all">
                  Learn More <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container">
          <div className="rounded-2xl border border-yellow-300/50 bg-yellow-50 dark:bg-yellow-950/20 dark:border-yellow-700/30 p-8 md:p-10 text-center">
            <h3 className="font-heading font-semibold text-lg text-foreground mb-3">Insurance & Billing Information</h3>
            <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Most of our treatments are covered by major insurance providers. Direct billing may be available for eligible plans. Please contact the clinic for more information.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
