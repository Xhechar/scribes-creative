import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Phone, ShieldCheck, Tag, Zap } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { getServiceBySlug, getServicesByCategory } from "@/lib/services/service.service";
import { getAllCategories } from "@/lib/services/category.service";
import { getReviewsByCategory, getCategoryReviewStats } from "@/lib/services/review.service";
import { getFaqsByCategory } from "@/lib/services/faq.service";
import { getPortfolioItemsByService, getPortfolioItemsByCategory } from "@/lib/services/portfolio.service";
import { Breadcrumb } from "@/components/ui/shared";
import { TrustStrip } from "@/components/ui/TrustStrip";
import { FaqSection } from "@/components/sections/FaqSection";
import { ServiceCard, type ServiceCardData } from "@/components/services/ServiceCard";
import { PortfolioCard, type CardItem } from "@/components/portfolio/PortfolioCard";
import { JsonLd, serviceSchema, breadcrumbSchema, faqSchema } from "@/components/seo/JsonLD";
import { siteConfig } from "@/lib/data/site-config";
import { getServiceImage } from "@/lib/data/service-images";
import { CloudinaryPresets, getCloudinaryBlurUrl } from "@/lib/utils/cloudinary";
import type { ReviewItem } from "@/types";

const BASE = "https://scribescreative.co.ke"; 

export async function generateStaticParams() {
  const categories = await getAllCategories();
  const params: { category: string; slug: string }[] = [];
  for (const category of categories) {
    const services = await getServicesByCategory(category.slug);
    for (const service of services) {
      params.push({ category: category.slug, slug: service.slug });
    }
  }
  return params;
}

export async function generateMetadata({ params }: { params: Promise<{ category: string; slug: string }> }): Promise<Metadata> {
  const service = await getServiceBySlug((await params).slug);
  if (!service) return {};
  return { title: service.name, description: service.description };
}

interface PortfolioRaw {
  slug: string;
  title: string;
  description: string | null;
  clientName: string | null;
  category: { name: string; slug: string } | null;
  images: { url: string }[];
}

export default async function ServicePage({ params }: { params: Promise<{ category: string; slug: string }> }) {
  const { category: categoryParam, slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service || service.category?.slug !== categoryParam) notFound();

  const category = service.category!;
  const [reviews, faqs, categoryStats, serviceWork, categoryWork, siblings] = await Promise.all([
    getReviewsByCategory(category.id) as Promise<ReviewItem[]>,
    getFaqsByCategory(category.id),
    getCategoryReviewStats(category.id),
    getPortfolioItemsByService(service.id, 3),
    getPortfolioItemsByCategory(category.id),
    getServicesByCategory(category.slug),
  ]);

  const s = service as unknown as {
    image: string | null;
    priceFrom: number | null;
    priceUnit: string | null;
    requirements: string[];
    processSteps: string[];
  };

  const defaultSteps = [
    "Contact us with your requirements",
    "We confirm pricing and turnaround",
    "Design and production begins",
    "Collect or arrange delivery",
  ];
  const steps: string[] = s.processSteps.length > 0 ? s.processSteps : defaultSteps;

  const heroImage = getServiceImage(service.slug, s.image);

  const toCard = (i: PortfolioRaw): CardItem => ({
    slug: i.slug,
    title: i.title,
    description: i.description,
    clientName: i.clientName,
    category: i.category ? { name: i.category.name, slug: i.category.slug } : null,
    cover: i.images[0]?.url ?? null,
  });
  // Prefer work tagged with this exact service; fall back to the category's work.
  const workRaw = ((serviceWork as unknown as PortfolioRaw[]).length
    ? serviceWork
    : (categoryWork as unknown as PortfolioRaw[]).slice(0, 3)) as unknown as PortfolioRaw[];
  const work = workRaw.map(toCard);

  const others = (siblings as unknown as (ServiceCardData & { id: string })[])
    .filter((o) => o.slug !== service.slug)
    .slice(0, 3);

  const waHref = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    `Hi Scribes, I'd like to enquire about ${service.name}.`
  )}`;

  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: service.name,
            description: service.description,
            url: `${BASE}/services/${categoryParam}/${slug}`,
            providerName: siteConfig.businessName,
          }),
          breadcrumbSchema([
            { name: "Home", url: BASE },
            { name: category.name, url: `${BASE}/services/${category.slug}` },
            { name: service.name, url: `${BASE}/services/${category.slug}/${service.slug}` },
          ]),
          ...(faqs.length ? [faqSchema(faqs)] : []),
        ]}
      />

      {/* ── Hero ── */}
      <section className="relative isolate overflow-hidden bg-brand-mist">
        <div aria-hidden="true" className="absolute -right-20 -top-20 -z-10 h-72 w-72 rounded-full bg-brand-sky/30" />
        <div className="mx-auto grid max-w-8xl items-center gap-10 px-4 pb-14 pt-8 sm:px-6 sm:pb-20 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <div className="lg:col-span-6">
            <Breadcrumb
              crumbs={[
                { label: category.name, href: `/services/${category.slug}` },
                { label: service.name },
              ]}
            />
            <Link
              href={`/services/${category.slug}`}
              className="inline-block rounded-full bg-white px-4 py-1.5 font-body text-sm font-bold text-brand-navy shadow-sm hover:text-brand-dark"
            >
              {category.name}
            </Link>
            <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.05] text-brand-dark sm:text-5xl lg:text-6xl">
              {service.name}
            </h1>
            <p className="mt-5 max-w-xl font-body text-lg leading-relaxed text-brand-slate">{service.description}</p>

            {categoryStats.count > 0 && (
              <TrustStrip
                averageRating={categoryStats.average}
                reviewCount={categoryStats.count}
                label={`in ${category.name}`}
                className="mt-5"
              />
            )}

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-brand-amber px-6 py-3 font-body text-sm font-bold text-brand-dark shadow-lg shadow-brand-amber/30 transition hover:-translate-y-0.5"
              >
                <FaWhatsapp className="h-4 w-4" /> Get a quote
              </a>
              <a
                href={`tel:${siteConfig.phone}`}
                className="inline-flex items-center gap-2 rounded-full border-2 border-brand-dark/15 bg-white/60 px-6 py-3 font-body text-sm font-bold text-brand-dark transition hover:border-brand-dark hover:bg-white"
              >
                <Phone className="h-4 w-4" /> {siteConfig.phoneDisplay}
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
                alt={service.name}
                fill
                priority
                placeholder="blur"
                blurDataURL={getCloudinaryBlurUrl(heroImage)}
                sizes="(min-width: 1280px) 640px, (min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
              {s.priceFrom ? (
                <div className="absolute bottom-4 left-4 rounded-2xl bg-white px-4 py-2.5 shadow-lg">
                  <p className="font-body text-xs font-semibold text-brand-slate">Starting from</p>
                  <p className="font-display text-xl font-extrabold text-brand-dark">
                    Ksh {s.priceFrom.toLocaleString()}
                    {s.priceUnit && <span className="ml-1 font-body text-xs font-medium text-brand-slate">{s.priceUnit}</span>}
                  </p>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      {/* ── Details + quote card ── */}
      <section className="bg-brand-paper py-16 sm:py-20">
        <div className="mx-auto grid max-w-8xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
          <div className="flex flex-col gap-16 lg:col-span-8">
            {s.requirements.length > 0 && (
              <div>
                <h2 className="font-display text-3xl font-bold text-brand-dark">What to bring</h2>
                <p className="mt-2 font-body text-base text-brand-slate">
                  Have these ready when you contact us and we can start straight away.
                </p>
                <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {s.requirements.map((req) => (
                    <li
                      key={req}
                      className="flex items-center gap-4 rounded-2xl border border-brand-dark/10 bg-white p-4 shadow-sm"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-sky/25 text-brand-navy">
                        <Check className="h-5 w-5" strokeWidth={3} />
                      </span>
                      <span className="font-body text-sm font-semibold leading-snug text-brand-dark">{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div>
              <h2 className="font-display text-3xl font-bold text-brand-dark">How it works</h2>
              <p className="mt-2 font-body text-base text-brand-slate">From first message to finished job.</p>
              <ol className="mt-8">
                {steps.map((step, i) => (
                  <li key={i} className="relative flex gap-5 pb-8 last:pb-0">
                    {i < steps.length - 1 && (
                      <span aria-hidden="true" className="absolute left-5 top-11 h-[calc(100%-2.5rem)] w-0.5 bg-brand-navy/15" />
                    )}
                    <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-dark font-display text-base font-bold text-white">
                      {i + 1}
                    </span>
                    <div className="rounded-2xl bg-brand-cream px-5 py-3.5 font-body text-base font-semibold leading-snug text-brand-dark">
                      {step}
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {work.length > 0 && (
              <div>
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <h2 className="font-display text-3xl font-bold text-brand-dark">See it in action</h2>
                    <p className="mt-2 font-body text-base text-brand-slate">Recent projects from our studio.</p>
                  </div>
                  <Link
                    href="/portfolio"
                    className="inline-flex items-center gap-1.5 font-body text-sm font-bold text-brand-navy hover:text-brand-dark"
                  >
                    All work <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
                <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2">
                  {work.slice(0, 2).map((w) => (
                    <PortfolioCard key={w.slug} item={w} />
                  ))}
                </div>
              </div>
            )}

            {reviews.length > 0 && (
              <div>
                <h2 className="font-display text-3xl font-bold text-brand-dark">What clients say</h2>
                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {reviews.slice(0, 4).map((review: ReviewItem) => (
                    <figure key={review.id} className="rounded-2xl border border-brand-dark/10 bg-white p-6 shadow-sm">
                      <div className="flex gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
                        {Array.from({ length: 5 }).map((_, i) => (
                          <span key={i} className={i < review.rating ? "text-brand-sun" : "text-brand-dark/15"}>
                            ★
                          </span>
                        ))}
                      </div>
                      <blockquote className="mt-3 font-body text-base leading-relaxed text-brand-dark">
                        &ldquo;{review.comment}&rdquo;
                      </blockquote>
                      <figcaption className="mt-4 font-body text-sm font-bold text-brand-slate">
                        {review.authorName}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sticky quote card */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
            <div className="overflow-hidden rounded-3xl border border-brand-dark/10 bg-white shadow-xl shadow-brand-dark/10">
              <div className="bg-brand-dark p-6 text-white">
                {s.priceFrom ? (
                  <>
                    <p className="font-body text-xs font-semibold text-white/70">Starting from</p>
                    <p className="font-display text-3xl font-extrabold">
                      Ksh {s.priceFrom.toLocaleString()}
                      <span className="ml-1.5 font-body text-sm font-medium text-white/70">{s.priceUnit}</span>
                    </p>
                  </>
                ) : (
                  <>
                    <p className="font-display text-2xl font-extrabold">Get a free quote</p>
                    <p className="mt-1 font-body text-sm text-white/75">
                      Pricing depends on size, quantity and finish.
                    </p>
                  </>
                )}
              </div>
              <div className="p-6">
                <div className="flex flex-col gap-2.5">
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-full bg-brand-amber px-5 py-3 font-body text-sm font-bold text-brand-dark transition hover:-translate-y-0.5"
                  >
                    <FaWhatsapp className="h-4 w-4" /> WhatsApp us
                  </a>
                  <a
                    href={`tel:${siteConfig.phone}`}
                    className="flex items-center justify-center gap-2 rounded-full border-2 border-brand-dark/15 px-5 py-3 font-body text-sm font-bold text-brand-dark transition hover:border-brand-dark"
                  >
                    <Phone className="h-4 w-4" /> {siteConfig.phoneDisplay}
                  </a>
                </div>
                <ul className="mt-6 flex flex-col gap-3 border-t border-brand-dark/10 pt-5">
                  {[
                    { icon: Tag, text: "Free, no-obligation quote" },
                    { icon: Zap, text: "Fast turnaround" },
                    { icon: ShieldCheck, text: "Quality guaranteed" },
                  ].map(({ icon: Icon, text }) => (
                    <li key={text} className="flex items-center gap-3 font-body text-sm font-medium text-brand-slate">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-mist text-brand-navy">
                        <Icon className="h-4 w-4" />
                      </span>
                      {text}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {faqs.length > 0 && <FaqSection faqs={faqs} />}

      {others.length > 0 && (
        <section className="bg-brand-cream py-16 sm:py-20">
          <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-display text-3xl font-bold text-brand-dark sm:text-4xl">
                Also in {category.name}
              </h2>
              <Link
                href={`/services/${category.slug}`}
                className="inline-flex items-center gap-1.5 font-body text-sm font-bold text-brand-navy hover:text-brand-dark"
              >
                View all <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((o) => (
                <ServiceCard key={o.id} service={o} categorySlug={category.slug} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}