import type { Metadata } from "next";
import AboutContent from "./about-content";

export const metadata: Metadata = {
  title: "About Us | Apex Rehab - Mississauga's Premier Rehabilitation Clinic",
  description:
    "Learn about Apex Rehab, Mississauga's leading physiotherapy and rehabilitation clinic. Our team of experts is dedicated to your recovery and wellness.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return <AboutContent />;
}
