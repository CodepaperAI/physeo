import type { MetadataRoute } from "next";
import { services } from "@/data/services";
import { teamMembers } from "@/data/team";
import { referrers } from "@/data/referrers";
import { blogPosts } from "@/data/blog";

const siteUrl = "https://apexrehab.ca";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticPaths = [
    "",
    "/about",
    "/apex-vault",
    "/services",
    "/programs",
    "/referrers",
    "/contact",
    "/team",
    "/blog",
    "/book",
    "/book-appointment",
    "/services/corporate-ergonomics",
    "/services/senior-care-telerehab",
    // Local SEO landing pages
    "/mississauga-physiotherapy",
    "/brampton-physiotherapy",
    "/mississauga-functional-capacity-evaluation",
    "/brampton-wsib-rehabilitation",
    // Compliance / legal
    "/privacy",
    "/terms",
    "/accessibility",
  ];

  const staticEntries: MetadataRoute.Sitemap = staticPaths.map((p) => ({
    url: `${siteUrl}${p}`,
    lastModified: now,
    changeFrequency: "monthly",
    // Flagship /apex-vault and /referrers rank alongside the home page
    priority: p === "" || p === "/apex-vault" ? 1 : p === "/referrers" || p === "/programs" ? 0.9 : 0.7,
  }));

  const serviceEntries: MetadataRoute.Sitemap = services.map((s) => ({
    url: `${siteUrl}/services/${s.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: s.category === "biometric" ? 0.9 : 0.8,
  }));

  const teamEntries: MetadataRoute.Sitemap = teamMembers.map((m) => ({
    url: `${siteUrl}/team/${m.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const referrerEntries: MetadataRoute.Sitemap = referrers.map((r) => ({
    url: `${siteUrl}/referrers/${r.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const blogEntries: MetadataRoute.Sitemap = blogPosts.map((p) => ({
    url: `${siteUrl}/blog/${p.slug}`,
    lastModified: p.dateModified ? new Date(p.dateModified) : new Date(p.datePublished),
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  return [
    ...staticEntries,
    ...serviceEntries,
    ...teamEntries,
    ...referrerEntries,
    ...blogEntries,
  ];
}
