import type { Chart } from "@/types/content";

export type BodySegment =
  | { type: "markdown"; value: string }
  | { type: "chart"; chartId: string };

export interface NormalizedArticle {
  segments: BodySegment[];
  removedLines: Array<{ line: number; reason: string; text: string }>;
  plainText: string;
}

export function normalizeForMatch(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("es-DO")
    .replace(/^\s{0,3}#{1,6}\s*/, "")
    .replace(/[>*_`~]/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

export function cleanMarkdownText(markdown: string): string {
  return markdown
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1 $2")
    .replace(/^\s{0,3}#{1,6}\s+/gm, "")
    .replace(/[*_~`>]/g, "")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function normalizeArticleMarkdown(
  markdown: string,
  articleTitle: string,
  kicker: string | undefined,
  charts: Chart[],
): NormalizedArticle {
  const input = markdown.replace(/\r\n?/g, "\n").split("\n");
  const removedLines: NormalizedArticle["removedLines"] = [];
  const segments: BodySegment[] = [];
  let current: string[] = [];
  const matched = new Set<string>();
  let titleRemoved = false;
  let kickerRemoved = false;
  let activeChart: Chart | undefined;
  const structuredAnchors = new Set(
    charts
      .filter((chart) => input.some((line) => normalizeForMatch(line).startsWith(normalizeForMatch(chart.placementAnchor))))
      .map((chart) => chart.id),
  );

  const chartText = (chart: Chart): string[] => {
    const values: string[] = [chart.title, chart.placementAnchor];
    const collect = (value: unknown) => {
      if (typeof value === "string") values.push(value);
      else if (typeof value === "number") values.push(String(value));
      else if (Array.isArray(value)) value.forEach(collect);
      else if (value && typeof value === "object") Object.values(value).forEach(collect);
    };
    collect(chart.data);
    return values.map(normalizeForMatch).filter(Boolean);
  };

  const isEditorialNote = (line: string) =>
    /^(?:fuente|nota|observaci[oó]n|estimaci[oó]n|comparaci[oó]n conceptual|s[ií]ntesis editorial|propuesta editorial|editorial de cierre|\*proyecci[oó]n|datos correspondientes|no equivale|no representa|la gr[aá]fica representa)\b/i.test(line.trim());

  const isChartMockLine = (line: string, chart: Chart): boolean => {
    const raw = line.trim().replace(/^\s*[-*+]\s+/, "").replace(/^\s*\d+[.)]\s*/, "").trim();
    if (!raw) return false;
    const normalized = normalizeForMatch(raw).replace(/\b(\d{1,3})\s+(\d{3})\b/g, "$1$2");
    const dataText = chartText(chart);
    if (dataText.includes(normalized)) return true;

    // The source Markdown also contains visual labels and values in one line,
    // such as "76 % conectado24 % desconectado". Recognize these compact rows
    // only when their words and numbers belong to this chart's structured data.
    const spaced = raw.replace(/(\d)(?=[\p{L}])/gu, "$1 ").replace(/([\p{L}])(?=\d)/gu, "$1 ");
    const tokens = normalizeForMatch(spaced).replace(/\b(\d{1,3})\s+(\d{3})\b/g, "$1$2").split(" ").filter(Boolean);
    const dataTokens = new Set(dataText.flatMap((value) => value.split(" ")));
    const generic = new Set(["de", "del", "la", "el", "los", "las", "y", "o", "en", "por", "cada", "mas", "menos", "puntos", "porcentuales", "conectado", "desconectado", "aproximadamente", "nivel", "fase", "brasil", "resto", "m", "millones", "porcentaje"]);
    const numericTokens = tokens.filter((token) => /^\d+(?:\.\d+)?$/.test(token));
    const allKnown = tokens.every((token) => dataTokens.has(token) || generic.has(token));
    return allKnown && (numericTokens.length > 0 || dataText.includes(normalized));
  };

  const isChartDecoration = (line: string) =>
    /^(?:sociedad 4\.0\s*\/|nivel\s+\d+|fase\s+\d+|l[ií]nea de tiempo para la p[aá]gina web$)/i.test(line.trim());

  const flush = () => {
    const value = current.join("\n").replace(/\n{3,}/g, "\n\n").trim();
    if (value) segments.push({ type: "markdown", value });
    current = [];
  };

  input.forEach((line, index) => {
    if (activeChart) {
      if (!line.trim()) activeChart = undefined;
      else if (isEditorialNote(line)) {
        current.push(line);
        return;
      } else if (isChartDecoration(line) || isChartMockLine(line, activeChart)) {
        removedLines.push({ line: index + 1, reason: "chart_data_rendered_in_component", text: line });
        return;
      } else {
        // A sentence or heading after the compact chart rows is editorial
        // content. Keep it and leave chart-cleanup mode immediately.
        activeChart = undefined;
      }
    }

    const normalized = normalizeForMatch(line);
    if (!titleRemoved && normalized && normalized === normalizeForMatch(articleTitle)) {
      titleRemoved = true;
      removedLines.push({ line: index + 1, reason: "duplicate_article_title", text: line });
      return;
    }
    if (!kickerRemoved && kicker && normalized && normalized === normalizeForMatch(kicker)) {
      kickerRemoved = true;
      removedLines.push({ line: index + 1, reason: "duplicate_article_kicker", text: line });
      return;
    }

    const chart = charts.find(
      (candidate) =>
        !matched.has(candidate.id) &&
        (normalized === normalizeForMatch(candidate.placementAnchor) || normalized.startsWith(normalizeForMatch(candidate.placementAnchor))),
    ) ?? charts.find(
      (candidate) =>
        !matched.has(candidate.id) &&
        !structuredAnchors.has(candidate.id) &&
        normalized.includes(normalizeForMatch(candidate.placementAnchor)),
    );
    if (chart) {
      matched.add(chart.id);
      const anchor = normalizeForMatch(chart.placementAnchor);
      const exact = normalized === anchor;
      const sourceLine = line.trim().replace(/^\s{0,3}#{1,6}\s*/, "");
      const rawStartsWithAnchor = normalizeForMatch(sourceLine).startsWith(anchor);
      if (exact || rawStartsWithAnchor) {
        removedLines.push({ line: index + 1, reason: "chart_title_rendered_in_component", text: line });
        activeChart = chart;
      } else {
        current.push(line);
      }
      flush();
      segments.push({ type: "chart", chartId: chart.id });
      return;
    }

    current.push(line);
  });

  flush();
  for (const chart of charts) {
    if (!matched.has(chart.id)) segments.push({ type: "chart", chartId: chart.id });
  }

  return {
    segments,
    removedLines,
    plainText: cleanMarkdownText(segments.filter((part): part is Extract<BodySegment, { type: "markdown" }> => part.type === "markdown").map((part) => part.value).join("\n")),
  };
}
