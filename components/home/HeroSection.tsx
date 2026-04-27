"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";

const hero1 = "/assets/hero-1.jpg";
const hero2 = "/assets/hero-2.jpg";

const slides = [
  {
    image: hero1,
    subtitle: "Welcome to Apex Rehab",
    title: "Expert Care for\nYour Recovery",
    description: "Professional physiotherapy services designed to help you recover faster, move better, and live pain-free.",
  },
  {
    image: hero2,
    subtitle: "Modern Facilities",
    title: "State-of-the-Art\nTreatment Center",
    description: "Our clinic features the latest equipment and techniques for comprehensive rehabilitation care.",
  },
  {
    image: hero1,
    subtitle: "Personalized Plans",
    title: "Tailored Therapy\nFor Every Patient",
    description: "Every treatment plan is customized to your specific needs, ensuring optimal results and faster recovery.",
  },
];

const HeroSection = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent((p) => (p + 1) % slides.length), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-[85vh] min-h-[600px] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
          className="absolute inset-0"
        >
          <Image
            src={slides[current].image}
            alt=""
            fill
            priority={current === 0}
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/25 to-transparent" />
        </motion.div>
      </AnimatePresence>

      <div className="container relative z-10 h-full flex items-center">
        <motion.div
          key={current}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-2xl"
        >
          <span className="inline-block text-primary font-medium text-sm uppercase tracking-widest mb-4">
            {slides[current].subtitle}
          </span>
          <h1 className="font-heading font-bold text-5xl md:text-7xl text-white leading-tight whitespace-pre-line mb-4">
            {slides[current].title}
          </h1>
          <div className="flex items-center gap-3 mb-6">
            <div className="flex items-center gap-1">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="#4285F4">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              <span className="text-sm font-semibold text-white/90">Google</span>
            </div>
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-4 h-4 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-sm font-medium text-white/60">4.9 (127 reviews)</span>
          </div>
          <p className="text-white/70 text-lg mb-8 max-w-lg">
            {slides[current].description}
          </p>
          <div className="flex flex-wrap gap-4">
            <Button asChild size="lg" variant="cta" className="rounded-full px-8 text-base">
              <Link href="/book-appointment">Book Appointment</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full px-8 text-base font-semibold bg-white/10 border-white/30 text-white hover:bg-white hover:text-foreground">
              <Link href="/services">Our Services</Link>
            </Button>
          </div>
          <div className="flex flex-wrap items-center gap-6 mt-10 text-sm font-medium text-white/90">
            <span className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xs">✔</span>
              10+ Years Experience
            </span>
            <span className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xs">✔</span>
              Direct Insurance Billing
            </span>
            <span className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xs">✔</span>
              Same Day Appointments
            </span>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-8 right-8 z-10 flex gap-2">
        <button
          onClick={() => setCurrent((p) => (p - 1 + slides.length) % slides.length)}
          className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={() => setCurrent((p) => (p + 1) % slides.length)}
          className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-3 h-3 rounded-full transition-colors ${i === current ? "bg-primary" : "bg-muted-foreground/30"}`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSection;
