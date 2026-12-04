import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { normalizeArticleMarkdown } from "../src/lib/markdown";
import type { Article, Chart } from "../src/types/content";

const root = process.cwd();
const articleIndex = JSON.parse(fs.readFileSync(path.join(root, "content", "articles.json"), "utf8")) as Array<Pick<Article, "id" | "title" | "bodyFile" | "kicker" | "chartIds">>;
const charts = JSON.parse(fs.readFileSync(path.join(root, "content", "charts.json"), "utf8")) as Array<Pick<Chart, "id" | "articleId" | "title" | "placementAnchor" | "kind" | "sourceIds" | "data">>;
const reports = articleIndex.map((article) => {
  const bodyPath = path.join(root, "content", article.bodyFile);
  const source = fs.readFileSync(bodyPath, "utf8");
  const articleCharts = charts.filter((chart) => chart.articleId === article.id);
  const normalized = normalizeArticleMarkdown(source, article.title, article.kicker, articleCharts);
  return {
    articleId: article.id,
    sourceFile: article.bodyFile,
    sourceSha256: "",
    transformations: normalized.removedLines,
    placedCharts: normalized.segments.filter((segment) => segment.type === "chart").map((segment) => segment.chartId),
    preservedMarkdownCharacters: normalized.segments.filter((segment) => segment.type === "markdown").reduce((sum, segment) => sum + segment.value.length, 0),
  };
});

for (const report of reports) {
  const source = fs.readFileSync(path.join(root, "content", report.sourceFile), "utf8");
  report.sourceSha256 = createHash("sha256").update(source).digest("hex");
}
const target = path.join(root, "content", "normalization-manifest.json");
fs.writeFileSync(target, `${JSON.stringify({ generatedAt: new Date().toISOString(), policy: "At render time remove only repeated article title/kicker, exact chart headings, and structured chart rows already represented in charts.json; preserve source references, notes, editorial prose and original Markdown files.", articles: reports }, null, 2)}\n`, "utf8");
console.log(`Registro de normalización: ${reports.length} artículos, ${reports.reduce((sum, item) => sum + item.transformations.length, 0)} líneas duplicadas, ${reports.reduce((sum, item) => sum + item.placedCharts.length, 0)} visualizaciones insertadas.`);
