"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  Palette,
  Printer,
  Heart,
  Shirt,
  Camera,
  Code2,
  Megaphone,
  Landmark,
  BookOpen,
  Globe,
  Star,
  Shield,
  Truck,
  Store,
  Music,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";
import type { NavCategory } from "@/types";
import { cn } from "@/lib/utils";

const iconMap: Record<string, LucideIcon> = {
  Palette, Printer, Heart, Shirt, Camera, Code2, Megaphone, Landmark,
  BookOpen, Globe, Star, Shield, Truck, Store, Music,
};

/**
 * "What we do": a compact, image-free quick-nav to the service lines.
 * Deliberately low-key so the hero and portfolio carry the visuals. Same
 * rounded cards, mist icon chips and orange hover as the rest of the site.
 * Walk-in (utility) services sit in the same grid with a dashed outline.
 */
export function CategoriesStrip({
  creative,
  utility,
}: {
  creative: NavCategory[];
  utility: NavCategory[];
}) {
  const reduce = useReducedMotion();
  const tiles = [
    ...creative.map((c) => ({ c, walkIn: false })),
    ...utility.map((c) => ({ c, walkIn: true })),
  ];

  return (
    <section id="what-we-do" className="scroll-mt-20 bg-brand-paper py-12 sm:py-14">
      <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-end justify-between gap-4">
          <h2 className="font-display text-2xl font-extrabold text-brand-dark sm:text-3xl">What we do</h2>
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.18em] text-brand-slate sm:block">
            {creative.length} service lines
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 lg:grid-cols-4">
          {tiles.map(({ c: category, walkIn }, i) => {
            const Icon = (category.icon && iconMap[category.icon]) || Palette;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: reduce ? 0 : 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.35, delay: reduce ? 0 : (i % 4) * 0.05 }}
              >
                <Link
                  href={`/services/${category.slug}`}
                  className={cn(
                    "group flex h-full items-center gap-3.5 rounded-2xl border p-3.5 transition duration-200 hover:-translate-y-0.5 hover:border-brand-amber/60 hover:shadow-md hover:shadow-brand-dark/5",
                    walkIn
                      ? "border-dashed border-brand-navy/25 bg-brand-mist/60"
                      : "border-brand-dark/10 bg-white"
                  )}
                >
                  <span className="inline-flex h-10 w-10 shrink-0 min-[480px]:h-11 min-[480px]:w-11 items-center justify-center rounded-xl bg-brand-mist text-brand-navy transition-colors group-hover:bg-brand-amber group-hover:text-brand-dark">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-body text-[0.95rem] font-semibold leading-tight text-brand-dark">
                      {category.name}
                    </span>
                    <span className="mt-0.5 hidden truncate font-body text-xs min-[480px]:block text-brand-slate">
                      {walkIn ? "Walk-in service" : category.description}
                    </span>
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-brand-navy/30 transition group-hover:text-brand-amber"
                    aria-hidden
                  />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}