import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { services } from "@/data/services";
import ServiceDetailContent from "./service-detail-content";
import SchemaScript from "@/components/seo/SchemaScript";
import {
  medicalProcedureSchema,
  faqPageSchema,
  breadcrumbListSchema,
} from "@/lib/schema";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    return { title: "Service Not Found" };
  }

  return {
    title: service.title,
    description: `${service.shortDesc} Expert physiotherapy and rehabilitation services in Mississauga, Ontario.`,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const otherServices = services.filter((s) => s.slug !== slug).slice(0, 3);

  return (
    <>
      <SchemaScript
        schemas={[
          medicalProcedureSchema({
            name: service.title,
            slug: service.slug,
            description: service.longDesc,
            howPerformed: service.process,
            preparation: service.whatToExpect,
            followup: `Typical follow-up frequency: ${service.frequency}.`,
            category: service.category,
          }),
          faqPageSchema(service.faqs),
          breadcrumbListSchema([
            { name: "Home", url: "/" },
            { name: "Services", url: "/services" },
            { name: service.title, url: `/services/${service.slug}` },
          ]),
        ]}
      />
      <ServiceDetailContent service={service} otherServices={otherServices} />
    </>
  );
}
