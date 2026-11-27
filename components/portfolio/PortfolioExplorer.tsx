"use client";

import { useDeferredValue, useMemo, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Search, SearchX, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/data/site-config";
import { PortfolioCard, type CardItem } from "./PortfolioCard";

export interface ExplorerCategory {
  slug: string;
  name: string;
  description: string;
}

export interface ExplorerItem extends CardItem {
  id: string;
}

const OTHER: ExplorerCategory = {
  slug: "other",
  name: "More projects",
  description: "Other work from the studio.",
};

function Fade({ children, className }: { children: React.ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={{ opacity: 0, y: reduce ? 0 : 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function PortfolioExplorer({
  items,
  categories,
}: {
  items: ExplorerItem[];
  categories: ExplorerCategory[];
}) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<string>("all");
  const deferred = useDeferredValue(query);

  const groupsAll = useMemo(() => {
    const known = new Set(categories.map((c) => c.slug));
    const list = [...categories];
    if (items.some((i) => !i.category || !known.has(i.category.slug))) list.push(OTHER);
    return list;
  }, [categories, items]);

  const matchesQuery = (i: ExplorerItem, q: string) =>
    !q ||
    [i.title, i.clientName, i.description, i.category?.name].some((v) => v && v.toLowerCase().includes(q));

  const q = deferred.trim().toLowerCase();
  const slugOf = (i: ExplorerItem) =>
    i.category && categories.some((c) => c.slug === i.category!.slug) ? i.category.slug : "other";

  // Counts for the chips respect the search, so chips never promise empty results.
  const counts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const i of items) if (matchesQuery(i, q)) map[slugOf(i)] = (map[slugOf(i)] ?? 0) + 1;
    return map;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items, q, categories]);
  const totalMatches = Object.values(counts).reduce((a, b) => a + b, 0);

  const visibleGroups = groupsAll
    .filter((g) => active === "all" || g.slug === active)
    .map((g) => ({ group: g, items: items.filter((i) => slugOf(i) === g.slug && matchesQuery(i, q)) }))
    .filter((g) => g.items.length > 0);

  const filtering = q !== "" || active !== "all";
  const shown = visibleGroups.reduce((n, g) => n + g.items.length, 0);

  return (
    <div>
      {/* Sticky search + filters */}
      <div className="sticky top-16 z-30 border-y border-brand-dark/10 bg-white/90 backdrop-blur">
        <div className="mx-auto max-w-8xl px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-6">
            <label className="relative block lg:w-80 lg:shrink-0">
              <span className="sr-only">Search projects</span>
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-slate" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects, clients or services"
                className="w-full rounded-full border-2 border-brand-dark/10 bg-brand-paper py-2.5 pl-11 pr-10 font-body text-sm text-brand-dark placeholder:text-brand-slate/70 focus:border-brand-navy focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-brand-slate hover:bg-brand-dark/10"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </label>

            <div
              role="group"
              aria-label="Filter by service"
              className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0 lg:flex-wrap lg:overflow-visible lg:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {[{ slug: "all", name: "All work" }, ...groupsAll.filter((g) => items.some((i) => slugOf(i) === g.slug))].map((g) => {
                const n = g.slug === "all" ? totalMatches : counts[g.slug] ?? 0;
                const isActive = active === g.slug;
                return (
                  <button
                    key={g.slug}
                    type="button"
                    onClick={() => setActive(g.slug)}
                    aria-pressed={isActive}
                    disabled={n === 0 && !isActive}
                    className={cn(
                      "shrink-0 rounded-full px-4 py-2 font-body text-sm font-bold transition",
                      isActive
                        ? "bg-brand-dark text-white"
                        : "bg-brand-mist text-brand-dark hover:bg-brand-sky/30 disabled:opacity-40 disabled:hover:bg-brand-mist"
                    )}
                  >
                    {g.name}
                    <span className={cn("ml-1.5 text-xs font-semibold", isActive ? "text-white/70" : "text-brand-slate")}>
                      {n}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-8xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <p className="mb-10 font-body text-sm text-brand-slate" aria-live="polite">
          {filtering ? (
            <>
              Showing <strong className="text-brand-dark">{shown}</strong> of {items.length} projects
              {q && (
                <>
                  {" "}
                  for &ldquo;<strong className="text-brand-dark">{deferred.trim()}</strong>&rdquo;
                </>
              )}
              .{" "}
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setActive("all");
                }}
                className="font-bold text-brand-navy underline underline-offset-4"
              >
                Clear filters
              </button>
            </>
          ) : (
            <>{items.length} projects, grouped by service.</>
          )}
        </p>

        {visibleGroups.length === 0 ? (
          <div className="mx-auto max-w-md rounded-3xl bg-brand-mist px-6 py-14 text-center">
            <SearchX className="mx-auto h-10 w-10 text-brand-navy" />
            <h2 className="mt-4 font-display text-xl font-bold text-brand-dark">Nothing matches that search</h2>
            <p className="mt-2 font-body text-sm text-brand-slate">
              Try a shorter word, or clear the filters. If you&rsquo;re after something specific, we may have done it
              and not listed it yet.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setActive("all");
                }}
                className="rounded-full bg-brand-dark px-5 py-2.5 font-body text-sm font-bold text-white"
              >
                Show all work
              </button>
              <a
                href={`https://wa.me/${siteConfig.whatsappNumber}?text=Hi%20Scribes%2C%20do%20you%20do%20${encodeURIComponent(deferred.trim() || "this")}%3F`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-brand-amber px-5 py-2.5 font-body text-sm font-bold text-brand-dark"
              >
                <FaWhatsapp className="h-4 w-4" /> Ask us
              </a>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-16 sm:gap-20">
            {visibleGroups.map(({ group, items: groupItems }, gi) => {
              const useSpotlight = groupItems.length >= 3;
              return (
                <section key={group.slug} id={`group-${group.slug}`} aria-labelledby={`h-${group.slug}`}>
                  <Fade className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b-2 border-brand-dark/10 pb-5">
                    <div className="max-w-2xl">
                      <h2 id={`h-${group.slug}`} className="font-display text-3xl font-bold text-brand-dark sm:text-4xl">
                        {group.name}
                      </h2>
                      <p className="mt-2 font-body text-base text-brand-slate">{group.description}</p>
                    </div>
                    {group.slug !== "other" && (
                      <Link
                        href={`/services/${group.slug}`}
                        className="inline-flex items-center gap-1.5 font-body text-sm font-bold text-brand-navy hover:text-brand-dark"
                      >
                        See {group.name} services <ArrowRight className="h-4 w-4" />
                      </Link>
                    )}
                  </Fade>

                  <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                    {groupItems.map((item, i) => {
                      const spotlight = useSpotlight && i === 0;
                      return (
                        <Fade
                          key={item.id}
                          className={cn(spotlight && "sm:col-span-2 lg:row-span-2 lg:col-span-2")}
                        >
                          <PortfolioCard
                            item={item}
                            variant={spotlight ? "spotlight" : "standard"}
                            priority={gi === 0 && i < 3}
                            className={spotlight ? "h-full" : undefined}
                          />
                        </Fade>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
