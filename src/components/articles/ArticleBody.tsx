import ReactMarkdown, { type Components } from "react-markdown";
import Link from "next/link";
import remarkGfm from "remark-gfm";
import { ChartRenderer } from "@/components/charts/ChartRenderer";
import type { ArticleView } from "@/lib/content.server";
import { getArticleSources, getChart, getSource } from "@/lib/content.server";
import type { RawRecord } from "@/types/content";

const markdownComponents: Components = {
  a: ({ href, children }) => <a href={href} target={href?.startsWith("http") ? "_blank" : undefined} rel={href?.startsWith("http") ? "noreferrer" : undefined}>{children}</a>,
};

export function ArticleBody({ article }: { article: ArticleView }) {
  const sourceRecords = getArticleSources(article);
  const chartSources = article.chartIds.flatMap((id) => getChart(id)?.sourceIds.map((sourceId) => getSource(sourceId)).filter((source): source is RawRecord => Boolean(source)) ?? []);
  const allChartSources = [...sourceRecords, ...chartSources].filter((source, index, values) => values.findIndex((candidate) => candidate.id === source.id) === index);
  return <>
    <div className="prose-article" data-testid="article-body">
      {article.normalized.segments.map((segment, index) => segment.type === "chart" ? (() => {
        const chart = getChart(segment.chartId);
        return chart ? <ChartRenderer key={chart.id} chart={chart} sourceRecords={allChartSources} /> : null;
      })() : <ReactMarkdown key={`markdown-${index}`} remarkPlugins={[remarkGfm]} components={markdownComponents}>{segment.value}</ReactMarkdown>)}
    </div>
    <ArticleSources sources={sourceRecords} />
  </>;
}

export function ArticleSources({ sources }: { sources: RawRecord[] }) {
  return <section className="article-sources" aria-labelledby="article-sources-title"><div className="eyebrow">REFERENCIAS</div><h2 id="article-sources-title">Fuentes consultadas</h2>{sources.length ? <ol>{sources.map((source) => <li id={source.id} key={source.id}><a href={source.url} target="_blank" rel="noreferrer">{source.urlLabel ?? source.title}</a><span>{source.institution} · {source.verificationStatus ?? "Enlace recuperado; verificación pendiente."}</span></li>)}</ol> : <p>Las referencias de esta entrada están pendientes de consolidación editorial.</p>}<Link className="text-link" href="/fuentes">Consultar bibliografía completa</Link></section>;
}
