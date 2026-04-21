"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const plans = [
  {
    name: "Comfort",
    monthly: 50,
    yearly: 120,
    features: ["Initial Assessment", "2 Sessions/Month", "Basic Exercise Plan", "Phone Support"],
    popular: false,
  },
  {
    name: "Injury Relief",
    monthly: 90,
    yearly: 500,
    features: ["Full Assessment", "4 Sessions/Month", "Custom Rehab Plan", "Priority Booking", "Progress Tracking"],
    popular: true,
  },
  {
    name: "Flexibility",
    monthly: 200,
    yearly: 1000,
    features: ["Comprehensive Assessment", "Unlimited Sessions", "Advanced Treatment", "24/7 Support", "Home Exercises", "Wellness Reports"],
    popular: false,
  },
];

const PricingSection = () => {
  const [yearly, setYearly] = useState(false);

  return (
    <section className="py-20">
      <div className="container">
        <div className="text-center mb-10">
          <span className="text-primary text-sm uppercase tracking-widest font-medium">Pricing</span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mt-3 mb-6">
            Choose Your <span className="text-primary">Plan</span>
          </h2>
          <div className="inline-flex items-center gap-3 bg-secondary rounded-full p-1">
            <button
              onClick={() => setYearly(false)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${!yearly ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}
            >
              Monthly
            </button>
            <button
              onClick={() => setYearly(true)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${yearly ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}
            >
              Yearly
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative bg-card border rounded-2xl p-8 ${plan.popular ? "border-primary shadow-lg shadow-primary/10" : "border-border"}`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-bold px-4 py-1 rounded-full">
                  Most Popular
                </span>
              )}
              <h3 className="font-heading font-semibold text-xl text-foreground mb-2">{plan.name}</h3>
              <div className="mb-6">
                <span className="font-heading font-bold text-4xl text-foreground">${yearly ? plan.yearly : plan.monthly}</span>
                <span className="text-muted-foreground text-sm">/{yearly ? "year" : "month"}</span>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Check className="w-4 h-4 text-primary shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Button asChild className="w-full rounded-full">
                <Link href="/contact">Get Started</Link>
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
