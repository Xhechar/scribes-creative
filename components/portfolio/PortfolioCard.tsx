import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { CloudinaryPresets, getCloudinaryBlurUrl } from "@/lib/utils/cloudinary";
import { placeholderImage } from "@/lib/utils/placeholders";

export interface CardItem {
  slug: string;
  title: string;
  description: string | null;
  clientName: string | null;
  category: { name: string; slug: string } | null;
  cover: string | null;
}

/**
 * Portfolio project card. Built for landscape photos: the image frame is 3:2
 * (standard) or fills its grid cell (spotlight) and crops with object-cover, so
 * any landscape upload fills it cleanly.
 */
export function PortfolioCard({
  item,
  variant = "standard",
  priority = false,
  className,
}: {
  item: CardItem;
  variant?: "standard" | "spotlight";
  priority?: boolean;
  className?: string;
}) {
  const src = item.cover || placeholderImage(`scribes-portfolio-${item.slug}`);

  if (variant === "spotlight") {
    return (
      <Link
        href={`/portfolio/${item.slug}`}
        className={cn(
          "group relative block min-h-[300px] overflow-hidden rounded-3xl bg-brand-dark shadow-xl shadow-brand-dark/10",
          className
        )}
      >
        <Image
          src={CloudinaryPresets.card(src)}
          alt={item.title}
          fill
          priority={priority}
          placeholder="blur"
          blurDataURL={getCloudinaryBlurUrl(src)}
          sizes="(min-width: 1024px) 760px, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-brand-dark/25 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
          {item.category && (
            <span className="rounded-full bg-white px-3 py-1 font-body text-xs font-bold text-brand-dark">
              {item.category.name}
            </span>
          )}
          <h3 className="mt-3 font-display text-2xl font-bold leading-tight text-white sm:text-3xl">{item.title}</h3>
          {item.description && (
            <p className="mt-2 line-clamp-2 max-w-xl font-body text-sm text-white/80 sm:text-base">
              {item.description}
            </p>
          )}
          <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand-amber px-4 py-2 font-body text-sm font-bold text-brand-dark transition-transform group-hover:translate-x-1">
            View project <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </Link>
    );
  }

  return (
    <Link href={`/portfolio/${item.slug}`} className={cn("group block", className)}>
      <div className="relative aspect-[3/2] overflow-hidden rounded-2xl bg-brand-mist ring-1 ring-brand-dark/5">
        <Image
          src={CloudinaryPresets.card(src)}
          alt={item.title}
          fill
          priority={priority}
          placeholder="blur"
          blurDataURL={getCloudinaryBlurUrl(src)}
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {item.category && (
          <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 font-body text-xs font-bold text-brand-dark shadow-sm">
            {item.category.name}
          </span>
        )}
        <span className="absolute bottom-3 right-3 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-brand-amber text-brand-dark opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight className="h-5 w-5" />
        </span>
      </div>
      <div className="mt-4">
        <h3 className="font-display text-lg font-bold leading-snug text-brand-dark transition-colors group-hover:text-brand-navy">
          {item.title}
        </h3>
        {item.clientName && <p className="mt-0.5 font-body text-sm font-semibold text-brand-navy">{item.clientName}</p>}
        {item.description && (
          <p className="mt-1 line-clamp-2 font-body text-sm leading-relaxed text-brand-slate">{item.description}</p>
        )}
      </div>
    </Link>
  );
}
