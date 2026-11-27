interface JsonLdProps {
  data: Record<string, unknown> | Record<string, unknown>[];
}

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

// ── Schema builders ────────────────────────────────────────────────────────

export function localBusinessSchema({
  name,
  description,
  phone,
  email,
  address,
  latitude,
  longitude,
  url,
  sameAs = [],
  rating,
  reviewCount,
  services = [],
}: {
  name: string;
  description: string;
  phone: string;
  email: string;
  address: string;
  latitude: number;
  longitude: number;
  url: string;
  /** Social profile URLs: helps search engines and AI assistants confirm who you are. */
  sameAs?: string[];
  rating?: number;
  reviewCount?: number;
  /** Service names, listed in the offer catalogue so AI assistants know what you sell. */
  services?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ProfessionalService"],
    "@id": `${url}/#business`,
    name,
    description,
    url,
    telephone: phone,
    email,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Eldoret",
      addressCountry: "KE",
      streetAddress: address,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude,
      longitude,
    },
    areaServed: { "@type": "City", name: "Eldoret" },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday",],
        opens: "08:30",
        closes: "19:30",
      },
      { "@type": "OpeningHoursSpecification", dayOfWeek: "Sunday", opens: "09:30", closes: "19:00" },
    ],
    sameAs,
    ...(rating && reviewCount
      ? { aggregateRating: { "@type": "AggregateRating", ratingValue: rating.toFixed(1), reviewCount } }
      : {}),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Creative Services",
      itemListElement: services.map((n) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: n },
      })),
    },
  };
}

export function serviceSchema({
  name,
  description,
  url,
  providerName,
}: {
  name: string;
  description: string;
  url: string;
  providerName: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url,
    provider: {
      "@type": "LocalBusiness",
      name: providerName,
    },
    areaServed: {
      "@type": "City",
      name: "Eldoret",
    },
  };
}

export function blogPostingSchema({
  title,
  excerpt,
  url,
  publishedAt,
  updatedAt,
  authorName,
  publisherName,
  imageUrl,
}: {
  title: string;
  excerpt: string;
  url: string;
  publishedAt: Date;
  updatedAt: Date;
  authorName: string;
  publisherName: string;
  imageUrl?: string | null;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description: excerpt,
    url,
    datePublished: publishedAt.toISOString(),
    dateModified: updatedAt.toISOString(),
    author: { "@type": "Person", name: authorName },
    publisher: { "@type": "Organization", name: publisherName },
    ...(imageUrl ? { image: imageUrl } : {}),
  };
}

export function breadcrumbSchema(crumbs: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: c.url,
    })),
  };
}

/** FAQ rich results, and the question/answer pairs AI assistants quote from. */
export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function creativeWorkSchema({
  name,
  description,
  url,
  images,
  creatorName,
  clientName,
  datePublished,
}: {
  name: string;
  description?: string | null;
  url: string;
  images: string[];
  creatorName: string;
  clientName?: string | null;
  datePublished?: Date;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name,
    url,
    ...(description ? { description } : {}),
    ...(images.length ? { image: images } : {}),
    creator: { "@type": "Organization", name: creatorName },
    ...(clientName ? { sponsor: { "@type": "Organization", name: clientName } } : {}),
    ...(datePublished ? { datePublished: datePublished.toISOString() } : {}),
  };
}

export function itemListSchema(name: string, items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      url: it.url,
    })),
  };
}
