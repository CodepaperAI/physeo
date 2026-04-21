import type { Metadata } from "next";
import SeniorCareTelerehabContent from "./senior-care-telerehab-content";

export const metadata: Metadata = {
  title: "Apex SeniorCare & TeleRehab | Virtual Physiotherapy for Seniors",
  description:
    "Specialized senior physiotherapy, fall prevention, and virtual TeleRehab sessions. Expert rehabilitation for older adults in-clinic or from home.",
  alternates: { canonical: "/services/senior-care-telerehab" },
};

export default function SeniorCareTelerehabPage() {
  return <SeniorCareTelerehabContent />;
}
