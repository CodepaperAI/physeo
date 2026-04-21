"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { useMotionPresets } from "@/lib/motion";

const testimonials = [
  { name: "Sarah Johnson", treatment: "Shoulder Recovery", text: "After months of shoulder pain, the team at Apex Rehab had me feeling better in just a few weeks. Their personalized approach made all the difference.", rating: 5 },
  { name: "Michael Chen", treatment: "Back Pain Relief", text: "I was skeptical at first, but the results speak for themselves. My chronic back pain is finally manageable thanks to their expert care.", rating: 5 },
  { name: "Emily Roberts", treatment: "Sports Injury", text: "As an athlete, getting back on the field was my priority. Apex Rehab helped me recover faster than I ever expected. Truly exceptional service.", rating: 5 },
  { name: "David Thompson", treatment: "Knee Rehabilitation", text: "Post-surgery rehab was daunting, but the therapists at Apex Rehab guided me every step of the way. I'm walking pain-free again!", rating: 5 },
];

const TestimonialsSection = () => {
  const [current, setCurrent] = useState(0);
  const visible = testimonials.slice(current, current + 2).length < 2 ? [testimonials[current], testimonials[0]] : testimonials.slice(current, current + 2);
  const { reduce, buttonPress } = useMotionPresets();

  return (
    <section className="py-20 section-alt">
      <div className="container">
        <div className="flex items-end justify-between mb-10">
          <div>
            <span className="text-primary text-sm uppercase tracking-widest font-medium">Testimonials</span>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mt-3">
              What Our <span className="text-primary">Patients</span> Say
            </h2>
          </div>
          <div className="flex gap-2">
            <motion.button
              {...buttonPress}
              onClick={() => setCurrent((p) => (p - 1 + testimonials.length) % testimonials.length)}
              aria-label="Previous testimonial"
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </motion.button>
            <motion.button
              {...buttonPress}
              onClick={() => setCurrent((p) => (p + 1) % testimonials.length)}
              aria-label="Next testimonial"
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={`slide-${current}`}
              className="contents"
              initial="hidden"
              animate="show"
              exit="exit"
              variants={
                reduce
                  ? { hidden: { opacity: 0 }, show: { opacity: 1 }, exit: { opacity: 0 } }
                  : {
                      hidden: {},
                      show: { transition: { staggerChildren: 0.08 } },
                      exit: { transition: { staggerChildren: 0.04, staggerDirection: -1 } },
                    }
              }
            >
              {visible.map((t, i) => (
                <motion.div
                  key={`${current}-${i}`}
                  variants={
                    reduce
                      ? { hidden: { opacity: 0 }, show: { opacity: 1 }, exit: { opacity: 0 } }
                      : {
                          hidden: { opacity: 0, y: 24 },
                          show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 220, damping: 26 } },
                          exit: { opacity: 0, y: -16, transition: { duration: 0.2, ease: "easeIn" } },
                        }
                  }
                  className="bg-card border border-border rounded-2xl p-8"
                >
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} className="w-4 h-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-muted-foreground leading-relaxed mb-6 italic">"{t.text}"</p>
                  <div>
                    <h4 className="font-heading font-semibold text-foreground">{t.name}</h4>
                    <p className="text-primary text-sm">{t.treatment}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
