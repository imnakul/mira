import type { MetadataRoute } from "next";
import { href, ITEMS } from "@/library/catalog";
import { SITE_URL } from "@/library/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "weekly", priority: 1 },
    // Retired pieces are left out: their pages say noindex.
    ...ITEMS.filter((x) => !x.off).map((x) => ({
      url: `${SITE_URL}${href(x)}`,
      lastModified: new Date(`${x.added}T00:00:00Z`),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
