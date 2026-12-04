import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { normalizeArticleMarkdown, normalizeForMatch } from "../src/lib/markdown";

const chart = { id: "viz-test", articleId: "article-test", title: "Conectividad", kind: "donut", placementAnchor: "ACCESO A INTERNET · 2026", sourceIds: [], data: [{ label: "Personas conectadas", value: 76, populationMillions: 6300 }, { label: "Personas desconectadas", value: 24, populationMillions: 2000 }], unit: "%" };

test("normaliza tildes y puntuación para búsqueda editorial", () => {
  assert.equal(normalizeForMatch("Inteligencia Artificial: ¿quién decide?"), "inteligencia artificial quien decide");
});

test("retira solo el título y el encabezado duplicados e inserta la figura en su posición", () => {
  const source = "# El futuro\n\nREPORTAJE / SOCIEDAD\n\nPárrafo íntegro con contexto y matices.\n\n## Acceso a internet · 2026\n\nPárrafo posterior.";
  const result = normalizeArticleMarkdown(source, "El futuro", "REPORTAJE / SOCIEDAD", [chart]);
  assert.deepEqual(result.removedLines.map((item) => item.reason), ["duplicate_article_title", "duplicate_article_kicker", "chart_title_rendered_in_component"]);
  assert.deepEqual(result.segments.map((item) => item.type), ["markdown", "chart", "markdown"]);
  assert.match(result.plainText, /Párrafo íntegro con contexto y matices/);
  assert.match(result.plainText, /Párrafo posterior/);
  assert.doesNotMatch(result.plainText, /Acceso a internet/);
});

test("conserva un ancla que forma parte de prosa y coloca la figura después de la línea", () => {
  const source = "El informe ACCESO A INTERNET · 2026 presenta una estimación.\n\nLa interpretación se conserva.";
  const result = normalizeArticleMarkdown(source, "Otro título", undefined, [chart]);
  assert.deepEqual(result.segments.map((item) => item.type), ["markdown", "chart", "markdown"]);
  assert.match(result.plainText, /El informe ACCESO A INTERNET/);
});

test("retira las filas de datos duplicadas, conserva la fuente y detiene la limpieza al empezar la prosa", () => {
  const source = [
    "ACCESO A INTERNET · 20266,300 M",
    "Personas conectadas",
    "2,000 M",
    "Personas desconectadas",
    "76 % conectado24 % desconectado",
    "Fuente: UIT, Facts and Figures 2026.",
    "La conectividad sigue distribuida de forma desigual entre las comunidades.",
  ].join("\n");
  const result = normalizeArticleMarkdown(source, "Otro título", undefined, [chart]);
  assert.deepEqual(result.segments.map((item) => item.type), ["chart", "markdown"]);
  assert.equal(result.removedLines.filter((item) => item.reason === "chart_data_rendered_in_component").length, 4);
  assert.match(result.plainText, /Fuente: UIT/);
  assert.match(result.plainText, /La conectividad sigue distribuida/);
  assert.doesNotMatch(result.plainText, /Personas conectadas|76%/);
});

test("limpia un bloque de cronología por entradas y mantiene intacta la explicación siguiente", () => {
  const timeline = {
    ...chart,
    title: "La evolución de la revolución",
    placementAnchor: "Línea de tiempo para la página web",
    kind: "timeline",
    data: [{ date: "1760–1840", label: "La era del vapor", description: "Mecanización, fábricas y transformación del trabajo." }],
  };
  const source = [
    "Línea de tiempo para la página web",
    "SOCIEDAD 4.0 / ARCHIVO HISTÓRICO",
    "La evolución de la revolución.",
    "1. 1760–1840 · Aproximadamente",
    "La era del vapor",
    "Mecanización, fábricas y transformación del trabajo.",
    "Comprender esta evolución ayuda a contextualizar el presente.",
  ].join("\n");
  const result = normalizeArticleMarkdown(source, "Otro título", undefined, [timeline]);
  assert.deepEqual(result.segments.map((item) => item.type), ["chart", "markdown"]);
  assert.match(result.plainText, /Comprender esta evolución ayuda a contextualizar el presente/);
  assert.doesNotMatch(result.plainText, /La era del vapor|1760|ARCHIVO HISTÓRICO/);
});

test("el artículo 01 integra sus figuras sin repetir las filas ni borrar fuentes o contexto", () => {
  const root = process.cwd();
  const articles = JSON.parse(fs.readFileSync(path.join(root, "content/articles.json"), "utf8")) as Array<{ id: string; title: string; kicker?: string; bodyFile: string; chartIds: string[] }>;
  const charts = JSON.parse(fs.readFileSync(path.join(root, "content/charts.json"), "utf8")) as Array<typeof chart>;
  const article = articles.find((item) => item.id === "article-01");
  assert.ok(article);
  const markdown = fs.readFileSync(path.join(root, "content", article.bodyFile), "utf8");
  const result = normalizeArticleMarkdown(markdown, article.title, article.kicker, charts.filter((item) => article.chartIds.includes(item.id)));
  const placed = result.segments.filter((item) => item.type === "chart").map((item) => item.chartId);
  assert.deepEqual(placed, article.chartIds);
  assert.doesNotMatch(result.plainText, /2,000 M Personas desconectadas|76 % conectado24 % desconectado/);
  assert.match(result.plainText, /Esta situación genera diferencias importantes/);
  assert.match(result.plainText, /Fuente: UIT, Facts and Figures 2026/);
});
