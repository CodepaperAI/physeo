"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, CalendarCheck, Shield } from "lucide-react";

const WhyUsSection = () => (
  <section className="py-20 section-alt">
    <div className="container">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <span className="text-primary text-sm uppercase tracking-widest font-medium">Why Choose Us</span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mt-3 mb-6">
            Why Our Clinic <span className="text-primary">Stands Out</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-8">
            We believe in a holistic approach to rehabilitation and wellness. Our team combines years of experience with cutting-edge technology to deliver results that matter. Every patient receives individualized attention and care.
          </p>
          <ul className="space-y-3 text-muted-foreground">
            {["Certified and experienced therapists", "State-of-the-art equipment", "Personalized treatment plans", "Flexible scheduling options"].map((item) => (
              <li key={item} className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-primary shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-card border border-border rounded-2xl p-8 md:p-10 text-center"
        >
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
            <CalendarCheck className="w-8 h-8 text-primary" />
          </div>
          <h3 className="font-heading font-bold text-2xl text-foreground mb-3">
            Book Your Appointment Today
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-8 max-w-md mx-auto">
            Take the first step toward a pain-free life. Our team is ready to create a personalized recovery plan tailored to your needs.
          </p>
          <Button asChild size="lg" className="rounded-full px-10 font-semibold">
            <Link href="/book-appointment">
              Book Appointment <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </Button>
          <div className="flex items-center justify-center gap-6 mt-6 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <CalendarCheck className="w-3.5 h-3.5 text-primary" />
              Same-Day Appointments
            </span>
            <span className="flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-primary" />
              Direct Insurance Billing
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default WhyUsSection;
