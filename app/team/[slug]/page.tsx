import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { teamMembers } from "@/data/team";
import TeamMemberContent from "./team-member-content";
import SchemaScript from "@/components/seo/SchemaScript";
import { personSchema, breadcrumbListSchema } from "@/lib/schema";

export function generateStaticParams() {
  return teamMembers.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const member = teamMembers.find((m) => m.slug === slug);

  if (!member) {
    return { title: "Team Member Not Found" };
  }

  return {
    title: `${member.name} — ${member.role}`,
    description: `${member.shortSummary}`,
    alternates: { canonical: `/team/${member.slug}` },
  };
}

export default async function TeamMemberPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const member = teamMembers.find((m) => m.slug === slug);

  if (!member) {
    notFound();
  }

  return (
    <>
      <SchemaScript
        schemas={[
          personSchema({
            name: member.name,
            slug: member.slug,
            jobTitle: member.role,
            description: member.detailedProfile,
            image: member.image,
          }),
          breadcrumbListSchema([
            { name: "Home", url: "/" },
            { name: "Team", url: "/team" },
            { name: member.name, url: `/team/${member.slug}` },
          ]),
        ]}
      />
      <TeamMemberContent member={member} />
    </>
  );
}
