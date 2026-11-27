import { Hero, type HeroSlide } from "@/components/sections/Hero";
import { CategoriesStrip } from "@/components/sections/CategoriesStrip";
import { ProcessFlow } from "@/components/sections/ProcessFlow";
import { PortfolioPreview } from "@/components/sections/PortfolioPreview";
import { ServicesOverview } from "@/components/sections/ServicesOverview";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { JsonLd, localBusinessSchema, faqSchema } from "@/components/seo/JsonLD";
import {
  getCreativeCategories,
  getUtilityCategories,
} from "@/lib/services/category.service";
import { getProcessSteps } from "@/lib/services/process-step.service";
import { getFeaturedPortfolioItems } from "@/lib/services/portfolio.service";
import { getCreativeCategoriesWithServices } from "@/lib/services/service.service";
import {
  getFeaturedReviews,
  getReviewStats,
} from "@/lib/services/review.service";
import { getGeneralFaqs } from "@/lib/services/faq.service";
import { siteConfig } from "@/lib/data/site-config";
import { heroSlideConfig } from "@/lib/data/hero-slides";
import { placeholderImage } from "@/lib/utils/placeholders";

export default async function HomePage() {
  const [
    creative,
    utility,
    processSteps,
    portfolioItems,
    categoriesWithServices,
    reviews,
    reviewStats,
    faqs,
  ] = await Promise.all([
    getCreativeCategories(),
    getUtilityCategories(),
    getProcessSteps(),
    getFeaturedPortfolioItems(),
    getCreativeCategoriesWithServices(),
    getFeaturedReviews(),
    getReviewStats(),
    getGeneralFaqs(),
  ]);

  // Intro slide (illustrated studio), then one slide per creative category.
  const slides: HeroSlide[] = [
    {
      id: "intro",
      label: "Scribes Creative Solutions",
      title: "Everything your brand needs, designed and printed under one roof",
      description:
        "Logos and business cards. Banners and shop signs. T-shirts, caps, mugs and stickers with your name on them. Tell us what you need and we'll design it, print it and hand it over.",
      image: null,
      alt: "A Scribes print studio with a banner, roll-up stand, T-shirts, mug and cap",
      href: "/portfolio",
      cta: "See our work",
      tone: "cream",
    },
    ...creative.map((c: { id: string; name: string; slug: string; description: string; heroImage?: string | null }, i: number): HeroSlide => {
      const cfg = heroSlideConfig[c.slug];
      return {
        id: c.slug,
        label: c.name,
        title: cfg?.title ?? c.name,
        description: cfg?.description ?? c.description,
        image: c.heroImage || cfg?.image || placeholderImage(`scribes-hero-${c.slug}`, 1600, 1200),
        alt: cfg?.alt ?? c.name,
        href: `/services/${c.slug}`,
        cta: `Explore ${c.name}`,
        tone: i % 2 === 0 ? "mist" : "cream",
      };
    }),
  ];

  const schema = localBusinessSchema({
    name: siteConfig.businessName,
    description: siteConfig.tagline,
    phone: siteConfig.phone,
    email: siteConfig.email,
    address: siteConfig.address,
    latitude: siteConfig.latitude,
    longitude: siteConfig.longitude,
    url: "https://scribescreative.co.ke",
    sameAs: [siteConfig.facebookUrl, siteConfig.instagramUrl, siteConfig.tiktokUrl].filter(Boolean) as string[],
    rating: reviewStats.count > 0 ? reviewStats.average : undefined,
    reviewCount: reviewStats.count > 0 ? reviewStats.count : undefined,
    services: categoriesWithServices.flatMap((c: { services: { name: string }[] }) =>
      c.services.map((s) => s.name)
    ),
  });
  const faqLd = faqs.length
    ? faqSchema(faqs.map((f: { question: string; answer: string }) => ({ question: f.question, answer: f.answer })))
    : null;

  return (
    <>
      <JsonLd data={schema} />
      {faqLd && <JsonLd data={faqLd} />}
      <Hero slides={slides} rating={reviewStats.average} reviewCount={reviewStats.count} />
      {/** @ts-ignore */}
      <CategoriesStrip creative={creative} utility={utility} />
      <ProcessFlow steps={processSteps} />
      <PortfolioPreview items={portfolioItems} />
      <ServicesOverview categories={categoriesWithServices} />
      <ReviewsSection
        reviews={reviews}
        averageRating={reviewStats.average}
        reviewCount={reviewStats.count}
      />
      <FaqSection faqs={faqs} />
      <ContactSection />
    </>
  );
}
