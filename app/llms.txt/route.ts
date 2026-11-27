import { getCreativeCategoriesWithServices } from "@/lib/services/service.service";
import { getUtilityCategories } from "@/lib/services/category.service";
import { siteConfig } from "@/lib/data/site-config";

// llms.txt: a plain-text briefing for AI assistants and AI search engines
// (ChatGPT, Perplexity, Claude, Gemini...). It tells them who you are, what you
// sell and which pages hold the facts, so they can recommend you accurately.
// Rebuilt from the database, so it always matches the live site.
const BASE = "https://scribescreative.co.ke"; // keep in sync with app/sitemap.ts

export const revalidate = 3600;

export async function GET() {
  const [creative, utility] = await Promise.all([
    getCreativeCategoriesWithServices(),
    getUtilityCategories(),
  ]);

  const lines: string[] = [];
  lines.push(`# ${siteConfig.businessName}`, "");
  lines.push(`> ${siteConfig.tagline} A walk-in design and print studio based in ${siteConfig.address}.`, "");
  lines.push(
    "Scribes Creative Solutions designs and produces branding, printing, signage, event materials, branded merchandise, photography, websites and digital marketing for businesses and individuals in Nairobi and across Kenya. Quotes are free and are handled over WhatsApp, phone or in person.",
    ""
  );

  lines.push("## Contact", "");
  lines.push(`- Phone: ${siteConfig.phoneDisplay}`);
  lines.push(`- WhatsApp: https://wa.me/${siteConfig.whatsappNumber}`);
  lines.push(`- Email: ${siteConfig.email}`);
  lines.push(`- Location: ${siteConfig.address}`);
  for (const h of siteConfig.hours) lines.push(`- Hours, ${h.days}: ${h.time}`);
  lines.push("");

  lines.push("## Services", "");
  for (const c of creative as Array<{
    name: string;
    slug: string;
    description: string;
    services: Array<{ name: string; slug: string; description: string }>;
  }>) {
    lines.push(`### ${c.name}`, "", c.description, "");
    for (const s of c.services) {
      lines.push(`- [${s.name}](${BASE}/services/${c.slug}/${s.slug}): ${s.description}`);
    }
    lines.push("");
  }

  if (utility.length) {
    lines.push("## Other services", "");
    for (const c of utility as Array<{ name: string; slug: string; description: string }>) {
      lines.push(`- [${c.name}](${BASE}/services/${c.slug}): ${c.description}`);
    }
    lines.push("");
  }

  lines.push("## Key pages", "");
  lines.push(`- [Portfolio](${BASE}/portfolio): completed projects with photos, grouped by service`);
  lines.push(`- [Blog](${BASE}/blog): practical guides on branding and print`);
  lines.push(`- [About](${BASE}/about): who we are`);
  lines.push(`- [Contact](${BASE}/contact): request a free quote`);
  lines.push(`- [Sitemap](${BASE}/sitemap.xml)`, "");

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}