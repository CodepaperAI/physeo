"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle } from "lucide-react";
import PageHeader from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import type { TeamMember } from "@/data/team";

export default function TeamMemberContent({ member }: { member: TeamMember }) {
  return (
    <>
      <PageHeader
        title={member.name}
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Our Team", to: "/team" },
          { label: member.name },
        ]}
      />

      <section className="py-20">
        <div className="container max-w-5xl">
          <Link
            href="/team"
            className="inline-flex items-center gap-2 text-primary hover:underline text-sm font-medium mb-10"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Team
          </Link>

          <div className="grid md:grid-cols-5 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="md:col-span-2"
            >
              <div className="rounded-2xl overflow-hidden border border-border">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full aspect-[3/4] object-cover object-top"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="md:col-span-3"
            >
              <span className="text-primary text-sm uppercase tracking-widest font-medium">
                {member.role}
              </span>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mt-2 mb-4">
                {member.name}
              </h2>
              <p className="text-muted-foreground leading-relaxed text-lg mb-8">
                {member.shortSummary}
              </p>

              <div className="mb-8">
                <h3 className="font-heading font-semibold text-xl text-foreground mb-4">
                  Areas of Expertise
                </h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {member.specialties.map((s) => (
                    <div key={s} className="flex items-center gap-2.5 text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-primary shrink-0" />
                      <span className="text-sm">{s}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-10">
                <h3 className="font-heading font-semibold text-xl text-foreground mb-4">
                  About {member.name.split(" ")[0]}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {member.detailedProfile}
                </p>
              </div>

              <Button size="lg" className="rounded-full" asChild>
                <Link href={member.ctaLink}>{member.ctaLabel}</Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
