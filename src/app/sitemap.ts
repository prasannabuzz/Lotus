import type { MetadataRoute } from "next";
import { getArticles, industries, products, services, siteUrl } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, lastModified?: string) => ({
    url: `${siteUrl}${path}`,
    priority,
    ...(lastModified ? { lastModified } : {}),
  });

  return [
    page("/", 1),
    page("/about", 0.8),
    page("/services", 0.9),
    ...services.map((s) => page(`/services/${s.slug}`, 0.8)),
    page("/products", 0.9),
    ...products.map((p) => page(`/products/${p.slug}`, 0.8)),
    page("/industries", 0.7),
    ...industries.map((i) => page(`/industries/${i.slug}`, 0.6)),
    page("/work", 0.7),
    page("/insights", 0.7),
    ...getArticles().map((a) => page(`/insights/${a.slug}`, 0.6, a.date)),
    page("/contact", 0.8),
    page("/careers", 0.4),
    page("/privacy", 0.2),
    page("/terms", 0.2),
  ];
}
