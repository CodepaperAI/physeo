import type { Metadata } from "next";
import CorporateHealthContent from "./corporate-health-content";

export const metadata: Metadata = {
  title: "Corporate Health Programs | Workplace Ergonomics & Injury Prevention",
  description:
    "Apex Rehab provides workplace ergonomics programs, employee injury prevention, and corporate wellness solutions to keep your workforce healthy and productive.",
  alternates: { canonical: "/corporate-health" },
};

export default function CorporateHealthPage() {
  return <CorporateHealthContent />;
}
