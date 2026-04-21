"use client";

import { motion } from "framer-motion";
import { Activity, Bone, Hand, Leaf, Footprints, Car, AlertTriangle, Monitor, Crosshair, ArrowRight } from "lucide-react";
import Link from "next/link";

const clinicImg = "/assets/clinic-interior.jpg";
const chiroImg = "/assets/chiropractic-care.jpg";

const services = [
  { icon: Activity, label: "Physiotherapy" },
  { icon: Bone, label: "Chiropractic Care" },
  { icon: Hand, label: "Massage Therapy" },
  { icon: Crosshair, label: "Acupuncture" },
  { icon: Leaf, label: "Naturopathic Medicine" },
  { icon: Footprints, label: "Chiropody (Foot Care)" },
  { icon: Car, label: "MVA Rehabilitation" },
  { icon: AlertTriangle, label: "Slip & Fall Rehab" },
  { icon: Monitor, label: "Tele-Rehab Services" },
];

const StatsSection = () => (
  <section className="py-20">
    <div className="container">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div className="relative">
          <div className="grid grid-cols-2 gap-4">
            <img src={clinicImg} alt="Rehabilitation clinic interior" className="rounded-2xl w-full h-64 object-cover" />
            <img src={chiroImg} alt="Chiropractic treatment" className="rounded-2xl w-full h-64 object-cover mt-8" />
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-8 py-4 rounded-2xl font-heading font-bold text-center shadow-lg"
          >
            <span className="text-sm font-medium">Trusted Rehabilitation & Wellness Care</span>
          </motion.div>
        </div>

        <div>
          <span className="text-primary text-sm uppercase tracking-widest font-medium">About Apex Rehab</span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mt-3 mb-6">
            Helping You Recover, Restore Mobility & Live <span className="text-primary">Pain-Free</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-8">
            At Apex Rehab, we provide comprehensive rehabilitation and wellness services designed to help patients recover from injuries, manage pain, and improve mobility. Our experienced team offers physiotherapy, chiropractic care, massage therapy, acupuncture, and other specialized treatments tailored to each patient's needs.
          </p>

          {/* Services Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
            {services.map((service, i) => (
              <motion.div
                key={service.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-3 p-3 bg-card border border-border/50 rounded-xl hover:border-primary/30 hover:shadow-sm transition-all cursor-pointer"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <service.icon className="w-5 h-5 text-primary" />
                </div>
                <span className="font-medium text-foreground text-sm">{service.label}</span>
              </motion.div>
            ))}
          </div>

          <Link
            href="/team"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-xl font-medium hover:bg-primary/90 transition-colors group"
          >
            Meet Our Healthcare Team
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </div>
  </section>
);

export default StatsSection;