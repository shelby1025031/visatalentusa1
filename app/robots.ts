import type { MetadataRoute } from "next";

// AI search/citation bots are explicitly allowed (2026-12-20 traffic plan):
// the wildcard rule already allowed them, but naming them protects the
// allowance if the wildcard ever tightens, and makes intent auditable.
// - OAI-SearchBot / ChatGPT-User: ChatGPT search citations
// - Claude-SearchBot / Claude-User: Claude search citations
// - PerplexityBot / Perplexity-User: Perplexity citations
// - GPTBot / ClaudeBot / Google-Extended / CCBot: training crawlers
//   (Google-Extended does not affect Google Search or Discover ranking)
const AI_BOTS = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  "Claude-SearchBot",
  "Claude-User",
  "ClaudeBot",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "CCBot",
];

// Block Next.js RSC flight-data URLs (_rsc param) — duplicate payload
// requests that waste crawl budget. Canonical pages stay indexable.
const RSC_DISALLOW = ["/*?_rsc=", "/*&_rsc="];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: RSC_DISALLOW,
      },
      ...AI_BOTS.map((userAgent) => ({
        userAgent,
        allow: "/",
        disallow: RSC_DISALLOW,
      })),
    ],
    sitemap: "https://visatalentusa.com/sitemap.xml",
  };
}
