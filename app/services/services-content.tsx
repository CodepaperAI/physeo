"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import PageHeader from "@/components/layout/PageHeader";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { services, serviceCategories, type ServiceCategory } from "@/data/services";
import { useMotionPresets } from "@/lib/motion";

function ServiceCard({ s }: { s: (typeof services)[number] }) {
  const { fadeUp, cardHover } = useMotionPresets();
  return (
    <motion.div
      variants={fadeUp}
      {...cardHover}
      className="group card-gradient-hover rounded-2xl"
    >
      <Link
        href={`/services/${s.slug}`}
        className="block bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-colors h-full"
      >
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={s.image}
            alt={s.title}
            className="w-full h-full object-cover transition-transform duration-[650ms] ease-out group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-apex-navy/60 to-transparent" />
          {s.category === "biometric" && (
            <span className="absolute top-3 left-3 inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-apex-amber-foreground bg-apex-amber px-2.5 py-1 rounded-full">
              <Sparkles className="w-3 h-3" /> Vault
            </span>
          )}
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
  );
}

export default function ServicesContent() {
  const { staggerParent } = useMotionPresets();

  const countsByCategory = services.reduce<Record<ServiceCategory, number>>(
    (acc, s) => {
      acc[s.category] = (acc[s.category] ?? 0) + 1;
      return acc;
    },
    { clinical: 0, biometric: 0, "insurance-legal": 0, corporate: 0, senior: 0 },
  );

  // Only show tabs for categories that have at least one service
  const activeCategories = serviceCategories.filter((c) => countsByCategory[c.id] > 0);
  const defaultTab = activeCategories[0]?.id ?? "clinical";

  return (
    <>
      <PageHeader
        title="Our Services"
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "Services" }]}
      />

      <section className="py-20">
        <div className="container">
          <div className="text-center mb-12 max-w-2xl mx-auto">
            <span className="text-primary text-sm uppercase tracking-widest font-medium">
              What We Offer
            </span>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mt-3 mb-4">
              Comprehensive <span className="text-primary">Care</span> Solutions
            </h2>
            <p className="text-muted-foreground">
              From hands-on therapy to biometric assessment, our multidisciplinary team delivers {services.length} services across {activeCategories.length} categories — every result archived in the Apex Vault Passport.
            </p>
          </div>

          <Tabs defaultValue={defaultTab} className="w-full">
            <TabsList className="flex flex-wrap justify-center h-auto gap-1 bg-secondary/60 p-1 mx-auto mb-10">
              {activeCategories.map((c) => (
                <TabsTrigger
                  key={c.id}
                  value={c.id}
                  className="px-4 py-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  {c.label}
                  <span className="ml-2 text-xs opacity-70">{countsByCategory[c.id]}</span>
                </TabsTrigger>
              ))}
            </TabsList>

            {activeCategories.map((c) => {
              const items = services.filter((s) => s.category === c.id);
              return (
                <TabsContent key={c.id} value={c.id} className="mt-0">
                  <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-10">
                    {c.description}
                  </p>
                  <motion.div
                    className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
                    variants={staggerParent}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-80px" }}
                  >
                    {items.map((s) => (
                      <ServiceCard key={s.slug} s={s} />
                    ))}
                  </motion.div>
                </TabsContent>
              );
            })}
          </Tabs>

          <div className="mt-20">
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

      <section className="py-12 bg-apex-navy">
        <div className="container text-center">
          <h3 className="font-heading font-bold text-2xl md:text-3xl text-white mb-3">
            Every assessment lives in the <span className="text-apex-amber">Apex Vault Passport</span>
          </h3>
          <p className="text-white/75 max-w-2xl mx-auto mb-6">
            Your biometric results — strength, movement, autonomic, gait — are archived as a longitudinal health record so every future test compares directly against your history.
          </p>
          <Link
            href="/apex-vault"
            className="inline-flex items-center gap-2 bg-apex-amber text-apex-amber-foreground font-semibold rounded-full px-6 py-3 hover:bg-apex-amber/90 transition-colors"
          >
            Explore the Apex Vault <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <section className="py-12">
        <div className="container">
          <div className="rounded-2xl border border-yellow-300/50 bg-yellow-50 dark:bg-yellow-950/20 dark:border-yellow-700/30 p-8 md:p-10 text-center">
            <h3 className="font-heading font-semibold text-lg text-foreground mb-3">Insurance & Billing Information</h3>
            <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Most of our treatments are covered by major insurance providers. Direct billing may be available for eligible plans. WSIB, MVA, and medico-legal files are invoiced directly. Please contact the clinic for more information.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
