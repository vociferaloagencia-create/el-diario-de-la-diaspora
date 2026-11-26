import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/dashboard/",
        "/api/",
        "/login",
        "/forgot-password",
        "/no-access",
        "/preview-privada-diaspora",
      ],
    },
    sitemap: "https://www.eldiariodeladiaspora.com/sitemap.xml",
  };
}
