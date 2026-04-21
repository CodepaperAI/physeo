"use client";

import { motion } from "framer-motion";
import { CalendarCheck, Stethoscope, ClipboardList, HeartPulse, Activity, BadgeCheck } from "lucide-react";

const recoveryCenter = "/assets/recovery-center.jpg";

const steps = [
  { icon: CalendarCheck, title: "Book Visit", num: "01" },
  { icon: Stethoscope, title: "Consultation", num: "02" },
  { icon: ClipboardList, title: "Checkup", num: "03" },
  { icon: HeartPulse, title: "Care Plan", num: "04" },
  { icon: Activity, title: "Therapy", num: "05" },
  { icon: BadgeCheck, title: "Recovery", num: "06" },
];

const RecoverySteps = () => (
  <section className="py-20">
    <div className="container">
      <div className="text-center mb-14">
        <span className="text-primary text-sm uppercase tracking-widest font-medium">Our Process</span>
        <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mt-3">
          Your Path to <span className="text-primary">Recovery</span>
        </h2>
      </div>

      <div className="grid lg:grid-cols-3 gap-8 items-center">
        <div className="space-y-6">
          {steps.slice(0, 3).map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="flex items-center gap-4 bg-card border border-border rounded-2xl p-5 hover:border-primary/30 transition-colors cursor-pointer"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <step.icon className="w-6 h-6 text-primary" />
              </div>
              <div>
                <span className="text-primary text-xs font-bold">STEP {step.num}</span>
                <h4 className="font-heading font-semibold text-foreground">{step.title}</h4>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="hidden lg:block">
          <img src={recoveryCenter} alt="Recovery" className="rounded-3xl w-full h-[400px] object-cover" />
        </div>

        <div className="space-y-6">
          {steps.slice(3).map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="flex items-center gap-4 bg-card border border-border rounded-2xl p-5 hover:border-primary/30 transition-colors cursor-pointer"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <step.icon className="w-6 h-6 text-primary" />
              </div>
              <div>
                <span className="text-primary text-xs font-bold">STEP {step.num}</span>
                <h4 className="font-heading font-semibold text-foreground">{step.title}</h4>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default RecoverySteps;
