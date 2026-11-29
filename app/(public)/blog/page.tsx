import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getAllPosts } from "@/lib/services/post.service";
import type { PostSummary } from "@/types";
import {
  CloudinaryPresets,
  getCloudinaryBlurUrl,
} from "@/lib/utils/cloudinary";
import { placeholderImage } from "@/lib/utils/placeholders";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Branding tips, print guides, and business advice from Scribes Creative Solutions in Eldoret.",
};
export const dynamic = "force-dynamic";

function formatDate(date: Date | null) {
  if (!date) return "";
  return new Intl.DateTimeFormat("en-KE", { day: "numeric", month: "long", year: "numeric" }).format(new Date(date));
}

function Cover({ post, priority, sizes, className }: { post: PostSummary; priority?: boolean; sizes: string; className?: string }) {
  const src = post.coverImage || placeholderImage(`scribes-blog-${post.slug}`, 1600, 1000);
  return (
    <Image
      src={CloudinaryPresets.blogCard(src)}
      alt={post.title}
      fill
      priority={priority}
      placeholder="blur"
      blurDataURL={getCloudinaryBlurUrl(src)}
      sizes={sizes}
      className={className}
    />
  );
}

export default async function BlogPage() {
  const posts = (await getAllPosts()) as PostSummary[];
  const [latest, ...rest] = posts;

  return (
    <>
      <section className="relative isolate overflow-hidden bg-brand-cream">
        <div aria-hidden="true" className="absolute -right-20 -top-24 -z-10 h-72 w-72 rounded-full bg-brand-amber/25" />
        <div className="mx-auto max-w-8xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <h1 className="max-w-3xl font-display text-5xl font-extrabold leading-[1.05] text-brand-dark sm:text-6xl">
            Branding &amp; print insights.
          </h1>
          <p className="mt-5 max-w-xl font-body text-lg leading-relaxed text-brand-slate">
            Practical guides on building a brand, choosing print finishes, and getting your business found online.
          </p>
        </div>
      </section>

      <section className="bg-brand-paper py-12 sm:py-16">
        <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
          {posts.length === 0 ? (
            <p className="font-body text-base text-brand-slate">No posts yet. Check back soon.</p>
          ) : (
            <>
              {/* Latest post, featured */}
              <Link
                href={`/blog/${latest.slug}`}
                className="group grid overflow-hidden rounded-[2rem] bg-brand-dark shadow-xl shadow-brand-dark/15 lg:grid-cols-12"
              >
                <div className="relative aspect-[16/10] lg:col-span-7 lg:aspect-auto lg:min-h-[420px]">
                  <Cover
                    post={latest}
                    priority
                    sizes="(min-width: 1024px) 760px, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-5">
                  <span className="w-fit rounded-full bg-brand-sun px-3.5 py-1 font-body text-xs font-bold text-brand-dark">
                    Latest article
                  </span>
                  <h2 className="mt-5 font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
                    {latest.title}
                  </h2>
                  <p className="mt-4 line-clamp-4 font-body text-base leading-relaxed text-white/75">{latest.excerpt}</p>
                  <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
                    <span className="font-body text-sm text-white/60">{formatDate(latest.publishedAt)}</span>
                    {latest.tags.slice(0, 2).map((tag: string) => (
                      <span key={tag} className="rounded-full bg-white/10 px-3 py-1 font-body text-xs font-semibold text-white">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-brand-amber px-6 py-3 font-body text-sm font-bold text-brand-dark transition group-hover:translate-x-1">
                    Read the article <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>

              {rest.length > 0 && (
                <>
                  <h2 className="mb-8 mt-16 font-display text-2xl font-bold text-brand-dark sm:text-3xl">
                    More to read
                  </h2>
                  <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                    {rest.map((post: PostSummary) => (
                      <Link key={post.id} href={`/blog/${post.slug}`} className="group flex flex-col">
                        <div className="relative aspect-[3/2] overflow-hidden rounded-2xl bg-brand-mist ring-1 ring-brand-dark/5">
                          <Cover
                            post={post}
                            sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                          <span className="absolute bottom-3 right-3 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-brand-amber text-brand-dark opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                            <ArrowUpRight className="h-5 w-5" />
                          </span>
                        </div>
                        <div className="mt-4 flex flex-1 flex-col">
                          <div className="flex flex-wrap items-center gap-2">
                            {post.tags.slice(0, 2).map((tag: string) => (
                              <span
                                key={tag}
                                className="rounded-full bg-brand-sky/25 px-2.5 py-0.5 font-body text-xs font-bold text-brand-dark"
                              >
                                {tag}
                              </span>
                            ))}
                            <span className="font-body text-xs text-brand-slate">{formatDate(post.publishedAt)}</span>
                          </div>
                          <h3 className="mt-2 font-display text-xl font-bold leading-snug text-brand-dark transition-colors group-hover:text-brand-navy">
                            {post.title}
                          </h3>
                          <p className="mt-1.5 line-clamp-3 font-body text-sm leading-relaxed text-brand-slate">
                            {post.excerpt}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}