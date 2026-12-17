import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { productCategories } from "@/data/categories";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.siteUrl
    ? siteConfig.siteUrl.replace(/\/$/, "")
    : "http://localhost:3000";

  const staticRoutes = [
    "",
    "/about",
    "/products",
    "/industries",
    "/our-work",
    "/contact",
  ];

  const categoryRoutes = productCategories.map(
    (category) => `/products/${category.slug}`
  );

  return [...staticRoutes, ...categoryRoutes].map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: route.startsWith("/products") ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
