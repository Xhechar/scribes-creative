import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getAllPortfolioItems } from "@/lib/services/portfolio.service";
import { getCreativeCategories } from "@/lib/services/category.service";
import { PortfolioExplorer, type ExplorerItem } from "@/components/portfolio/PortfolioExplorer";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Browse branding, signage, printing, event stationery and merchandise projects by Scribes Creative Solutions in Nairobi. Search by project, client or service.",
};

export default async function PortfolioPage() {
  const [rawItems, categories] = await Promise.all([getAllPortfolioItems(), getCreativeCategories()]);

  const items: ExplorerItem[] = (
    rawItems as unknown as {
      id: string;
      title: string;
      slug: string;
      description: string | null;
      clientName: string | null;
      category: { name: string; slug: string } | null;
      images: { url: string }[];
    }[]
  ).map((i) => ({
    id: i.id,
    title: i.title,
    slug: i.slug,
    description: i.description,
    clientName: i.clientName,
    category: i.category ? { name: i.category.name, slug: i.category.slug } : null,
    cover: i.images[0]?.url ?? null,
  }));

  const cats = (categories as { slug: string; name: string; description: string }[]).map((c) => ({
    slug: c.slug,
    name: c.name,
    description: c.description,
  }));
  const usedCategories = cats.filter((c) => items.some((i) => i.category?.slug === c.slug)).length;

  return (
    <>
      <section className="relative isolate overflow-hidden bg-brand-mist">
        <div aria-hidden="true" className="absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full bg-brand-sky/40" />
        <div aria-hidden="true" className="absolute -bottom-20 right-1/3 -z-10 h-48 w-48 rounded-full bg-brand-amber/30" />
        <div className="mx-auto max-w-8xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <h1 className="max-w-3xl font-display text-5xl font-extrabold leading-[1.05] text-brand-dark sm:text-6xl lg:text-7xl">
            Work we&rsquo;re proud to put our name on.
          </h1>
          <p className="mt-6 max-w-2xl font-body text-lg leading-relaxed text-brand-slate">
            Logos, signs, banners, invitations and T-shirts we&rsquo;ve designed and printed for businesses and families
            across Eldoret. Browse by service, or search for something specific.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-10 gap-y-4">
            <dl className="flex gap-10">
              <div>
                <dt className="font-body text-sm text-brand-slate">Projects</dt>
                <dd className="font-display text-4xl font-extrabold text-brand-dark">{items.length}</dd>
              </div>
              <div>
                <dt className="font-body text-sm text-brand-slate">Service areas</dt>
                <dd className="font-display text-4xl font-extrabold text-brand-dark">{usedCategories}</dd>
              </div>
            </dl>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-brand-amber px-6 py-3 font-body text-sm font-bold text-brand-dark shadow-lg shadow-brand-amber/30 transition hover:-translate-y-0.5"
            >
              Start your project <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <PortfolioExplorer items={items} categories={cats} />

      <section className="bg-brand-dark py-16 text-center">
        <div className="mx-auto max-w-2xl px-4">
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">Your project could be next.</h2>
          <p className="mt-3 font-body text-base text-white/75">
            Tell us what you need. We&rsquo;ll come back with a clear quote, usually the same day.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-amber px-7 py-3.5 font-body text-sm font-bold text-brand-dark transition hover:-translate-y-0.5"
          >
            Get a free quote <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}