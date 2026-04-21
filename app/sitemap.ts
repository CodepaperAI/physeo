import type { MetadataRoute } from "next";
import { services } from "@/data/services";
import { teamMembers } from "@/data/team";

const siteUrl = "https://apexrehab.ca";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticPaths = [
    "",
    "/about",
    "/services",
    "/contact",
    "/team",
    "/blog",
    "/book-appointment",
    "/corporate-health",
    "/seniorcare-tele-rehab",
    "/services/corporate-ergonomics",
    "/services/senior-care-telerehab",
  ];

  const staticEntries: MetadataRoute.Sitemap = staticPaths.map((p) => ({
    url: `${siteUrl}${p}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: p === "" ? 1 : 0.7,
  }));

  const serviceEntries: MetadataRoute.Sitemap = services.map((s) => ({
    url: `${siteUrl}/services/${s.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const teamEntries: MetadataRoute.Sitemap = teamMembers.map((m) => ({
    url: `${siteUrl}/team/${m.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticEntries, ...serviceEntries, ...teamEntries];
}
