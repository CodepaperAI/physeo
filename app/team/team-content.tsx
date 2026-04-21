"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import PageHeader from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { teamMembers } from "@/data/team";
import { useMotionPresets } from "@/lib/motion";

export default function TeamContent() {
  const { staggerParent, fadeUp, cardHover } = useMotionPresets();

  return (
    <>
      <PageHeader title="Our Team" breadcrumbs={[{ label: "Home", to: "/" }, { label: "Our Team" }]} />

      <section className="py-20">
        <div className="container">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <span className="text-primary text-sm uppercase tracking-widest font-medium">Our Professionals</span>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mt-3 mb-4">
              Meet the Experts Behind <span className="text-primary">Your Care</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              At Apex Rehab, our team of experienced healthcare professionals is dedicated to your recovery and wellness. Each member brings specialized expertise and a genuine commitment to helping you feel your best.
            </p>
          </div>

          <motion.div
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={staggerParent}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
          >
            {teamMembers.map((member) => (
              <motion.div
                key={member.name}
                variants={fadeUp}
                {...cardHover}
                className="group card-gradient-hover bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/30 transition-colors"
              >
                <div className="relative aspect-[3/4] overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover object-top transition-transform duration-[650ms] ease-out group-hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-heading font-bold text-xl text-foreground">{member.name}</h3>
                  <p className="text-primary text-sm font-medium mb-3">{member.role}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">{member.shortSummary}</p>
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {member.specialties.slice(0, 3).map((s) => (
                      <span key={s} className="px-2.5 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
                        {s}
                      </span>
                    ))}
                    {member.specialties.length > 3 && (
                      <span className="px-2.5 py-1 bg-muted text-muted-foreground text-xs font-medium rounded-full">
                        +{member.specialties.length - 3} more
                      </span>
                    )}
                  </div>
                  <Button size="sm" className="rounded-full" asChild>
                    <Link href={`/team/${member.slug}`}>View Profile</Link>
                  </Button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}
