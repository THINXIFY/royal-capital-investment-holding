import type { MetadataRoute } from "next";

import { availableRoutes } from "@/config/navigation";
import { site } from "@/config/site";

/** Every public page. /admin is deliberately not listed. */
export default function sitemap(): MetadataRoute.Sitemap {
  const { url } = site;
  if (!url) return [];
  return [...availableRoutes].map((path) => ({
    url: new URL(path, url).href,
  }));
}
