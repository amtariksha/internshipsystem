import { ImageResponse } from "next/og";

// Lives at the app root (not under [locale]) so it is served from
// /opengraph-image, which the proxy matcher excludes. Under [locale] it would
// sit behind Clerk's auth.protect() and social crawlers would be redirected to
// sign-in. Referenced by buildPageMetadata() in src/lib/seo/metadata.ts.
export const alt = "AEDHAS — Discover Your Entrepreneurial DNA";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0a0a0a",
          color: "#fafafa",
        }}
      >
        <div style={{ fontSize: 152, fontWeight: 700, letterSpacing: "-0.04em" }}>
          AEDHAS
        </div>
        <div style={{ marginTop: 28, fontSize: 50, color: "#a1a1aa" }}>
          Discover Your Entrepreneurial DNA
        </div>
      </div>
    ),
    { ...size },
  );
}
