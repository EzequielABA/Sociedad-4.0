import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const manifest = JSON.parse(await fs.readFile(path.join(root, "content", "sources.json"), "utf8"));
const grouped = new Map();

for (const source of manifest.publications) {
  if (!source.url) continue;
  const entry = grouped.get(source.url) ?? { url: source.url, records: [] };
  entry.records.push({ id: source.id, title: source.title, institution: source.institution });
  grouped.set(source.url, entry);
}

function cleanText(value) {
  return value?.replace(/<[^>]+>/g, " ").replace(/&nbsp;/gi, " ").replace(/&amp;/gi, "&")
    .replace(/&#39;|&apos;/gi, "'").replace(/&quot;/gi, '"').replace(/\s+/g, " ").trim() ?? null;
}

async function check(entry) {
  try {
    const response = await fetch(entry.url, {
      redirect: "follow",
      headers: {
        "user-agent": "Sociedad4-SourceAudit/1.0 (link availability check)",
        accept: "text/html,application/xhtml+xml,application/pdf;q=0.9,*/*;q=0.6",
      },
      signal: AbortSignal.timeout(12_000),
    });
    const contentType = response.headers.get("content-type") ?? "";
    let body = "";
    if (/text\/html|application\/xhtml\+xml/i.test(contentType) && response.body) {
      const reader = response.body.getReader();
      const chunks = [];
      let length = 0;
      while (length < 128_000) {
        const { done, value } = await reader.read();
        if (done) break;
        chunks.push(value);
        length += value.byteLength;
      }
      await reader.cancel().catch(() => {});
      body = new TextDecoder().decode(Buffer.concat(chunks.map((chunk) => Buffer.from(chunk))));
    } else {
      await response.body?.cancel().catch(() => {});
    }
    const title = cleanText(body.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]);
    const heading = cleanText(body.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1]);
    return {
      ...entry,
      httpStatus: response.status,
      outcome: response.ok ? "reachable" : "http_error",
      finalUrl: response.url,
      contentType: contentType.split(";")[0],
      pageTitle: title,
      h1: heading,
    };
  } catch (error) {
    return {
      ...entry,
      outcome: error?.name === "TimeoutError" ? "timeout" : "request_error",
      error: String(error?.message ?? error),
    };
  }
}

const queue = [...grouped.values()];
const results = new Array(queue.length);
let cursor = 0;
await Promise.all(Array.from({ length: 3 }, async () => {
  while (cursor < queue.length) {
    const index = cursor++;
    results[index] = await check(queue[index]);
  }
}));

const report = {
  checkedAt: new Date().toISOString(),
  recordCount: manifest.publications.length,
  uniqueUrlCount: queue.length,
  method: "GET, redirected URLs and HTML title/H1 inspected; link availability does not confirm factual accuracy",
  results,
};
const outputDir = path.join(root, "assets-review");
await fs.mkdir(outputDir, { recursive: true });
const outputPath = path.join(outputDir, "source-link-audit.json");
await fs.writeFile(outputPath, `${JSON.stringify(report, null, 2)}\n`, "utf8");

const counts = results.reduce((all, item) => {
  all[item.outcome] = (all[item.outcome] ?? 0) + 1;
  return all;
}, {});
console.log(`Audited ${report.recordCount} source records across ${report.uniqueUrlCount} unique URLs.`);
console.log(JSON.stringify(counts));
for (const item of results) {
  const ids = item.records.map((record) => record.id).join(",");
  console.log(`${ids}\t${item.httpStatus ?? item.outcome}\t${item.h1 ?? item.pageTitle ?? item.error ?? ""}\t${item.finalUrl ?? item.url}`);
}
console.log(`Report: ${path.relative(root, outputPath)}`);
