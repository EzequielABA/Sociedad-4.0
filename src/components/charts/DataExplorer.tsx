"use client";

import { useMemo, useState } from "react";
import { ChartRenderer } from "@/components/charts/ChartRenderer";
import type { Chart, RawRecord } from "@/types/content";

export function DataExplorer({ charts, sourceRecords }: { charts: Chart[]; sourceRecords: RawRecord[] }) {
  const [articleId, setArticleId] = useState("all");
  const articleOptions = useMemo(() => [...new Set(charts.map((item) => item.articleId))], [charts]);
  const visible = articleId === "all" ? charts : charts.filter((chart) => chart.articleId === articleId);
  return <>
    <div className="data-filter"><label htmlFor="data-article-filter">Explorar por artículo</label><select id="data-article-filter" value={articleId} onChange={(event) => setArticleId(event.target.value)}><option value="all">Todos los artículos · 44 visualizaciones</option>{articleOptions.map((id) => <option value={id} key={id}>{id}</option>)}</select><span aria-live="polite">{visible.length} visualizaciones</span></div>
    <div className="data-catalog">{visible.map((chart) => <ChartRenderer key={chart.id} chart={chart} sourceRecords={sourceRecords} />)}</div>
  </>;
}
