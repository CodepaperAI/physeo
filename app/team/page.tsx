import type { Metadata } from "next";
import TeamContent from "./team-content";

export const metadata: Metadata = {
  title: "Our Team | Expert Therapists at Apex Rehab Mississauga",
  description:
    "Meet our team of expert physiotherapists, chiropractors, massage therapists, and healthcare professionals at Apex Rehab in Mississauga, Ontario.",
  alternates: { canonical: "/team" },
};

export default function TeamPage() {
  return <TeamContent />;
}
