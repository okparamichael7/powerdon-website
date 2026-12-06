import { MetadataRoute } from "next";
import { siteConfig } from "@/lib/seo";

/**
 * Robots.txt Configuration
 * Next.js serves this at /robots.txt
 *
 * /_next/ must stay crawlable: search engines need its JS and CSS to
 * render the pages. AI search and answer crawlers are named explicitly so
 * PowerDon can be found and cited in AI answers (ChatGPT, Perplexity,
 * Claude, Gemini, Copilot).
 */
const disallow = ["/api/", "/admin/", "/private/"];

const aiCrawlers = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "Perplexity-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "Google-Extended",
  "Applebot-Extended",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow },
      { userAgent: aiCrawlers, allow: "/", disallow },
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}
