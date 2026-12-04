import type { MetadataRoute } from "next";
import { authorData, rawArticles, routes } from "@/lib/content.server";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL;
  if (!base) return [];
  const paths = ["/", ...routes.map((item) => item.path).filter((route: string) => !route.includes("[")), ...rawArticles.map((article) => article.route), ...authorData.authors.map((author) => `/equipo/${author.slug}`)];
  return [...new Set(paths)].map((pathname) => ({ url: new URL(pathname, base).toString(), changeFrequency: "monthly", priority: pathname === "/" ? 1 : 0.6 }));
}
