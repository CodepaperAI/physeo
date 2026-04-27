"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";
import { submitToCrm } from "@/lib/crm";
import { track } from "@/lib/analytics";

const heroImg = "/assets/hero-1.jpg";
const sideImg = "/assets/booking-sidebar.jpg";

const serviceOptions = [
  "Physiotherapy",
  "Chiropractic Care",
  "Personalized Wellness",
  "Naturopathic Medicine",
  "Acupuncture",
  "Massage Therapy",
  "Chiropody (Foot Care) – Coming Soon",
  "Osteopathy – Coming Soon",
  "MVA Rehabilitation",
  "Slip & Fall Rehab",
  "WSIB",
  "Exopod Services",
  "Tele-Rehab Services",
  "Non-RMT Massage",
];

export default function BookAppointmentContent() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.service) {
      toast({ title: "Please fill all required fields", variant: "destructive" });
      return;
    }
    setLoading(true);
    track({ name: "form_start", params: { source: "book-appointment" } });
    const res = await submitToCrm({
      source: "book-appointment",
      segment: "patient",
      fields: { ...form },
    });
    setLoading(false);
    if (res.ok) {
      toast({
        title: "Appointment Requested!",
        description: "We'll contact you shortly to confirm your booking.",
      });
      setForm({ name: "", email: "", phone: "", service: "", message: "" });
    } else {
      toast({
        title: "Couldn't submit request",
        description: `${res.error}. Please call 647-259-7137.`,
        variant: "destructive",
      });
    }
  };

  return (
    <>
      <section className="relative h-[340px] md:h-[420px] flex items-center justify-center overflow-hidden">
        <img
          src={heroImg}
          alt="Apex Rehab physiotherapy clinic"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[hsl(var(--apex-darker))]/90 to-[hsl(var(--apex-dark))]/70" />
        <div className="relative z-10 text-center max-w-3xl px-6">
          <h1 className="font-heading font-bold text-3xl md:text-5xl text-white leading-tight mb-4">
            Start Your Journey to Better Health Today
          </h1>
          <p className="text-white/80 text-base md:text-lg leading-relaxed">
            Have questions or ready to begin your recovery? Our team is here to help.
            Reach out to schedule an appointment, learn more about our services, or speak with a specialist.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-gradient-to-b from-secondary to-background">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-10 items-start max-w-6xl mx-auto">
            <div className="bg-card border border-border rounded-2xl shadow-lg p-8 md:p-10">
              <h2 className="font-heading font-bold text-2xl md:text-3xl text-foreground mb-2">
                Book Your Appointment
              </h2>
              <p className="text-muted-foreground text-sm mb-8">
                Start your journey to recovery today. Fill out the form below and we will contact you to confirm your appointment.
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Full Name *</label>
                  <Input
                    placeholder="Enter your full name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="rounded-xl bg-secondary"
                    maxLength={100}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Email Address *</label>
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="rounded-xl bg-secondary"
                    maxLength={255}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Phone Number</label>
                  <Input
                    type="tel"
                    placeholder="Enter your phone number"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="rounded-xl bg-secondary"
                    maxLength={20}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Service Interested In *</label>
                  <select
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="w-full h-10 rounded-xl bg-secondary border border-input px-3 text-sm text-foreground"
                    required
                  >
                    <option value="">Select a service</option>
                    {serviceOptions.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Additional Information</label>
                  <Textarea
                    placeholder="Tell us more about your condition or any specific needs..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="rounded-xl bg-secondary min-h-[120px]"
                    maxLength={1000}
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full rounded-full font-semibold text-base"
                  size="lg"
                  disabled={loading}
                >
                  {loading ? "Submitting..." : "Request Appointment"}
                </Button>
              </form>
            </div>

            <div className="hidden lg:block">
              <img
                src={sideImg}
                alt="Physiotherapy clinic consultation"
                className="w-full h-auto rounded-2xl shadow-lg object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
