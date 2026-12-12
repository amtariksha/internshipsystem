import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo/metadata";

// Every page lives under a locale prefix, so each rule is written as
// "/*/<segment>" to cover /en, /hi, /te, /ta and /kn alike.
const AUTH_ROUTES = ["/*/sign-in", "/*/sign-up"];

const SIGNED_IN_ROUTES = [
  "/*/dashboard",
  "/*/onboarding",
  "/*/start",
  "/*/session/",
  "/*/complete/",
  "/*/domain/",
  "/*/ai-collab/",
  "/*/college",
  "/*/employer",
  "/*/reports/",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", ...AUTH_ROUTES, ...SIGNED_IN_ROUTES],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
