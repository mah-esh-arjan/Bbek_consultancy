import type { MetadataRoute } from "next";
import { nav } from "@/content/nav";
import { posts, site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    ...nav.flatMap((item) => (item.children ? item.children.map((c) => c.href) : [item.href!])),
    ...posts.map((p) => `/blog/${p.slug}`),
  ];
  return paths.map((path) => ({ url: new URL(path, site.url).toString() }));
}
