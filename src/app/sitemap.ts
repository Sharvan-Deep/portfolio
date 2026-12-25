import type { MetadataRoute } from "next";
import { portfolio } from "@/data/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: portfolio.siteUrl,
      lastModified: new Date("2026-12-24"),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${portfolio.siteUrl}/resume`,
      lastModified: new Date("2026-12-24"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
