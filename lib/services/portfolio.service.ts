import prisma from "@/lib/prisma";

export async function getFeaturedPortfolioItems() {
  return prisma.portfolioItem.findMany({
    where: { isFeatured: true },
    orderBy: { displayOrder: "asc" },
    include: {
      category: true,
      images: { orderBy: { order: "asc" }, take: 1 },
    },
  });
}

export async function getAllPortfolioItems() {
  return prisma.portfolioItem.findMany({
    orderBy: { displayOrder: "asc" },
    include: {
      category: true,
      images: { orderBy: { order: "asc" }, take: 1 },
    },
  });
}

export async function getPortfolioItemBySlug(slug: string) {
  return prisma.portfolioItem.findUnique({
    where: { slug },
    include: {
      category: true,
      images: { orderBy: { order: "asc" } },
      // Services delivered on this project (shown as chips on the project page)
      services: { include: { service: { include: { category: true } } } },
    },
  });
}

/** Other projects from the same service category, for "More work like this". */
export async function getRelatedPortfolioItems(categoryId: string | null, excludeSlug: string, take = 3) {
  if (!categoryId) return [];
  return prisma.portfolioItem.findMany({
    where: { categoryId, slug: { not: excludeSlug } },
    orderBy: { displayOrder: "asc" },
    take,
    include: { category: true, images: { orderBy: { order: "asc" }, take: 1 } },
  });
}

/** Projects linked to a given service, for "See it in action" on service pages. */
export async function getPortfolioItemsByService(serviceId: string, take = 3) {
  return prisma.portfolioItem.findMany({
    where: { services: { some: { serviceId } } },
    orderBy: { displayOrder: "asc" },
    take,
    include: { category: true, images: { orderBy: { order: "asc" }, take: 1 } },
  });
}

export async function getPortfolioItemsByCategory(categoryId: string) {
  return prisma.portfolioItem.findMany({
    where: { categoryId },
    orderBy: { displayOrder: "asc" },
    include: {
      category: true,
      images: { orderBy: { order: "asc" }, take: 1 },
    },
  });
}
