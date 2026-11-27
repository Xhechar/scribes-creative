"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowLeft, ArrowRight, Pause, Play, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { CloudinaryPresets, getCloudinaryBlurUrl } from "@/lib/utils/cloudinary";
import { HeroScene } from "./HeroScene";

export interface HeroSlide {
  id: string;
  /** Short name shown on the photo, e.g. "Branding & Identity" */
  label: string;
  title: string;
  description: string;
  /** Photo URL. null = show the illustrated studio scene instead. */
  image: string | null;
  alt: string;
  /** Where the main button goes, e.g. /services/branding-design */
  href: string;
  cta: string;
  tone: "cream" | "mist";
}

interface HeroProps {
  slides: HeroSlide[];
  /** Live average rating. Hidden unless there are reviews to back it up. */
  rating?: number;
  reviewCount?: number;
  /** Seconds each slide stays up. */
  slideSeconds?: number;
}

type Status = "wait" | "enter" | "leave";

const EASE = [0.2, 0.7, 0.2, 1] as const;

const toneBg = { cream: "bg-brand-cream", mist: "bg-brand-mist" } as const;
const toneBlock = { cream: "bg-brand-sky/60", mist: "bg-brand-amber/50" } as const;

function textVariants(reduce: boolean | null): Variants {
  const off = reduce ? 0 : 56;
  return {
    wait: { opacity: 0, x: -off, transition: { duration: 0 } },
    enter: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: { duration: reduce ? 0.2 : 0.65, ease: EASE, delay: reduce ? 0 : 0.35 + i * 0.09 },
    }),
    leave: { opacity: 0, x: reduce ? 0 : 36, transition: { duration: reduce ? 0.1 : 0.35, ease: "easeIn" } },
  };
}

function imageVariants(reduce: boolean | null): Variants {
  const off = reduce ? 0 : 140;
  return {
    wait: { opacity: 0, x: off, transition: { duration: 0 } },
    enter: {
      opacity: 1,
      x: 0,
      transition: { duration: reduce ? 0.2 : 0.8, ease: EASE, delay: reduce ? 0 : 0.25 },
    },
    leave: { opacity: 0, x: reduce ? 0 : -70, transition: { duration: reduce ? 0.1 : 0.45, ease: "easeIn" } },
  };
}

export function Hero({ slides, rating, reviewCount, slideSeconds = 7 }: HeroProps) {
  const reduce = useReducedMotion();
  const count = slides.length;
  const [active, setActive] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [userPaused, setUserPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);

  const paused = userPaused || hovering || focusWithin;
  const autoplay = !reduce && count > 1;
  const showRating = typeof rating === "number" && rating > 0 && (reviewCount ?? 0) > 0;

  const go = useCallback(
    (to: number) => {
      const next = ((to % count) + count) % count;
      if (next === active) return;
      setPrev(active);
      setActive(next);
    },
    [active, count]
  );

  const statusOf = (i: number): Status => (i === active ? "enter" : i === prev ? "leave" : "wait");
  const tv = textVariants(reduce);
  const iv = imageVariants(reduce);
  const current = slides[active];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="What we do"
      className="relative isolate overflow-hidden"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocus={() => setFocusWithin(true)}
      onBlur={() => setFocusWithin(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(active + 1);
        if (e.key === "ArrowLeft") go(active - 1);
      }}
    >
      <h1 className="sr-only">Scribes Creative Solutions: design, printing and branding in Nairobi</h1>

      {/* Background wash cross-fades between slides */}
      {slides.map((s, i) => (
        <div
          key={s.id}
          aria-hidden="true"
          className={cn(
            "absolute inset-0 -z-10 transition-opacity duration-700",
            toneBg[s.tone],
            i === active ? "opacity-100" : "opacity-0"
          )}
        />
      ))}

      <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
        <div className="grid min-h-[calc(100svh-4rem)] items-center gap-8 py-10 lg:grid-cols-12 lg:gap-12 lg:py-14">
          {/* ───────── Text ───────── */}
          <div className="lg:col-span-5">
            <div className="grid" aria-live={paused ? "polite" : "off"}>
              {slides.map((s, i) => {
                const status = statusOf(i);
                const isActive = i === active;
                return (
                  <div
                    key={s.id}
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`${i + 1} of ${count}: ${s.label}`}
                    aria-hidden={!isActive}
                    inert={!isActive}
                    className={cn("col-start-1 row-start-1", !isActive && "pointer-events-none")}
                  >
                    <motion.h2
                      custom={0}
                      variants={tv}
                      initial="wait"
                      animate={status}
                      className="font-display text-4xl font-extrabold leading-[1.05] text-balance text-brand-dark sm:text-5xl xl:text-[3.4rem]"
                    >
                      {s.title}
                    </motion.h2>
                    <motion.p
                      custom={1}
                      variants={tv}
                      initial="wait"
                      animate={status}
                      className="mt-5 max-w-lg font-body text-base leading-relaxed text-brand-slate sm:text-lg"
                    >
                      {s.description}
                    </motion.p>
                    <motion.div
                      custom={2}
                      variants={tv}
                      initial="wait"
                      animate={status}
                      className="mt-8 flex flex-wrap gap-3"
                    >
                      <Link
                        href={s.href}
                        className="inline-flex items-center gap-2 rounded-full bg-brand-amber px-6 py-3 font-body text-sm font-bold text-brand-dark shadow-lg shadow-brand-amber/30 transition hover:-translate-y-0.5 hover:bg-brand-amber/90"
                      >
                        {s.cta}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                      <Link
                        href="/contact"
                        className="inline-flex items-center rounded-full border-2 border-brand-dark/15 bg-white/60 px-6 py-3 font-body text-sm font-bold text-brand-dark transition hover:border-brand-dark hover:bg-white"
                      >
                        Get a free quote
                      </Link>
                    </motion.div>
                  </div>
                );
              })}
            </div>

            {/* Controls */}
            <div className="mt-10 flex items-center gap-4">
              <ol className="flex flex-1 gap-2" aria-label="Choose a slide">
                {slides.map((s, i) => (
                  <li key={s.id} className="flex-1">
                    <button
                      type="button"
                      onClick={() => go(i)}
                      aria-label={`Show ${s.label}`}
                      aria-current={i === active}
                      className="group block w-full py-2"
                    >
                      <span className="relative block h-1.5 overflow-hidden rounded-full bg-brand-dark/15 transition-colors group-hover:bg-brand-dark/25">
                        {i < active && <span className="absolute inset-0 bg-brand-dark" />}
                        {i === active &&
                          (autoplay ? (
                            <span
                              key={active}
                              className="hero-progress absolute inset-0 bg-brand-dark"
                              style={{
                                animationDuration: `${slideSeconds}s`,
                                animationPlayState: paused ? "paused" : "running",
                              }}
                              onAnimationEnd={() => go(active + 1)}
                            />
                          ) : (
                            <span className="absolute inset-0 bg-brand-dark" />
                          ))}
                      </span>
                    </button>
                  </li>
                ))}
              </ol>

              <div className="flex items-center gap-2">
                {autoplay && (
                  <button
                    type="button"
                    onClick={() => setUserPaused((p) => !p)}
                    aria-label={userPaused ? "Play slideshow" : "Pause slideshow"}
                    className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-brand-dark/15 bg-white/70 text-brand-dark transition hover:border-brand-dark"
                  >
                    {userPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => go(active - 1)}
                  aria-label="Previous slide"
                  className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-brand-dark/15 bg-white/70 text-brand-dark transition hover:border-brand-dark"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => go(active + 1)}
                  aria-label="Next slide"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-dark text-white transition hover:bg-brand-navy"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1 font-body text-sm text-brand-slate">
              {showRating && (
                <p className="flex items-center gap-2">
                  <span className="flex" aria-hidden="true">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-brand-sun text-brand-sun" />
                    ))}
                  </span>
                  <span>
                    <strong className="font-bold text-brand-dark">{rating!.toFixed(1)}</strong> from {reviewCount}{" "}
                    reviews
                  </span>
                </p>
              )}
              <p>Walk-in studio in Nairobi</p>
            </div>
          </div>

          {/* ───────── Image ───────── */}
          <motion.div
            className="relative order-first touch-pan-y lg:order-last lg:col-span-7"
            onPanEnd={(_, info) => {
              if (info.offset.x < -60) go(active + 1);
              else if (info.offset.x > 60) go(active - 1);
            }}
          >
            <div
              aria-hidden="true"
              className={cn(
                "absolute inset-0 translate-x-3 translate-y-3 rounded-[28px] transition-colors duration-700 sm:translate-x-5 sm:translate-y-5",
                toneBlock[current.tone]
              )}
            />
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[28px] bg-white shadow-2xl shadow-brand-dark/15">
              {slides.map((s, i) => {
                const isActive = i === active;
                return (
                  <motion.div
                    key={s.id}
                    variants={iv}
                    initial="wait"
                    animate={statusOf(i)}
                    aria-hidden={!isActive}
                    className="absolute inset-0"
                  >
                    {s.image ? (
                      <Image
                        src={CloudinaryPresets.hero(s.image)}
                        alt={s.alt}
                        fill
                        priority={i <= 1}
                        placeholder="blur"
                        blurDataURL={getCloudinaryBlurUrl(s.image)}
                        sizes="(min-width: 1280px) 760px, (min-width: 1024px) 56vw, 100vw"
                        className="object-cover"
                      />
                    ) : (
                      <HeroScene className="block h-full w-full object-cover" />
                    )}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-brand-dark/45 to-transparent" />
                    <span className="absolute bottom-4 left-4 rounded-full bg-white px-4 py-1.5 font-body text-xs font-bold text-brand-dark shadow-lg sm:bottom-5 sm:left-5 sm:text-sm">
                      {s.label}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}