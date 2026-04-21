import type { Metadata } from "next";
import CorporateErgonomicsContent from "./corporate-ergonomics-content";

export const metadata: Metadata = {
  title: "Corporate Ergonomics & Workplace Injury Prevention | Apex Rehab",
  description:
    "Workplace ergonomic assessments, injury prevention workshops, and return-to-work rehabilitation programs for businesses in Mississauga and the GTA.",
  alternates: { canonical: "/services/corporate-ergonomics" },
};

export default function CorporateErgonomicsPage() {
  return <CorporateErgonomicsContent />;
}
