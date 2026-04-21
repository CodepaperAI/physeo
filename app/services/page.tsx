import type { Metadata } from "next";
import ServicesContent from "./services-content";

export const metadata: Metadata = {
  title: "Our Services | Physiotherapy & Rehabilitation in Mississauga",
  description:
    "Explore our comprehensive physiotherapy, chiropractic, massage therapy, and osteopathy services in Mississauga. Expert care for injury recovery and wellness.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return <ServicesContent />;
}
