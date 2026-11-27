"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { CloudinaryPresets, getCloudinaryBlurUrl, getCloudinaryUrl } from "@/lib/utils/cloudinary";

export interface GalleryImage {
  url: string;
  caption: string | null;
}

/**
 * Shop-style gallery: one large landscape image, a strip of thumbnails below.
 * Click a thumbnail to swap the main image. Click the main image (or the
 * expand button) for a full-screen view. Arrow keys and swipe work too.
 *
 * Every image stays mounted (stacked) so switching is instant and fades.
 */
export function ProjectGallery({ images, title }: { images: GalleryImage[]; title: string }) {
  const [index, setIndex] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const stripRef = useRef<HTMLDivElement>(null);
  const count = images.length;

  const go = useCallback((to: number) => setIndex(((to % count) + count) % count), [count]);

  // Keep the active thumbnail in view inside the strip (never scrolls the page).
  useEffect(() => {
    const strip = stripRef.current;
    const thumb = strip?.children[index] as HTMLElement | undefined;
    if (strip && thumb) {
      strip.scrollTo({ left: thumb.offsetLeft - strip.clientWidth / 2 + thumb.clientWidth / 2, behavior: "smooth" });
    }
  }, [index]);

  // Lightbox: Esc closes, arrows navigate, page scroll locked.
  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(false);
      if (e.key === "ArrowRight") go(index + 1);
      if (e.key === "ArrowLeft") go(index - 1);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [lightbox, index, go]);

  if (count === 0) return null;
  const current = images[index];

  return (
    <div
      onKeyDown={(e) => {
        if (lightbox) return; // the lightbox has its own key handling
        if (e.key === "ArrowRight") go(index + 1);
        if (e.key === "ArrowLeft") go(index - 1);
      }}
    >
      {/* Main image */}
      <motion.div
        onPanEnd={(_, info) => {
          if (info.offset.x < -60) go(index + 1);
          else if (info.offset.x > 60) go(index - 1);
        }}
        className="group relative aspect-[16/10] touch-pan-y overflow-hidden rounded-3xl bg-brand-dark shadow-xl shadow-brand-dark/10"
      >
        {images.map((img, i) => (
          <Image
            key={img.url + i}
            src={CloudinaryPresets.detail(img.url)}
            alt={img.caption ? `${title}: ${img.caption}` : `${title}, image ${i + 1} of ${count}`}
            fill
            priority={i === 0}
            placeholder="blur"
            blurDataURL={getCloudinaryBlurUrl(img.url)}
            sizes="(min-width: 1024px) 800px, 100vw"
            className={cn(
              "object-cover transition-opacity duration-500",
              i === index ? "opacity-100" : "pointer-events-none opacity-0"
            )}
          />
        ))}

        <button
          type="button"
          onClick={() => setLightbox(true)}
          aria-label="View full screen"
          className="absolute inset-0 cursor-zoom-in focus-visible:outline-offset-[-4px]"
        />

        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-brand-dark shadow-lg transition hover:bg-brand-amber lg:opacity-0 lg:group-hover:opacity-100 lg:focus-visible:opacity-100"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="Next image"
              className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-brand-dark shadow-lg transition hover:bg-brand-amber lg:opacity-0 lg:group-hover:opacity-100 lg:focus-visible:opacity-100"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-brand-dark/50 to-transparent" />
        {current.caption && (
          <span className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-white px-3.5 py-1.5 font-body text-xs font-bold text-brand-dark shadow">
            {current.caption}
          </span>
        )}
        <span className="pointer-events-none absolute bottom-4 right-4 flex items-center gap-2 rounded-full bg-brand-dark/80 px-3.5 py-1.5 font-body text-xs font-bold text-white backdrop-blur">
          <Maximize2 className="h-3.5 w-3.5" />
          {count > 1 ? `${index + 1} / ${count}` : "Full screen"}
        </span>
      </motion.div>

      {/* Thumbnails */}
      {count > 1 && (
        <div
          ref={stripRef}
          role="tablist"
          aria-label="Project images"
          className="mt-3 flex snap-x gap-3 overflow-x-auto pb-2 [scrollbar-width:thin]"
        >
          {images.map((img, i) => (
            <button
              key={img.url + i}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Show image ${i + 1}${img.caption ? `: ${img.caption}` : ""}`}
              onClick={() => setIndex(i)}
              className={cn(
                "relative aspect-[3/2] w-28 shrink-0 snap-start overflow-hidden rounded-xl ring-offset-2 transition sm:w-36",
                i === index ? "ring-[3px] ring-brand-amber" : "opacity-60 ring-0 hover:opacity-100"
              )}
            >
              <Image
                src={CloudinaryPresets.admin(img.url)}
                alt=""
                fill
                sizes="144px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {/* Full screen */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} images`}
          className="fixed inset-0 z-[100] flex flex-col bg-brand-dark/95 backdrop-blur-sm"
        >
          <div className="flex items-center justify-between px-4 py-3 text-white sm:px-6">
            <p className="font-body text-sm font-semibold">
              {title}
              {count > 1 && <span className="ml-3 text-white/60">{index + 1} / {count}</span>}
            </p>
            <button
              type="button"
              onClick={() => setLightbox(false)}
              aria-label="Close"
              autoFocus
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="relative min-h-0 flex-1" onClick={() => setLightbox(false)}>
            <Image
              src={getCloudinaryUrl(current.url, { width: 2000 })}
              alt={current.caption ?? title}
              fill
              sizes="100vw"
              className="object-contain p-2 sm:p-8"
            />
            {count > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    go(index - 1);
                  }}
                  aria-label="Previous image"
                  className="absolute left-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white text-brand-dark shadow-lg hover:bg-brand-amber"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    go(index + 1);
                  }}
                  aria-label="Next image"
                  className="absolute right-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white text-brand-dark shadow-lg hover:bg-brand-amber"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </>
            )}
          </div>
          {current.caption && (
            <p className="px-4 py-3 text-center font-body text-sm text-white/80">{current.caption}</p>
          )}
        </div>
      )}
    </div>
  );
}
