import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function robots(): MetadataRoute.Robots {
  // Keep search engines out until the placeholder text is replaced.
  const allow = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";
  return {
    rules: { userAgent: "*", ...(allow ? { allow: "/" } : { disallow: "/" }) },
    sitemap: new URL("/sitemap.xml", site.url).toString(),
  };
}
