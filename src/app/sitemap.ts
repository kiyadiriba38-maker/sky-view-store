import type { MetadataRoute } from "next";

import appConfig from "@/lib/core/config";
import DAL from "@/lib/core/dal";
import { RoutePath } from "@/lib/core/types/types";

const PUBLIC_STORE_ROUTES = [
  "/shop",
  "/categories",
  "/deals",
  "/about",
  "/help",
  "/shipping",
  "/returns",
  "/privacy",
  "/contact",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = appConfig.BASE_URL.replace(/\/$/, "");
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: now, changeFrequency: "daily", priority: 1 },
    ...PUBLIC_STORE_ROUTES.map((route) => ({
      url: `${baseUrl}${route}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: route === "/shop" || route === "/categories" ? 0.9 : 0.6,
    })),
  ];

  try {
    const { products, categories, pages } = await DAL.querySitemapData();
    const home = pages.find((page) => page.slug === appConfig.HOME_SLUG);

    if (home) {
      entries[0] = {
        url: `${baseUrl}/`,
        lastModified: home.updatedAt,
        changeFrequency: "daily",
        priority: 1,
      };
    }

    entries.push(
      ...pages
        .filter((page) => page.slug !== appConfig.HOME_SLUG)
        .map((page) => ({
          url: `${baseUrl}/${encodeURIComponent(page.slug)}`,
          lastModified: page.updatedAt,
        })),
      ...categories.map((category) => ({
        url: `${baseUrl}/${RoutePath.category}/${encodeURIComponent(category.slug)}`,
        lastModified: category.updatedAt,
      })),
      ...products.map((product) => ({
        url: `${baseUrl}/${RoutePath.product}/${encodeURIComponent(product.slug)}`,
        lastModified: product.updatedAt,
      })),
    );
  } catch {
    // Keep the public storefront routes in the sitemap when the database is
    // temporarily unavailable or the CMS has not been populated yet.
  }

  const unique = new Map<string, MetadataRoute.Sitemap[number]>();
  for (const entry of entries) unique.set(entry.url, entry);
  return [...unique.values()];
}
