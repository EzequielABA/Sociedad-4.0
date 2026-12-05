"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { Chart, RawRecord } from "@/types/content";

const COLORS = ["#3CFFD0", "#9C7BFF", "#FFB548", "#F47D80", "#63B7FF"];

function label(value: unknown): string {
  return typeof value === "string" || typeof value === "number" ? String(value) : "";
}

function number(value: unknown): string {
  return typeof value === "number" ? new Intl.NumberFormat("es-DO", { maximumFractionDigits: 2 }).format(value) : label(value);
}

function metricText(item: RawRecord, unit?: string): string {
  if (typeof item.min === "number" && typeof item.max === "number") return `${number(item.min)}–${number(item.max)}${item.unit ?? unit ?? ""}`;
  if (typeof item.numerator === "number" && typeof item.denominator === "number") return `${number(item.numerator)} de ${number(item.denominator)}`;
  if (typeof item.value === "number") return `${item.operator ?? ""}${number(item.value)}${item.unit ?? unit ?? ""}`;
  return label(item.description);
}

function accessibleTable(chart: Chart, data: RawRecord[]) {
  const keys = [...new Set(data.flatMap((item) => Object.keys(item)))].filter((key) => key !== "description");
  return (
    <div className="chart-table-wrap">
      <table className="chart-table">
        <caption className="sr-only">Datos de «{chart.title}»</caption>
        <thead><tr>{keys.map((key) => <th scope="col" key={key}>{key === "label" ? "Categoría" : key === "value" ? `Valor${chart.unit ? ` (${chart.unit})` : ""}` : key}</th>)}</tr></thead>
        <tbody>{data.map((item, index) => <tr key={`${label(item.label)}-${index}`}>{keys.map((key) => <td key={key}>{typeof item[key] === "number" ? `${number(item[key])}${key === "value" && chart.unit ? ` ${chart.unit}` : ""}` : Array.isArray(item[key]) ? (item[key] as unknown[]).map(label).join(", ") : label(item[key])}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

function BarVisualization({ chart, data }: { chart: Chart; data: RawRecord[] }) {
  const numericKeys = [...new Set(data.flatMap((item) => Object.keys(item)))].filter((key) =>
    data.some((item) => typeof item[key] === "number") && !["rank", "min", "max", "numerator", "denominator"].includes(key),
  );
  const maximum = Math.max(...data.flatMap((item) => numericKeys.map((key) => Number(item[key] ?? 0))));
  const minimum = Math.min(...data.flatMap((item) => numericKeys.map((key) => Number(item[key] ?? 0))));
  const percentDomain = chart.unit === "%" && maximum <= 100 && minimum >= 0 ? [0, 100] : ["auto", "auto"];
  const stacked = chart.kind === "stacked-bar";
  return (
    <div className="chart-plot" role="img" aria-label={`${chart.title}. La tabla siguiente contiene los mismos datos.`}>
      <ResponsiveContainer width="100%" height={Math.max(250, Math.min(390, data.length * 48 + 70))}>
        <BarChart data={data} layout="vertical" margin={{ top: 8, right: 24, bottom: 8, left: 4 }}>
          <CartesianGrid stroke="#424242" strokeDasharray="3 5" horizontal={false} />
          <XAxis type="number" domain={percentDomain as [number | string, number | string]} tick={{ fill: "#c8c8c8", fontSize: 11 }} tickLine={false} axisLine={false} />
          <YAxis type="category" dataKey="label" width={148} tick={{ fill: "#ededed", fontSize: 11 }} tickLine={false} axisLine={false} />
          <Tooltip formatter={(value) => [`${number(value)}${chart.unit ? ` ${chart.unit}` : ""}`, ""]} contentStyle={{ background: "#202020", border: "1px solid #595959", borderRadius: 0, color: "#fff" }} />
          {numericKeys.length > 1 && <Legend wrapperStyle={{ color: "#e8e8e8", fontSize: 12 }} />}
          {numericKeys.map((key, index) => <Bar key={key} dataKey={key} name={key} fill={COLORS[index % COLORS.length]} radius={[0, 2, 2, 0]} stackId={stacked ? "total" : undefined} />)}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

function ContentVisualization({ chart, data }: { chart: Chart; data: RawRecord[] }) {
  if (chart.kind === "donut") {
    return (
      <div className="chart-donut-row">
        <div className="chart-plot chart-plot--donut" role="img" aria-label={`${chart.title}. La tabla siguiente contiene los mismos datos.`}>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart><Pie data={data} dataKey="value" nameKey="label" innerRadius={69} outerRadius={104} paddingAngle={3} stroke="#131313" strokeWidth={3}>{data.map((item, index) => <Cell key={label(item.label)} fill={COLORS[index % COLORS.length]} />)}</Pie><Tooltip formatter={(value) => [`${number(value)}${chart.unit ? ` ${chart.unit}` : ""}`, ""]} contentStyle={{ background: "#202020", border: "1px solid #595959", borderRadius: 0 }} /></PieChart>
          </ResponsiveContainer>
        </div>
        <ul className="chart-legend">{data.map((item, index) => <li key={label(item.label)}><span className="chart-swatch" style={{ background: COLORS[index % COLORS.length] }} /><span>{label(item.label)}</span><strong>{metricText(item, chart.unit)}</strong></li>)}</ul>
      </div>
    );
  }
  if (["bar", "grouped-bar", "diverging-bar", "ranking", "stacked-bar"].includes(chart.kind)) return <BarVisualization chart={chart} data={data} />;
  if (chart.kind === "timeline" || chart.kind === "steps") {
    return <ol className={`chart-timeline ${chart.kind === "steps" ? "chart-timeline--steps" : ""}`}>{data.map((item, index) => <li key={`${label(item.label)}-${index}`}><span className="chart-timeline__marker">{label(item.date) || String(index + 1).padStart(2, "0")}</span><div><strong>{label(item.label)}</strong>{item.description && <p>{label(item.description)}</p>}</div></li>)}</ol>;
  }
  if (chart.kind === "comparison") {
    if (data.some((item) => Array.isArray(item.items))) return <div className="comparison-columns">{data.map((item) => <section key={label(item.label)}><h4>{label(item.label)}</h4><ul>{(item.items as unknown[]).map((entry, index) => <li key={`${label(entry)}-${index}`}>{label(entry)}</li>)}</ul></section>)}</div>;
    const fields = [...new Set(data.flatMap((item) => Object.keys(item)))].filter((key) => key !== "label");
    return <div className="chart-table-wrap"><table className="comparison-table"><thead><tr><th scope="col">Aspecto</th>{fields.map((key) => <th scope="col" key={key}>{key === "capitalism" ? "Capitalismo" : key === "socialism" ? "Socialismo" : key}</th>)}</tr></thead><tbody>{data.map((item) => <tr key={label(item.label)}><th scope="row">{label(item.label)}</th>{fields.map((key) => <td key={key}>{label(item[key])}</td>)}</tr>)}</tbody></table></div>;
  }
  if (chart.kind === "quote") return <blockquote className="chart-quote"><p>“{label(data[0]?.text)}”</p></blockquote>;
  if (chart.kind === "cards") return <div className="chart-cards">{data.map((item, index) => <article key={`${label(item.label)}-${index}`}><span>{String(index + 1).padStart(2, "0")}</span><h4>{label(item.label)}</h4><p>{label(item.description)}</p></article>)}</div>;
  if (chart.kind === "range-kpi" || chart.kind === "threshold" || chart.kind === "kpi" || chart.kind === "ratio" || chart.kind === "scorecard") {
    return <div className={`chart-metrics chart-metrics--${chart.kind}`}>{data.map((item, index) => <article key={`${label(item.label)}-${index}`}><span className="chart-metric__label">{label(item.label)}</span><strong>{metricText(item, chart.unit)}</strong>{item.description && <p>{label(item.description)}</p>}</article>)}</div>;
  }
  return <p className="chart-unsupported">Visualización expresada en tabla de datos.</p>;
}

export function ChartRenderer({ chart, sourceRecords = [] }: { chart: Chart; sourceRecords?: RawRecord[] }) {
  const sources = sourceRecords.filter((source) => chart.sourceIds.includes(source.id));
  const data = Array.isArray(chart.data) ? chart.data : [];
  return (
    <figure className="data-figure" id={chart.id} data-chart-id={chart.id}>
      <div className="data-figure__head"><span className="eyebrow">VISUALIZACIÓN · {chart.period ?? ""}</span><span className="data-figure__kind">{chart.kind.replaceAll("-", " ")}</span></div>
      <h3>{chart.title}</h3>
      <ContentVisualization chart={chart} data={data} />
      {accessibleTable(chart, data)}
      <figcaption>
        {chart.unit && <span>Unidad: {chart.unit}. </span>}{chart.period && <span>Período: {chart.period}. </span>}{chart.note && <span>{chart.note} </span>}
        {chart.verificationStatus && <span className="chart-audit-status">Revisión ({chart.verificationDate ?? "sin fecha"}): {chart.verificationStatus}. </span>}
        {chart.verificationNote && <span>{chart.verificationNote} </span>}
        {chart.verificationEvidenceUrl && <span><a href={chart.verificationEvidenceUrl} target="_blank" rel="noreferrer">Abrir evidencia del cotejo ↗</a>. </span>}
        {sources.map((source) => <span key={source.id}>Fuente: <a href={source.url} target="_blank" rel="noreferrer">{source.urlLabel ?? source.title}</a> · {source.verificationStatus ?? "estado de verificación pendiente"}. </span>)}
        {chart.dataOrigin && <span>Procedencia editorial: {chart.dataOrigin}.</span>}
      </figcaption>
    </figure>
  );
}
