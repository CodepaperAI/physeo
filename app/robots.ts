import type { MetadataRoute } from "next";

const siteUrl = "https://apexrehab.ca";

/**
 * robots.txt — explicitly welcoming AI crawlers per the client brief §9.1.
 * Each AI agent gets its own rule so policy changes per-bot are easy.
 */
export default function robots(): MetadataRoute.Robots {
  const allowedBots = [
    "GPTBot",
    "OAI-SearchBot",
    "ChatGPT-User",
    "ClaudeBot",
    "anthropic-ai",
    "Claude-Web",
    "PerplexityBot",
    "Perplexity-User",
    "Googlebot",
    "Googlebot-Extended",
    "Bingbot",
    "Bytespider",
    "DuckDuckBot",
    "Applebot",
    "Applebot-Extended",
    "MistralAI-User",
    "cohere-ai",
  ];

  const blockedPaths = ["/admin", "/api", "/_next/static/chunks/pages/api"];

  return {
    rules: [
      // Default — allow everything except admin/api
      {
        userAgent: "*",
        allow: "/",
        disallow: blockedPaths,
      },
      // Per-bot allow rules so search engines and AI crawlers see explicit acceptance
      ...allowedBots.map((bot) => ({
        userAgent: bot,
        allow: "/",
        disallow: blockedPaths,
      })),
    ],
    sitemap: [`${siteUrl}/sitemap.xml`, `${siteUrl}/sitemap-ai.xml`],
    host: siteUrl,
  };
}
