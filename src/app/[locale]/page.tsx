import type { Metadata } from "next";
import { auth } from "@clerk/nextjs/server";
import { getTranslations } from "next-intl/server";
import { Link, redirect } from "@/lib/i18n/navigation";
import { routing } from "@/lib/i18n/routing";
import {
  SITE_NAME,
  SITE_URL,
  buildLocalizedUrl,
  buildPageMetadata,
} from "@/lib/seo/metadata";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface LandingPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: LandingPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "seo.home" });
  return buildPageMetadata({
    locale,
    path: "",
    title: t("title"),
    description: t("description"),
  });
}

/**
 * Structured data for the homepage. Only fields backed by the repo are
 * emitted — no prices, ratings, addresses or social profiles.
 */
function buildHomeJsonLd(locale: string, description: string) {
  const organizationId = `${SITE_URL}/#organization`;
  const inLanguage = [...routing.locales];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: SITE_NAME,
        legalName: "Amtariksha Tech Pvt Ltd",
        url: SITE_URL,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: SITE_URL,
        inLanguage,
        publisher: { "@id": organizationId },
      },
      {
        "@type": "WebApplication",
        "@id": `${SITE_URL}/#webapp`,
        name: SITE_NAME,
        url: buildLocalizedUrl(locale, ""),
        description,
        applicationCategory: "EducationalApplication",
        inLanguage,
        publisher: { "@id": organizationId },
      },
    ],
  };
}

export default async function LandingPage({ params }: LandingPageProps) {
  const { locale } = await params;

  const { userId } = await auth();
  if (userId) {
    redirect({ href: "/dashboard", locale });
  }

  const t = await getTranslations({ locale, namespace: "landing" });
  const td = await getTranslations({ locale, namespace: "dimensions" });
  const tSeo = await getTranslations({ locale, namespace: "seo.home" });
  const jsonLd = buildHomeJsonLd(locale, tSeo("description"));

  const features = [
    { key: "dimensions" as const, icon: "📊" },
    { key: "ai" as const, icon: "🤖" },
    { key: "multilingual" as const, icon: "🌐" },
    { key: "antiCheat" as const, icon: "🛡️" },
  ];

  const dimensions = [
    "grit_perseverance", "risk_tolerance", "proactivity", "eq_self_regulation",
    "growth_mindset", "integrity", "strategic_thinking", "collaboration",
    "self_efficacy", "innovativeness", "action_orientation", "physical_mental_vitality",
  ] as const;

  return (
    <div className="flex min-h-full flex-col">
      {/* "<" is escaped so no string value can close the script element. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />

      <main id="main-content" className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-border">
          <div className="mx-auto max-w-6xl px-4 py-24 text-center">
            <Badge variant="secondary" className="mb-4">
              {t("hero.badge")}
            </Badge>
            {/* Brand tagline; the descriptive line below is the page's one H1. */}
            <p className="text-xl font-semibold tracking-tight sm:text-2xl">
              {t("hero.title")}
            </p>
            <h1 className="mx-auto mt-3 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              {t("hero.h1")}
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
              {t("hero.subtitle")}
            </p>
            <div className="mt-10 flex items-center justify-center gap-4">
              <Link href="/sign-up">
                <Button size="lg" className="font-semibold">
                  {t("hero.cta")}
                </Button>
              </Link>
              <Link href="/astro/quick">
                <Button variant="outline" size="lg">
                  {t("hero.secondaryCta")}
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="border-b border-border py-20">
          <div className="mx-auto max-w-6xl px-4">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {features.map(({ key, icon }) => (
                <Card key={key} className="bg-card">
                  <CardContent className="pt-6">
                    <div className="text-3xl">{icon}</div>
                    {/* h2, not h3: these cards come before the page's first
                        h2, and a heading level must not be skipped. */}
                    <h2 className="mt-3 font-semibold">
                      {t(`features.${key}.title`)}
                    </h2>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {t(`features.${key}.description`)}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* 12 Dimensions */}
        <section className="border-b border-border py-20">
          <div className="mx-auto max-w-6xl px-4">
            <h2 className="text-center text-2xl font-bold">
              {t("audience.dimensionsTitle")}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-center text-muted-foreground">
              {t("audience.dimensionsSubtitle")}
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-2">
              {dimensions.map((dim) => (
                <Badge key={dim} variant="outline" className="px-3 py-1.5 text-sm">
                  {td(dim)}
                </Badge>
              ))}
            </div>
          </div>
        </section>

        {/* Audience */}
        <section className="py-20">
          <div className="mx-auto max-w-6xl px-4 text-center">
            <h2 className="text-2xl font-bold">{t("audience.title")}</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {(["students", "founders", "colleges", "employers"] as const).map(
                (key) => (
                  <Card key={key} className="bg-card">
                    <CardContent className="pt-6">
                      <p className="text-sm text-muted-foreground">
                        {t(`audience.${key}`)}
                      </p>
                    </CardContent>
                  </Card>
                )
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
