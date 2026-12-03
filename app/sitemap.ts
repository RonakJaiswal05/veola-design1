import type { MetadataRoute } from "next";
import { units, yarns } from "@/content/data";

const base =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/yarns",
    ...yarns.map((y) => `/yarns/${y.slug}`),
    "/why-veola",
    "/manufacturing",
    ...units.map((u) => `/manufacturing/${u.slug}`),
    "/quality-traceability",
    "/sustainability",
    "/about",
    "/resources",
    "/enquire",
    "/privacy",
    "/terms",
    "/cookies",
  ];
  return paths.map((p) => ({ url: `${base}${p}` }));
}
