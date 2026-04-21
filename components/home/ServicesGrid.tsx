"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/data/services";
import { useMotionPresets } from "@/lib/motion";

const ServicesGrid = () => {
  const { staggerParent, fadeUp, cardHover } = useMotionPresets();

  return (
    <section className="py-20">
      <div className="container">
        <div className="text-center mb-14">
          <span className="text-primary text-sm uppercase tracking-widest font-medium">What We Offer</span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mt-3">
            Our Professional <span className="text-primary">Services</span>
          </h2>
        </div>
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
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
                className="block bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-colors cursor-pointer"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={s.image}
                    alt={s.title}
                    className="w-full h-full object-cover transition-transform duration-[650ms] ease-out group-hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-heading font-semibold text-lg text-foreground mb-2">{s.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{s.shortDesc}</p>
                  <span className="inline-flex items-center gap-1 text-primary text-sm font-medium group-hover:gap-2 transition-all">
                    Learn More <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesGrid;
