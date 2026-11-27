import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ClipboardCheck } from "lucide-react";
import { CloudinaryPresets, getCloudinaryBlurUrl } from "@/lib/utils/cloudinary";
import { getServiceImage } from "@/lib/data/service-images";

export interface ServiceCardData {
  slug: string;
  name: string;
  description: string;
  image: string | null;
  priceFrom: number | null;
  priceUnit: string | null;
  requirements: string[];
}

/** Service tile with a landscape photo. Falls back to a placeholder until a real image is uploaded. */
export function ServiceCard({ service, categorySlug }: { service: ServiceCardData; categorySlug: string }) {
  const src = getServiceImage(service.slug, service.image);
  return (
    <Link
      href={`/services/${categorySlug}/${service.slug}`}
      className="group flex flex-col overflow-hidden rounded-3xl border border-brand-dark/10 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-dark/10"
    >
      <div className="relative aspect-[3/2] overflow-hidden bg-brand-mist">
        <Image
          src={CloudinaryPresets.card(src)}
          alt={service.name}
          fill
          placeholder="blur"
          blurDataURL={getCloudinaryBlurUrl(src)}
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {service.priceFrom ? (
          <span className="absolute left-3 top-3 rounded-full bg-brand-sun px-3 py-1 font-body text-xs font-bold text-brand-dark shadow-sm">
            From Ksh {service.priceFrom.toLocaleString()}
          </span>
        ) : null}
        <span className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-brand-dark shadow-lg transition group-hover:bg-brand-amber">
          <ArrowUpRight className="h-5 w-5" />
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-xl font-bold text-brand-dark">{service.name}</h3>
        <p className="mt-1.5 line-clamp-2 font-body text-sm leading-relaxed text-brand-slate">{service.description}</p>
        {service.requirements.length > 0 && (
          <p className="mt-4 flex items-center gap-2 border-t border-brand-dark/10 pt-4 font-body text-xs font-semibold text-brand-slate">
            <ClipboardCheck className="h-4 w-4 text-brand-navy" />
            {service.requirements.length} things to bring
          </p>
        )}
      </div>
    </Link>
  );
}