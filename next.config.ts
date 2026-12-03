import type { NextConfig } from "next";
import { LEGACY_REDIRECTS_ENABLED, legacyRedirects } from "./content/data";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // Old veola.co URLs → new routes (Website Guidelines p.19).
  // Disabled for the concept deployments; switch LEGACY_REDIRECTS_ENABLED on at launch.
  async redirects() {
    if (!LEGACY_REDIRECTS_ENABLED) return [];
    return legacyRedirects.map((r) => ({ ...r, permanent: true }));
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
