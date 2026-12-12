import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo/metadata";

// Every page lives under a locale prefix, so each rule is written as
// "/*/<segment>" to cover /en, /hi, /te, /ta and /kn alike.
//
// Sign-in and sign-up are deliberately NOT disallowed: they carry
// robots "noindex, nofollow", and a crawler blocked here never fetches the
// page to see that tag, so the URLs could still be indexed from links.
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
        disallow: ["/api/", ...SIGNED_IN_ROUTES],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
