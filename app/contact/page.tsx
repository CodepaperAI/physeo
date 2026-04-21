import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";
import AppointmentSection from "@/components/home/AppointmentSection";

export const metadata: Metadata = {
  title: "Contact Us | Apex Rehab Mississauga",
  description:
    "Contact Apex Rehab in Mississauga. Book an appointment, ask questions, or learn more about our physiotherapy and rehabilitation services.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Contact Us" breadcrumbs={[{ label: "Home", to: "/" }, { label: "Contact" }]} />
      <AppointmentSection />

      <section className="h-96 bg-card border-t border-border relative">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">📍</span>
            </div>
            <h3 className="font-heading font-semibold text-foreground text-lg">Unit 3A, 1200 Derry Rd East</h3>
            <p className="text-muted-foreground text-sm">Mississauga, Ontario L5T 0B3, Canada</p>
          </div>
        </div>
      </section>
    </>
  );
}
