import type { Metadata } from "next";
import { routing } from "@/lib/i18n/routing";

export const SITE_URL = "https://aedhas.com";
export const SITE_NAME = "AEDHAS";

/** Served by the file-convention route at src/app/opengraph-image.tsx. */
export const OG_IMAGE = {
  url: `${SITE_URL}/opengraph-image`,
  width: 1200,
  height: 630,
  alt: "AEDHAS — Discover Your Entrepreneurial DNA",
} as const;

const OG_LOCALES: Record<string, string> = {
  en: "en_IN",
  hi: "hi_IN",
  te: "te_IN",
  ta: "ta_IN",
  kn: "kn_IN",
};

/** "" for the locale root, otherwise "/segment/..." with no trailing slash. */
function normalizePath(path: string): string {
  const trimmed = path.replace(/^\/+|\/+$/g, "");
  return trimmed ? `/${trimmed}` : "";
}

/** Absolute URL of `path` in `locale`, e.g. https://aedhas.com/hi/astro/full. */
export function buildLocalizedUrl(locale: string, path: string): string {
  return `${SITE_URL}/${locale}${normalizePath(path)}`;
}

export interface PageAlternates {
  canonical: string;
  languages: Record<string, string>;
}

/**
 * Self-referencing canonical plus hreflang alternates for the same path in
 * every locale. Metadata is merged shallowly, so a page that does not set its
 * own `alternates` inherits the layout's — which is how every sub-page ended up
 * declaring the locale homepage as its canonical.
 *
 * x-default points at the default locale: the bare root only 307s there, and
 * hreflang targets should resolve with a 200.
 */
export function buildAlternates(locale: string, path: string): PageAlternates {
  const languages: Record<string, string> = {};
  for (const loc of routing.locales) {
    languages[loc] = buildLocalizedUrl(loc, path);
  }
  languages["x-default"] = buildLocalizedUrl(routing.defaultLocale, path);

  return { canonical: buildLocalizedUrl(locale, path), languages };
}

export interface PageMetadataInput {
  locale: string;
  path: string;
  /** Full title including the brand suffix; emitted as-is. */
  title: string;
  description?: string;
  noindex?: boolean;
}

/** Per-route title, description, canonical, hreflang, Open Graph and Twitter. */
export function buildPageMetadata({
  locale,
  path,
  title,
  description,
  noindex = false,
}: PageMetadataInput): Metadata {
  const alternates = buildAlternates(locale, path);

  return {
    // `absolute` opts out of the layout's "%s | AEDHAS" template — these
    // titles already carry the brand.
    title: { absolute: title },
    ...(description ? { description } : {}),
    alternates,
    openGraph: {
      title,
      ...(description ? { description } : {}),
      url: alternates.canonical,
      siteName: SITE_NAME,
      locale: OG_LOCALES[locale] ?? OG_LOCALES.en,
      type: "website",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      ...(description ? { description } : {}),
      images: [OG_IMAGE.url],
    },
    ...(noindex ? { robots: { index: false, follow: false } } : {}),
  };
}
