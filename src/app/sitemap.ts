import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { hubs, races, regions } from "@/data/races";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/races/",
    "/calendar/",
    "/about/",
    ...hubs.map((h) => `/sport/${h.slug}/`),
    ...regions.map((g) => `/regions/${g.slug}/`),
    ...races.map((r) => `/races/${r.slug}/`),
  ];
  return paths.map((p) => ({ url: `${site.url}${p}` }));
}
