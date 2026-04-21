import type { Metadata } from "next";
import SeniorcareTeleRehabContent from "./seniorcare-tele-rehab-content";

export const metadata: Metadata = {
  title: "SeniorCare & TeleRehab | Home Rehabilitation & Virtual Therapy",
  description:
    "Senior physiotherapy, home rehabilitation services, tele-rehab therapy, and fall prevention programs delivered in the comfort of your home by Apex Rehab.",
  alternates: { canonical: "/seniorcare-tele-rehab" },
};

export default function SeniorcareTeleRehabPage() {
  return <SeniorcareTeleRehabContent />;
}
