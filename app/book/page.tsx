import type { Metadata } from "next";
import BookContent from "./book-content";
import SchemaScript from "@/components/seo/SchemaScript";
import { breadcrumbListSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Book an Appointment",
  description:
    "Book physiotherapy, chiropractic, biometric assessment, or specialty appointments at Apex Rehab in Mississauga or via Tele-Rehab.",
  alternates: { canonical: "/book" },
};

export default async function BookPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;
  return (
    <>
      <SchemaScript
        schemas={[
          breadcrumbListSchema([
            { name: "Home", url: "/" },
            { name: "Book Appointment", url: "/book" },
          ]),
        ]}
      />
      <BookContent preselectedService={service} />
    </>
  );
}
