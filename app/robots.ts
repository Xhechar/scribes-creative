import { MetadataRoute } from "next";

const BASE = "https://scribescreative.co.ke";

// AI assistants that fetch pages to answer a user's question or build search
// results. Allowing them is what lets "who prints banners in Eldoret?" style
// questions surface Scribes.
const AI_SEARCH_BOTS = [
  "OAI-SearchBot", // ChatGPT search
  "ChatGPT-User", // ChatGPT browsing on a user's behalf
  "PerplexityBot",
  "Perplexity-User",
  "Claude-SearchBot",
  "Claude-User",
  "Applebot",
];

// Bots that mainly collect training data. Allowed by default for visibility;
// move them into a `disallow: "/"` rule if you would rather opt out.
const AI_TRAINING_BOTS = ["GPTBot", "ClaudeBot", "Google-Extended", "Applebot-Extended", "CCBot"];

const PRIVATE = ["/admin/", "/api/"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: PRIVATE },
      { userAgent: AI_SEARCH_BOTS, allow: "/", disallow: PRIVATE },
      { userAgent: AI_TRAINING_BOTS, allow: "/", disallow: PRIVATE },
    ],
    sitemap: `${BASE}/sitemap.xml`,
    host: BASE,
  };
}
