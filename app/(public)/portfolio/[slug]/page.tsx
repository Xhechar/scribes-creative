import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Calendar, Phone, Tag, User } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import {
  getPortfolioItemBySlug,
  getAllPortfolioItems,
  getRelatedPortfolioItems,
} from "@/lib/services/portfolio.service";
import { Breadcrumb } from "@/components/ui/shared";
import { JsonLd, creativeWorkSchema, breadcrumbSchema } from "@/components/seo/JsonLD";
import { ProjectGallery } from "@/components/portfolio/ProjectGallery";
import { ExpandableText } from "@/components/portfolio/ExpandableText";
import { ShareButtons } from "@/components/portfolio/ShareButtons";
import { PortfolioCard, type CardItem } from "@/components/portfolio/PortfolioCard";
import { siteConfig } from "@/lib/data/site-config";
import { placeholderImage } from "@/lib/utils/placeholders";

const BASE = "https://scribescreative.co.ke";

export async function generateStaticParams() {
  const items = await getAllPortfolioItems();
  return items.map((item: { slug: string }) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const item = await getPortfolioItemBySlug((await params).slug);
  if (!item) return {};
  const cover = item.images[0]?.url;
  return {
    title: item.title,
    description: item.description ?? undefined,
    openGraph: cover ? { images: [cover] } : undefined,
  };
}

interface Img {
  url: string;
  caption: string | null;
}
interface RelatedRaw {
  slug: string;
  title: string;
  description: string | null;
  clientName: string | null;
  category: { name: string; slug: string } | null;
  images: { url: string }[];
}

const toCard = (i: RelatedRaw): CardItem => ({
  slug: i.slug,
  title: i.title,
  description: i.description,
  clientName: i.clientName,
  category: i.category ? { name: i.category.name, slug: i.category.slug } : null,
  cover: i.images[0]?.url ?? null,
});

export default async function PortfolioItemPage({ params }: { params: Promise<{ slug: string }> }) {
  const item = await getPortfolioItemBySlug((await params).slug);
  if (!item) notFound();

  const [related, all] = await Promise.all([
    getRelatedPortfolioItems(item.categoryId ?? null, item.slug, 3),
    getAllPortfolioItems(),
  ]);

  const images: Img[] = (item.images as Img[]).map((i) => ({ url: i.url, caption: i.caption }));
  const gallery: Img[] = images.length
    ? images
    : [{ url: placeholderImage(`scribes-portfolio-${item.slug}`), caption: null }];

  const delivered = (
    (item as unknown as {
      services?: { service: { name: string; slug: string; category: { slug: string } | null } }[];
    }).services ?? []
  ).map((s) => s.service);

  const list = all as unknown as RelatedRaw[];
  const pos = list.findIndex((p) => p.slug === item.slug);
  const prevItem = pos > 0 ? list[pos - 1] : null;
  const nextItem = pos >= 0 && pos < list.length - 1 ? list[pos + 1] : null;

  const year = new Date((item as unknown as { createdAt: Date }).createdAt).getFullYear();
  const waText = `Hi Scribes, I saw your ${item.title} project and I'd like something similar.`;

  const crumbs = [
    { label: "Our work", href: "/portfolio" },
    ...(item.category ? [{ label: item.category.name, href: `/portfolio#group-${item.category.slug}` }] : []),
    { label: item.title },
  ];

  return (
    <>
      <JsonLd
        data={[
          creativeWorkSchema({
            name: item.title,
            description: item.description,
            url: `${BASE}/portfolio/${item.slug}`,
            images: images.map((i) => i.url),
            creatorName: siteConfig.businessName,
            clientName: item.clientName,
            datePublished: new Date((item as unknown as { createdAt: Date }).createdAt),
          }),
          breadcrumbSchema([
            { name: "Home", url: BASE },
            { name: "Our work", url: `${BASE}/portfolio` },
            { name: item.title, url: `${BASE}/portfolio/${item.slug}` },
          ]),
        ]}
      />

      {/* Title block */}
      <section className="bg-brand-mist">
        <div className="mx-auto max-w-8xl px-4 pb-10 pt-8 sm:px-6 sm:pb-14 lg:px-8">
          <Breadcrumb crumbs={crumbs} />
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-3xl">
              {item.category && (
                <Link
                  href={`/services/${item.category.slug}`}
                  className="inline-block rounded-full bg-white px-4 py-1.5 font-body text-sm font-bold text-brand-navy shadow-sm hover:text-brand-dark"
                >
                  {item.category.name}
                </Link>
              )}
              <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.05] text-brand-dark sm:text-5xl lg:text-6xl">
                {item.title}
              </h1>
              {item.clientName && (
                <p className="mt-3 font-body text-lg text-brand-slate">
                  Made for <strong className="font-bold text-brand-dark">{item.clientName}</strong>
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery + details */}
      <section className="bg-brand-paper pb-16 pt-8 sm:pb-24">
        <div className="mx-auto grid max-w-8xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <div className="min-w-0 lg:col-span-8">
            <ProjectGallery images={gallery} title={item.title} />

            {item.description && (
              <div className="mt-12">
                <h2 className="font-display text-2xl font-bold text-brand-dark sm:text-3xl">About this project</h2>
                <div className="mt-5 max-w-3xl">
                  <ExpandableText text={item.description} />
                </div>
              </div>
            )}

            <div className="mt-10 border-t border-brand-dark/10 pt-6">
              <ShareButtons title={item.title} />
            </div>
          </div>

          <aside className="flex min-w-0 flex-col gap-6 lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-3xl border border-brand-dark/10 bg-white p-6 shadow-sm">
              <h2 className="font-display text-lg font-bold text-brand-dark">Project details</h2>
              <dl className="mt-5 space-y-4">
                {item.clientName && (
                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-mist text-brand-navy">
                      <User className="h-4 w-4" />
                    </span>
                    <div>
                      <dt className="font-body text-xs font-semibold text-brand-slate">Client</dt>
                      <dd className="font-body text-sm font-bold text-brand-dark">{item.clientName}</dd>
                    </div>
                  </div>
                )}
                {item.category && (
                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-mist text-brand-navy">
                      <Tag className="h-4 w-4" />
                    </span>
                    <div>
                      <dt className="font-body text-xs font-semibold text-brand-slate">Service area</dt>
                      <dd>
                        <Link
                          href={`/services/${item.category.slug}`}
                          className="font-body text-sm font-bold text-brand-navy hover:text-brand-dark"
                        >
                          {item.category.name}
                        </Link>
                      </dd>
                    </div>
                  </div>
                )}
                <div className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-mist text-brand-navy">
                    <Calendar className="h-4 w-4" />
                  </span>
                  <div>
                    <dt className="font-body text-xs font-semibold text-brand-slate">Year</dt>
                    <dd className="font-body text-sm font-bold text-brand-dark">{year}</dd>
                  </div>
                </div>
              </dl>

              {delivered.length > 0 && (
                <div className="mt-6 border-t border-brand-dark/10 pt-5">
                  <h3 className="font-body text-xs font-semibold text-brand-slate">What we delivered</h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {delivered.map((s) => (
                      <li key={s.slug}>
                        <Link
                          href={`/services/${s.category?.slug ?? item.category?.slug ?? ""}/${s.slug}`}
                          className="inline-flex items-center gap-1 rounded-full bg-brand-cream px-3 py-1.5 font-body text-xs font-bold text-brand-dark transition hover:bg-brand-amber"
                        >
                          {s.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="rounded-3xl bg-brand-dark p-6 text-white shadow-xl shadow-brand-dark/20">
              <h2 className="font-display text-xl font-bold">Want something like this?</h2>
              <p className="mt-2 font-body text-sm leading-relaxed text-white/75">
                Send us your brief on WhatsApp. We&rsquo;ll come back with ideas and a clear quote, usually the same
                day.
              </p>
              <div className="mt-5 flex flex-col gap-2.5">
                <a
                  href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(waText)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full bg-brand-amber px-5 py-3 font-body text-sm font-bold text-brand-dark transition hover:-translate-y-0.5"
                >
                  <FaWhatsapp className="h-4 w-4" /> WhatsApp us
                </a>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="flex items-center justify-center gap-2 rounded-full border-2 border-white/25 px-5 py-3 font-body text-sm font-bold text-white transition hover:border-white"
                >
                  <Phone className="h-4 w-4" /> Call {siteConfig.phoneDisplay}
                </a>
                <Link
                  href="/contact"
                  className="mt-1 text-center font-body text-sm font-semibold text-white/80 underline underline-offset-4 hover:text-white"
                >
                  Or send a message online
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* More like this */}
      {related.length > 0 && (
        <section className="bg-brand-mist py-16 sm:py-20">
          <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="font-display text-3xl font-bold text-brand-dark sm:text-4xl">
                  More {item.category?.name ?? "work"} projects
                </h2>
                <p className="mt-2 font-body text-base text-brand-slate">Other work from the same part of the studio.</p>
              </div>
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-1.5 font-body text-sm font-bold text-brand-navy hover:text-brand-dark"
              >
                See all work <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {(related as unknown as RelatedRaw[]).map((r) => (
                <PortfolioCard key={r.slug} item={toCard(r)} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Previous / next project */}
      {(prevItem || nextItem) && (
        <nav aria-label="More projects" className="border-y border-brand-dark/10 bg-white">
          <div className="mx-auto grid max-w-8xl grid-cols-2 divide-x divide-brand-dark/10 px-4 sm:px-6 lg:px-8">
            {prevItem ? (
              <Link href={`/portfolio/${prevItem.slug}`} className="group py-6 pr-4 sm:py-8">
                <span className="flex items-center gap-1.5 font-body text-xs font-semibold text-brand-slate">
                  <ArrowLeft className="h-3.5 w-3.5" /> Previous project
                </span>
                <span className="mt-1 block font-display text-lg font-bold text-brand-dark group-hover:text-brand-navy sm:text-2xl">
                  {prevItem.title}
                </span>
              </Link>
            ) : (
              <span />
            )}
            {nextItem ? (
              <Link href={`/portfolio/${nextItem.slug}`} className="group py-6 pl-4 text-right sm:py-8">
                <span className="flex items-center justify-end gap-1.5 font-body text-xs font-semibold text-brand-slate">
                  Next project <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
                <span className="mt-1 block font-display text-lg font-bold text-brand-dark group-hover:text-brand-navy sm:text-2xl">
                  {nextItem.title}
                </span>
              </Link>
            ) : (
              <span />
            )}
          </div>
        </nav>
      )}

      <section className="bg-brand-cream py-16 text-center sm:py-20">
        <div className="mx-auto max-w-2xl px-4">
          <h2 className="font-display text-3xl font-bold text-brand-dark sm:text-4xl">
            Ready to start your own project?
          </h2>
          <p className="mt-3 font-body text-base text-brand-slate">
            Tell us what you have in mind. A quote costs nothing.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-amber px-7 py-3.5 font-body text-sm font-bold text-brand-dark shadow-lg shadow-brand-amber/30 transition hover:-translate-y-0.5"
          >
            Get a free quote <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
