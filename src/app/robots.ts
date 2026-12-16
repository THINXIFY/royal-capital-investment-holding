import type { MetadataRoute } from "next";

import { site } from "@/config/site";

/** Disallows all crawling until NEXT_PUBLIC_ALLOW_INDEXING === "true". */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: site.allowIndexing
      ? { userAgent: "*", allow: "/" }
      : { userAgent: "*", disallow: "/" },
    ...(site.allowIndexing && site.url
      ? { sitemap: new URL("/sitemap.xml", site.url).href }
      : {}),
  };
}
