import "server-only";

import fs from "node:fs";
import path from "node:path";
import Fuse from "fuse.js";
import { categoryDefinitions } from "@/lib/categories";
import { normalizeArticleMarkdown, normalizeForMatch } from "@/lib/markdown";
import type { Article, Chart, ImageAttribution, RawRecord } from "@/types/content";

const root = process.cwd();
const contentRoot = path.join(root, "content");

function json<T>(file: string): T {
  return JSON.parse(fs.readFileSync(path.join(contentRoot, file), "utf8")) as T;
}

export const routes = json<RawRecord[]>("routes.json");
export const rawArticles = json<Article[]>("articles.json");
export const charts = json<Chart[]>("charts.json");
export const sources = json<{ publications: RawRecord[]; institutions: RawRecord[] }>("sources.json");
export const videos = json<{ title: string; subtitle: string; intro: string; items: RawRecord[]; podcasts: RawRecord[]; institutional: RawRecord[] }>("videos.json");
export const resources = json<RawRecord[]>("resources.json");
export const authorData = json<{ status: string; authors: RawRecord[] }>("authors.json");
export const documentaryAssets = json<ImageAttribution[]>("documentary-assets.json");
export const newsData = json<RawRecord[]>("news.json");
export const curiosityData = json<{ title: string; subtitle: string; intro: string; items: RawRecord[] }>("curiosities.json");
export const academicMarkdown = fs.readFileSync(path.join(contentRoot, "academic.md"), "utf8");
export const assetManifest = json<RawRecord[]>("assets-manifest.json");

const publicationById = new Map(sources.publications.map((item) => [item.id, item]));
const chartById = new Map(charts.map((item) => [item.id, item]));
const imageById = new Map(documentaryAssets.map((item) => [item.id, item]));
const coverByPath = new Map(assetManifest.map((item) => [item.coverImage, item]));

export interface ArticleView extends Article {
  normalized: ReturnType<typeof normalizeArticleMarkdown>;
}

function bodyFor(article: Article): string {
  const target = path.resolve(contentRoot, article.bodyFile);
  if (!target.startsWith(contentRoot + path.sep) || !fs.existsSync(target)) {
    throw new Error(`No se encontró ${article.bodyFile} para ${article.id}`);
  }
  return fs.readFileSync(target, "utf8");
}

export function getArticles(): ArticleView[] {
  return rawArticles.map((article) => {
    const body = bodyFor(article);
    const articleCharts = article.chartIds.map((id) => chartById.get(id)).filter((item): item is Chart => Boolean(item));
    return { ...article, body, normalized: normalizeArticleMarkdown(body, article.title, article.kicker, articleCharts) };
  });
}

export function getArticleBySlug(slug: string): ArticleView | undefined {
  return getArticles().find((article) => article.slug === slug);
}

export function getArticleById(id: string): ArticleView | undefined {
  return getArticles().find((article) => article.id === id);
}

export function getArticleSources(article: Article): RawRecord[] {
  return article.sourceIds.map((id) => publicationById.get(id)).filter((item): item is RawRecord => Boolean(item));
}

export function getSource(id: string): RawRecord | undefined {
  return publicationById.get(id);
}

export function getChart(id: string): Chart | undefined {
  return chartById.get(id);
}

export function getCategoryArticles(pathname: string): { main: ArticleView[]; related: ArticleView[] } {
  const definition = categoryDefinitions.find((item) => item.path === pathname);
  if (!definition) return { main: [], related: [] };
  const all = getArticles();
  return {
    main: definition.mainArticleIds.map((id) => all.find((article) => article.id === id)).filter((item): item is ArticleView => Boolean(item)),
    related: definition.relatedArticleIds.map((id) => all.find((article) => article.id === id)).filter((item): item is ArticleView => Boolean(item)),
  };
}

function localImageExists(asset: ImageAttribution | undefined): boolean {
  if (!asset) return false;
  const diskPath = path.join(root, "public", asset.targetPath.replace(/^\//, ""));
  return fs.existsSync(diskPath);
}

export function getNews(): Array<RawRecord & { image: string | null; imageAttribution?: ImageAttribution }> {
  return newsData.map((item) => {
    const asset = imageById.get(item.id);
    const image = typeof item.image === "string" ? item.image : asset && localImageExists(asset) ? asset.targetPath : null;
    return { ...item, image, imageAttribution: image ? asset : undefined };
  });
}

export function getCuriosities(): Array<RawRecord & { image: string | null; imageAttribution?: ImageAttribution }> {
  return curiosityData.items.map((item) => {
    const asset = imageById.get(item.id);
    const image = typeof item.image === "string" ? item.image : asset && localImageExists(asset) ? asset.targetPath : null;
    return { ...item, image, imageAttribution: image ? asset : undefined };
  });
}

export function getCover(coverImage: string): RawRecord | undefined {
  return coverByPath.get(coverImage);
}

export interface SearchResult {
  id: string;
  title: string;
  description: string;
  category: string;
  href: string;
  tags: string[];
  body: string;
}

export function getSearchIndex(): SearchResult[] {
  const articleResults = getArticles().map((article) => ({
    id: article.id,
    title: article.title,
    description: article.subtitle ?? "",
    category: article.category,
    href: article.route,
    tags: article.tags ?? [],
    body: `${article.kicker ?? ""} ${article.normalized.plainText}`,
  }));
  const newsResults = getNews().map((item) => ({
    id: item.id,
    title: item.title,
    description: item.whyItMatters ?? "",
    category: item.category,
    href: `/noticias#${item.id}`,
    tags: [item.category],
    body: [...(item.body ?? []), item.whyItMatters ?? ""].join(" "),
  }));
  const curiosityResults = getCuriosities().map((item) => ({
    id: item.id,
    title: item.title,
    description: `${item.category} · ${item.year}`,
    category: item.category,
    href: `/curiosidades#${item.id}`,
    tags: [item.category, item.year].filter(Boolean),
    body: (item.body ?? []).join(" "),
  }));
  const videoResults = videos.items.map((item) => ({
    id: item.id,
    title: item.title,
    description: item.descriptionOriginal ?? "",
    category: "Audiovisual",
    href: `/videos#${item.id}`,
    tags: ["video", "audiovisual"],
    body: item.descriptionOriginal ?? "",
  }));
  return [...articleResults, ...newsResults, ...curiosityResults, ...videoResults];
}

export function searchContent(query: string): SearchResult[] {
  const normalized = normalizeForMatch(query);
  if (!normalized) return [];
  const fuse = new Fuse(getSearchIndex(), {
    keys: ["title", "description", "category", "tags", "body"],
    threshold: 0.36,
    ignoreLocation: true,
    includeScore: true,
    getFn: (item, path) => {
      const value = Fuse.config.getFn(item, path);
      if (Array.isArray(value)) return value.map((entry) => typeof entry === "string" ? normalizeForMatch(entry) : entry);
      return typeof value === "string" ? normalizeForMatch(value) : value;
    },
  });
  return fuse.search(normalized).map((result) => result.item);
}
