import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { teamMembers } from "@/data/team";
import TeamMemberContent from "./team-member-content";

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

  return <TeamMemberContent member={member} />;
}
