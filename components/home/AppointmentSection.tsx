"use client";

import { useState } from "react";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";
import { submitToCrm } from "@/lib/crm";

const serviceOptions = [
  "Physiotherapy",
  "Chiropractic Care",
  "Massage Therapy",
  "Acupuncture",
  "Naturopathic Medicine",
  "Chiropody (Foot Care)",
  "Motor Vehicle Accident Rehabilitation",
  "Slip & Fall Rehabilitation",
  "Tele-Rehab Services",
  "Exopod Services",
  "WSIB Rehabilitation",
  "Non-RMT Massage",
  "Personalized Wellness",
  "Osteopathy – Coming Soon",
];

const AppointmentSection = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "", date: "", time: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.service || !form.date) {
      toast({ title: "Please fill required fields", variant: "destructive" });
      return;
    }
    setLoading(true);
    const res = await submitToCrm({
      source: "home/appointment-section",
      segment: "patient",
      fields: { ...form },
    });
    setLoading(false);
    if (res.ok) {
      toast({ title: "Appointment Requested!", description: "We'll confirm your booking shortly." });
      setForm({ name: "", email: "", phone: "", service: "", date: "", time: "", message: "" });
    } else {
      toast({
        title: "Couldn't submit",
        description: `${res.error}. Please call 647-259-7137.`,
        variant: "destructive",
      });
    }
  };

  return (
    <section className="py-20 bg-apex-dark">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <span className="text-primary text-sm uppercase tracking-widest font-medium">Get In Touch</span>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-white mt-3 mb-6">
              Schedule Your <span className="text-primary">Visit</span>
            </h2>
            <p className="text-white/70 leading-relaxed mb-8">
              Ready to start your journey to recovery? Book an appointment with our rehabilitation and wellness team today.
            </p>
            <div className="space-y-5">
              {[
                { icon: Phone, label: "Phone", value: "647-259-7137" },
                { icon: Mail, label: "Email", value: "info@apexrehab.ca" },
                { icon: MapPin, label: "Locations", value: "Mississauga: Unit 3A, 1200 Derry Rd East, L5T 0B3 · Brampton (secondary)" },
                { icon: Clock, label: "Hours", value: "Mon–Fri: 11AM – 7PM | Sat: 10AM – 2PM | Sun: Closed" },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center shrink-0">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-white text-sm">{item.label}</h4>
                    <p className="text-white/60 text-sm">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="bg-white border border-border rounded-2xl p-8 space-y-5">
            <div className="grid sm:grid-cols-2 gap-4">
              <Input placeholder="Full Name *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="rounded-xl bg-secondary" />
              <Input placeholder="Email *" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="rounded-xl bg-secondary" />
            </div>
            <Input placeholder="Phone Number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="rounded-xl bg-secondary" />
            <select
              value={form.service}
              onChange={(e) => setForm({ ...form, service: e.target.value })}
              className="w-full h-10 rounded-xl bg-secondary border border-input px-3 text-sm text-foreground"
            >
              <option value="">Select Service *</option>
              {serviceOptions.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            <div className="grid sm:grid-cols-2 gap-4">
              <Input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="rounded-xl bg-secondary" />
              <Input type="time" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} className="rounded-xl bg-secondary" />
            </div>
            <Textarea placeholder="Additional message..." value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="rounded-xl bg-secondary min-h-[100px]" />
            <Button type="submit" className="w-full rounded-full font-semibold" size="lg" disabled={loading}>
              {loading ? "Submitting..." : "Schedule Your Visit"}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default AppointmentSection;
