import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticlePage, AuthorPage, CategoryPage, CuriositiesPage, DataPage, NewsPage, SearchPage, SourcesPage, TeamPage, VideosPage, AboutPage } from "@/components/editorial/PageViews";
import { categoryByPath } from "@/lib/categories";
import { authorData, getArticleBySlug, rawArticles, routes } from "@/lib/content.server";

type RouteProps = { params: Promise<{ segments: string[] }>; searchParams: Promise<{ q?: string }> };
const canonicalBase = process.env.NEXT_PUBLIC_SITE_URL ? new URL(process.env.NEXT_PUBLIC_SITE_URL) : undefined;

function routePaths(): string[] {
  const fixed = routes.map((item) => item.path).filter((route: string) => !route.includes("["));
  const articleRoutes = rawArticles.map((article) => article.route);
  const profiles = authorData.authors.map((author) => `/equipo/${author.slug}`);
  return [...fixed, ...articleRoutes, ...profiles];
}

export const dynamicParams = false;

export function generateStaticParams() {
  return routePaths().map((route) => ({ segments: route.split("/").filter(Boolean) }));
}

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const { segments } = await params;
  const pathname = `/${segments.join("/")}`;
  const articleSlug = segments[0] === "articulos" ? segments[1] : undefined;
  const article = articleSlug ? getArticleBySlug(articleSlug) : undefined;
  const author = segments[0] === "equipo" && segments[1] ? authorData.authors.find((item) => item.slug === segments[1]) : undefined;
  const route = routes.find((item) => item.path === pathname);
  const title = article?.title ?? author?.name ?? route?.title ?? (segments[0] === "equipo" ? "Equipo editorial" : "Sociedad 4.0");
  const description = article?.subtitle ?? (author ? `Artículos y responsabilidades editoriales de ${author.name}.` : pathname === "/buscar" ? "Busca artículos, noticias y recursos de Sociedad 4.0." : "Revista académica de Historia Universal 101 del ITLA, edición diciembre de 2026.");
  const urlBase = process.env.NEXT_PUBLIC_SITE_URL;
  return {
    title,
    description,
    alternates: urlBase && pathname !== "/buscar" ? { canonical: new URL(pathname, urlBase).toString() } : undefined,
    openGraph: { title, description, type: article ? "article" : "website", images: canonicalBase && article ? [article.coverImage] : undefined },
    robots: pathname === "/buscar" ? { index: false, follow: false } : undefined,
  };
}

export default async function EditorialRoute({ params, searchParams }: RouteProps) {
  const [{ segments }, queryParams] = await Promise.all([params, searchParams]);
  const pathname = `/${segments.join("/")}`;
  if (segments[0] === "articulos" && segments[1] && segments.length === 2) {
    const article = getArticleBySlug(segments[1]);
    if (!article) notFound();
    return <ArticlePage article={article} />;
  }
  if (segments[0] === "equipo" && segments[1] && segments.length === 2) {
    const author = authorData.authors.find((item) => item.slug === segments[1]);
    if (!author) notFound();
    return <AuthorPage author={author} />;
  }
  if (categoryByPath.has(pathname)) return <CategoryPage pathname={pathname} />;
  if (pathname === "/noticias") return <NewsPage />;
  if (pathname === "/curiosidades") return <CuriositiesPage />;
  if (pathname === "/videos") return <VideosPage />;
  if (pathname === "/datos") return <DataPage />;
  if (pathname === "/sobre-nosotros") return <AboutPage />;
  if (pathname === "/equipo") return <TeamPage />;
  if (pathname === "/fuentes") return <SourcesPage />;
  if (pathname === "/buscar") return <SearchPage query={queryParams.q ?? ""} />;
  notFound();
}
