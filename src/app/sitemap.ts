import type { MetadataRoute } from "next";
import { routing } from "@/lib/i18n/routing";
import { buildAlternates, buildLocalizedUrl } from "@/lib/seo/metadata";

// Indexable public pages only. Sign-in and sign-up are noindex, so they are
// deliberately not listed.
const PUBLIC_PATHS = ["", "/astro/quick", "/astro/full", "/privacy", "/terms"];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const entries: MetadataRoute.Sitemap = [];

  for (const path of PUBLIC_PATHS) {
    for (const locale of routing.locales) {
      entries.push({
        url: buildLocalizedUrl(locale, path),
        lastModified,
        changeFrequency: path === "" ? "weekly" : "monthly",
        priority: path === "" ? 1.0 : 0.7,
        // hreflang for all five locales plus x-default.
        alternates: { languages: buildAlternates(locale, path).languages },
      });
    }
  }

  return entries;
}
