import { MetadataRoute } from "next";
import { siteConfig } from "@/lib/utils";

// Search engines and AI assistants (ChatGPT, Perplexity, Claude, Gemini, Copilot)
// are explicitly allowed so the site can be indexed and cited in AI answers.
const aiAndSearchBots = [
  "Googlebot",
  "Bingbot",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "ClaudeBot",
  "Claude-SearchBot",
  "Google-Extended",
  "Applebot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/", "/staff/"] },
      ...aiAndSearchBots.map((bot) => ({ userAgent: bot, allow: "/", disallow: ["/api/", "/staff/"] })),
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}
