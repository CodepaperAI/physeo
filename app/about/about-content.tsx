"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, Target, Eye, Shield } from "lucide-react";
import PageHeader from "@/components/layout/PageHeader";
import StatsSection from "@/components/home/StatsSection";
import { teamMembers } from "@/data/team";

const values = [
  { icon: Heart, title: "Compassion", desc: "We treat every patient with genuine care and empathy." },
  { icon: Target, title: "Excellence", desc: "We strive for the highest standards in physiotherapy." },
  { icon: Eye, title: "Transparency", desc: "Open communication about your treatment every step." },
  { icon: Shield, title: "Integrity", desc: "Honest assessments and evidence-based treatments." },
];

export default function AboutContent() {
  return (
    <>
      <PageHeader title="About Us" breadcrumbs={[{ label: "Home", to: "/" }, { label: "About Us" }]} />

      <StatsSection />

      <section className="py-20 bg-secondary">
        <div className="container">
          <div className="text-center mb-14">
            <span className="text-primary text-sm uppercase tracking-widest font-medium">Our Values</span>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mt-3">
              What <span className="text-primary">Drives</span> Us
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card border border-border rounded-2xl p-6 text-center hover:border-primary/30 transition-colors"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <v.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-heading font-semibold text-foreground mb-2">{v.title}</h3>
                <p className="text-muted-foreground text-sm">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container">
          <div className="text-center mb-14">
            <span className="text-primary text-sm uppercase tracking-widest font-medium">Our Team</span>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mt-3">
              Meet Our <span className="text-primary">Experts</span>
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {teamMembers.map((member, i) => (
              <motion.div
                key={member.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group"
              >
                <Link href={`/team/${member.slug}`}>
                  <div className="relative rounded-2xl overflow-hidden h-72 mb-4">
                    <img src={member.image} alt={member.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                  </div>
                  <h3 className="font-heading font-semibold text-foreground">{member.name}</h3>
                  <p className="text-primary text-sm">{member.role}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
