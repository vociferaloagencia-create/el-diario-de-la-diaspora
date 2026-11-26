import type { MetadataRoute } from "next";
import { getAllArticles, getCategories } from "@/lib/firestore";

const BASE_URL = "https://www.eldiariodeladiaspora.com";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/`, lastModified: new Date(), changeFrequency: "hourly", priority: 1 },
    { url: `${BASE_URL}/quienes-somos`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE_URL}/contacto`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE_URL}/privacidad`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
    { url: `${BASE_URL}/terminos`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
  ];

  let categoryRoutes: MetadataRoute.Sitemap = [];
  let articleRoutes: MetadataRoute.Sitemap = [];

  try {
    const [categories, articles] = await Promise.all([
      getCategories(),
      getAllArticles(),
    ]);

    categoryRoutes = categories
      .filter((c) => c.slug && c.isVisible !== false)
      .map((c) => ({
        url: `${BASE_URL}/category/${encodeURIComponent(c.slug)}`,
        lastModified: new Date(),
        changeFrequency: "daily" as const,
        priority: 0.8,
      }));

    articleRoutes = articles
      .filter((a) => a.slug && a.status === "published")
      .map((a) => {
        const rawDate = a.updatedAt || a.publishedAt;
        let parsedDate = new Date();
        if (rawDate) {
          if (typeof rawDate === "string") {
            parsedDate = new Date(rawDate);
          } else if (typeof rawDate === "object" && "toDate" in rawDate && typeof rawDate.toDate === "function") {
            parsedDate = rawDate.toDate();
          }
        }
        return {
          url: `${BASE_URL}/articles/${encodeURIComponent(a.slug)}`,
          lastModified: Number.isNaN(parsedDate.getTime()) ? new Date() : parsedDate,
          changeFrequency: "weekly" as const,
          priority: 0.7,
        };
      });
  } catch (error) {
    console.error("Error generating dynamic sitemap entries:", error);
  }

  return [...staticRoutes, ...categoryRoutes, ...articleRoutes];
}
