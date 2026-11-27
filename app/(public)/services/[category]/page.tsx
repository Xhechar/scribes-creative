import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Images, Layers } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { getCategoryBySlug, getAllCategories } from "@/lib/services/category.service";
import { getServicesByCategory } from "@/lib/services/service.service";
import { getPortfolioItemsByCategory } from "@/lib/services/portfolio.service";
import { getFaqsByCategory } from "@/lib/services/faq.service";
import { getCategoryReviewStats, getReviewStats, getReviewsByCategory } from "@/lib/services/review.service";
import { Breadcrumb } from "@/components/ui/shared";
import { TrustStrip } from "@/components/ui/TrustStrip";
import { BenefitsRow } from "@/components/ui/BenefitsRow";
import { FaqSection } from "@/components/sections/FaqSection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { ServiceCard, type ServiceCardData } from "@/components/services/ServiceCard";
import { PortfolioCard, type CardItem } from "@/components/portfolio/PortfolioCard";
import { JsonLd, faqSchema, breadcrumbSchema, itemListSchema } from "@/components/seo/JsonLD";
import { siteConfig } from "@/lib/data/site-config";
import { heroSlideConfig } from "@/lib/data/hero-slides";
import { placeholderImage } from "@/lib/utils/placeholders";
import { CloudinaryPresets, getCloudinaryBlurUrl } from "@/lib/utils/cloudinary";

const BASE = "https://scribescreative.co.ke"; // TODO: confirm final domain

export async function generateStaticParams() {
  const categories = await getAllCategories();
  return categories.map((c: { slug: string }) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const category = await getCategoryBySlug((await params).category);
  if (!category) return {};
  return { title: category.name, description: category.description };
}

interface PortfolioRaw {
  slug: string;
  title: string;
  description: string | null;
  clientName: string | null;
  category: { name: string; slug: string } | null;
  images: { url: string }[];
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category: categorySlug } = await params;
  const category = await getCategoryBySlug(categorySlug);
  if (!category) notFound();

  const [services, portfolioItems, faqs, reviews, categoryStats, siteStats] = await Promise.all([
    getServicesByCategory(categorySlug),
    getPortfolioItemsByCategory(category.id),
    getFaqsByCategory(category.id),
    getReviewsByCategory(category.id),
    getCategoryReviewStats(category.id),
    getReviewStats(),
  ]);

  const hasOwnReviews = categoryStats.count > 0;
  const displayStats = hasOwnReviews ? categoryStats : siteStats;

  const cfg = heroSlideConfig[category.slug];
  const heroImage =
    (category as unknown as { heroImage?: string | null }).heroImage ||
    cfg?.image ||
    placeholderImage(`scribes-hero-${category.slug}`, 1600, 1200);

  const svc = services as unknown as (ServiceCardData & { id: string })[];
  const work = (portfolioItems as unknown as PortfolioRaw[]).map(
    (i): CardItem => ({
      slug: i.slug,
      title: i.title,
      description: i.description,
      clientName: i.clientName,
      category: i.category ? { name: i.category.name, slug: i.category.slug } : null,
      cover: i.images[0]?.url ?? null,
    })
  );

  const waHref = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    `Hi Scribes, I'm interested in ${category.name}.`
  )}`;

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", url: BASE },
            { name: category.name, url: `${BASE}/services/${category.slug}` },
          ]),
          itemListSchema(
            `${category.name} services`,
            svc.map((s) => ({ name: s.name, url: `${BASE}/services/${category.slug}/${s.slug}` }))
          ),
          ...(faqs.length ? [faqSchema(faqs)] : []),
        ]}
      />

      {/* ── Hero ── */}
      <section className="relative isolate overflow-hidden bg-brand-mist">
        <div aria-hidden="true" className="absolute -left-24 -top-24 -z-10 h-72 w-72 rounded-full bg-brand-sky/30" />
        <div className="mx-auto grid max-w-8xl items-center gap-10 px-4 pb-14 pt-8 sm:px-6 sm:pb-20 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <div className="lg:col-span-6">
            <Breadcrumb crumbs={[{ label: "Services", href: "/#services" }, { label: category.name }]} />
            <h1 className="font-display text-4xl font-extrabold leading-[1.05] text-brand-dark sm:text-5xl lg:text-6xl">
              {category.name}
            </h1>
            <p className="mt-5 max-w-xl font-body text-lg leading-relaxed text-brand-slate">{category.description}</p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 font-body text-sm font-bold text-brand-dark shadow-sm">
                <Layers className="h-4 w-4 text-brand-navy" /> {svc.length} services
              </span>
              {work.length > 0 && (
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 font-body text-sm font-bold text-brand-dark shadow-sm hover:text-brand-navy"
                >
                  <Images className="h-4 w-4 text-brand-navy" /> {work.length} projects
                </a>
              )}
            </div>

            {displayStats.count > 0 && (
              <TrustStrip
                averageRating={displayStats.average}
                reviewCount={displayStats.count}
                label={hasOwnReviews ? `in ${category.name}` : undefined}
                className="mt-6"
              />
            )}

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-brand-amber px-6 py-3 font-body text-sm font-bold text-brand-dark shadow-lg shadow-brand-amber/30 transition hover:-translate-y-0.5"
              >
                <FaWhatsapp className="h-4 w-4" /> Get a quote
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-2 rounded-full border-2 border-brand-dark/15 bg-white/60 px-6 py-3 font-body text-sm font-bold text-brand-dark transition hover:border-brand-dark hover:bg-white"
              >
                Browse services <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-3 translate-y-3 rounded-[28px] bg-brand-amber/45 sm:translate-x-5 sm:translate-y-5"
            />
            <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] bg-white shadow-2xl shadow-brand-dark/15">
              <Image
                src={CloudinaryPresets.hero(heroImage)}
                alt={cfg?.alt ?? category.name}
                fill
                priority
                placeholder="blur"
                blurDataURL={getCloudinaryBlurUrl(heroImage)}
                sizes="(min-width: 1280px) 640px, (min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Benefits ── */}
      <section className="bg-brand-paper py-10">
        <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
          <BenefitsRow />
        </div>
      </section>

      {/* ── Services ── */}
      <section id="services" className="scroll-mt-24 bg-brand-paper pb-16 pt-6 sm:pb-24">
        <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <h2 className="font-display text-3xl font-bold text-brand-dark sm:text-4xl">What&rsquo;s included</h2>
            <p className="mt-3 font-body text-base text-brand-slate">
              Pick a service to see what to bring, how it works and what it costs.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {svc.map((s) => (
              <ServiceCard key={s.id} service={s} categorySlug={category.slug} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Our work ── */}
      {work.length > 0 && (
        <section id="work" className="scroll-mt-24 bg-brand-cream py-16 sm:py-24">
          <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-2xl">
                <h2 className="font-display text-3xl font-bold text-brand-dark sm:text-4xl">
                  Our work in {category.name.toLowerCase()}
                </h2>
                <p className="mt-3 font-body text-base leading-relaxed text-brand-slate">
                  Real projects for real clients. Each one started as a short brief and a conversation. Open any
                  project to see the full set of photos and what we delivered.
                </p>
              </div>
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 rounded-full bg-brand-dark px-5 py-2.5 font-body text-sm font-bold text-white transition hover:bg-brand-navy"
              >
                See all work <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {work.slice(0, 6).map((w) => (
                <PortfolioCard key={w.slug} item={w} />
              ))}
            </div>
          </div>
        </section>
      )}

      {(reviews as unknown[]).length > 0 && (
        <ReviewsSection
          reviews={reviews as never}
          averageRating={categoryStats.average}
          reviewCount={categoryStats.count}
        />
      )}

      {faqs.length > 0 && <FaqSection faqs={faqs} />}

      <section className="bg-brand-dark py-16 text-center">
        <div className="mx-auto max-w-2xl px-4">
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">Ready to get started?</h2>
          <p className="mt-3 font-body text-base text-white/75">
            Tell us what you need. We&rsquo;ll reply with a clear quote, usually the same day.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-brand-amber px-6 py-3 font-body text-sm font-bold text-brand-dark transition hover:-translate-y-0.5"
            >
              <FaWhatsapp className="h-4 w-4" /> WhatsApp us
            </a>
            <a
              href={`tel:${siteConfig.phone}`}
              className="rounded-full border-2 border-white/25 px-6 py-3 font-body text-sm font-bold text-white transition hover:border-white"
            >
              Call {siteConfig.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
