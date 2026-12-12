import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { buildPageMetadata } from "@/lib/seo/metadata";

// page.tsx here is a client component and cannot export generateMetadata, so
// this route's metadata lives in a segment layout instead.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "seo.astroQuick" });
  return buildPageMetadata({
    locale,
    path: "/astro/quick",
    title: t("title"),
    description: t("description"),
  });
}

export default function AstroQuickLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
