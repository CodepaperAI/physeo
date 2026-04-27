import type { Metadata } from "next";
import ProgramsContent from "./programs-content";

export const metadata: Metadata = {
  title: "Programs — Corporate Health, Senior Care, RTW & RTS",
  description:
    "Apex Rehab programs for Ontario employers, retirement residences, WSIB files, and athletes — corporate health, senior care, return to work, and return to sport.",
  alternates: { canonical: "/programs" },
  openGraph: {
    type: "website",
    url: "https://apexrehab.ca/programs",
    title: "Apex Rehab Programs",
    description:
      "Corporate Health, Senior Care & TeleRehab, Return to Work, and Return to Sport — biometric-anchored rehabilitation programs across Mississauga & Brampton.",
  },
};

export default async function ProgramsPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const { tab } = await searchParams;
  return <ProgramsContent initialTab={tab} />;
}
