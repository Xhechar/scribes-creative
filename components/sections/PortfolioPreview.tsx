"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PortfolioCard, type CardItem } from "@/components/portfolio/PortfolioCard";

interface PortfolioItem {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  clientName: string | null;
  category: { name: string; slug: string } | null;
  images: { url: string }[];
}

export function PortfolioPreview({ items }: { items: PortfolioItem[] }) {
  const shouldReduceMotion = useReducedMotion();
  const cards: (CardItem & { id: string })[] = items.map((i) => ({
    id: i.id,
    slug: i.slug,
    title: i.title,
    description: i.description,
    clientName: i.clientName,
    category: i.category ? { name: i.category.name, slug: i.category.slug } : null,
    cover: i.images[0]?.url ?? null,
  }));

  return (
    <section className="bg-brand-paper py-20 sm:py-28">
      <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="font-display text-4xl font-extrabold leading-tight text-brand-dark sm:text-5xl">
              Work we&rsquo;re proud to put our name on.
            </h2>
            <p className="mt-4 font-body text-lg text-brand-slate">
              A few recent projects. Open any one to see the full photos and what we delivered.
            </p>
          </div>
          <Link
            href="/portfolio"
            className="hidden items-center gap-2 rounded-full bg-brand-dark px-6 py-3 font-body text-sm font-bold text-white transition hover:bg-brand-navy sm:inline-flex"
          >
            See all work <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: shouldReduceMotion ? 0 : (i % 3) * 0.08 }}
            >
              <PortfolioCard item={item} />
            </motion.div>
          ))}
        </div>

        <div className="mt-10 flex justify-center sm:hidden">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 rounded-full bg-brand-dark px-6 py-3 font-body text-sm font-bold text-white"
          >
            See all work <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
