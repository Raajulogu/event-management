import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { SITE_CONFIG } from "@/data/site-config";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("max");

  return [
    {
      url: SITE_CONFIG.brand.siteUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
