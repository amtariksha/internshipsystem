import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import createMiddleware from "next-intl/middleware";
import { NextResponse } from "next/server";
import { routing } from "@/lib/i18n/routing";

const intlMiddleware = createMiddleware(routing);

const isPublicRoute = createRouteMatcher([
  "/",
  "/:locale",
  "/:locale/sign-in(.*)",
  "/:locale/sign-up(.*)",
  "/:locale/astro(.*)",
  "/:locale/consent(.*)",
  "/:locale/privacy",
  "/:locale/terms",
  "/api(.*)",
]);

export default clerkMiddleware(async (auth, req) => {
  const { pathname } = req.nextUrl;

  // Skip i18n middleware for API routes — they don't use locale prefixes
  if (pathname.startsWith("/api")) {
    return NextResponse.next();
  }

  if (!isPublicRoute(req)) {
    await auth.protect();
  }

  return intlMiddleware(req);
});

export const config = {
  matcher: [
    // Root metadata files (robots.txt, sitemap.xml, manifest.json, llms.txt,
    // opengraph-image, twitter-image, icon, apple-icon) must bypass this proxy:
    // the locale middleware otherwise 307s them to /en/<file>, which is a 404.
    // The lookahead is evaluated right after the leading "/" and each name is
    // "$"-anchored, so only these exact root paths are excluded — never a
    // /:locale/... page, and never a longer path that merely starts with one.
    "/((?!_next|(?:robots\\.txt|sitemap\\.xml|manifest\\.json|llms\\.txt|opengraph-image|twitter-image|apple-icon|icon)$|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
  ],
};
