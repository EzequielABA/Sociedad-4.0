import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';

const root = process.cwd();
const errors = [];
const read = (name) => {
  try { return JSON.parse(fs.readFileSync(path.join(root, 'content', name), 'utf8')); }
  catch (error) { errors.push(`${name}: JSON inválido (${error.message})`); return null; }
};
const exists = (relative) => fs.existsSync(path.join(root, relative.replace(/^\//, '')));
const ids = (rows, label) => {
  const seen = new Set();
  for (const row of rows ?? []) {
    if (!row?.id) { if (!row?.title) errors.push(`${label}: registro sin id ni título`); continue; }
    else if (seen.has(row.id)) errors.push(`${label}: id duplicado ${row.id}`);
    else seen.add(row.id);
  }
  return seen;
};
const normalized = (s) => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/^\s{0,3}#{1,6}\s*/, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const validUrl = (url) => { try { return ['http:', 'https:'].includes(new URL(url).protocol); } catch { return false; } };

const articles = read('articles.json') ?? [];
const news = read('news.json') ?? [];
const curiosities = read('curiosities.json')?.items ?? [];
const videos = read('videos.json') ?? {};
const charts = read('charts.json') ?? [];
const sources = read('sources.json')?.publications ?? [];
const resources = read('resources.json') ?? [];
const routes = read('routes.json') ?? [];
const authors = read('authors.json')?.authors ?? [];
const documentary = read('documentary-assets.json') ?? [];
const coverManifest = read('assets-manifest.json') ?? [];
const normalizationManifest = (() => {
  try { return JSON.parse(fs.readFileSync(path.join(root, 'content', 'normalization-manifest.json'), 'utf8')); }
  catch (error) { errors.push(`normalization-manifest.json: manifiesto inexistente o inválido (${error.message})`); return null; }
})();

const articleIds = ids(articles, 'articles.json');
ids(news, 'news.json');
ids(curiosities, 'curiosities.json');
const chartIds = ids(charts, 'charts.json');
const sourceIds = ids(sources, 'sources.json');
ids(videos.items, 'videos.json/items');
ids(resources, 'resources.json');
ids(authors, 'authors.json');

if (articles.length !== 12) errors.push(`articles.json: esperados 12; encontrados ${articles.length}`);
if (news.length !== 8) errors.push(`news.json: esperados 8; encontrados ${news.length}`);
if (curiosities.length !== 12) errors.push(`curiosities.json/items: esperados 12; encontrados ${curiosities.length}`);
if (charts.length !== 44) errors.push(`charts.json: esperados 44; encontrados ${charts.length}`);
if (sources.length !== 81) errors.push(`sources.json/publications: esperados 81; encontrados ${sources.length}`);
if (documentary.length !== 20) errors.push(`documentary-assets.json: esperados 20; encontrados ${documentary.length}`);
if (routes.length !== 17) errors.push(`routes.json: esperadas 17 rutas; encontradas ${routes.length}`);
if ((videos.items ?? []).length !== 9) errors.push(`videos.json/items: esperados 9; encontrados ${(videos.items ?? []).length}`);
if ((videos.podcasts ?? []).length !== 1) errors.push(`videos.json/podcasts: esperado 1; encontrado ${(videos.podcasts ?? []).length}`);
if ((videos.institutional ?? []).length !== 3) errors.push(`videos.json/institutional: esperados 3; encontrados ${(videos.institutional ?? []).length}`);
if (resources.length !== 6) errors.push(`resources.json: esperados 6; encontrados ${resources.length}`);

const articleById = new Map(articles.map((item) => [item.id, item]));
for (const article of articles) {
  const bodyPath = path.resolve(root, 'content', article.bodyFile ?? '');
  if (!article.bodyFile || !bodyPath.startsWith(path.resolve(root, 'content') + path.sep) || !fs.existsSync(bodyPath)) {
    errors.push(`${article.id}.bodyFile (${article.bodyFile ?? 'ausente'}): archivo inexistente o fuera de content/`);
  }
  if (!exists(path.join('public', article.coverImage ?? '').replaceAll('\\', '/'))) errors.push(`${article.id}.coverImage: no existe ${article.coverImage}`);
  for (const sourceId of article.sourceIds ?? []) if (!sourceIds.has(sourceId)) errors.push(`${article.id}.sourceIds: ${sourceId} no existe en sources.json`);
  for (const chartId of article.chartIds ?? []) if (!chartIds.has(chartId)) errors.push(`${article.id}.chartIds: ${chartId} no existe en charts.json`);
  for (const authorId of article.authorIds ?? []) if (!authors.some((item) => item.id === authorId)) errors.push(`${article.id}.authorIds: ${authorId} no existe en authors.json`);
  if (!article.route?.startsWith('/articulos/')) errors.push(`${article.id}.route: ruta inválida ${article.route}`);
  const markdown = fs.existsSync(bodyPath) ? fs.readFileSync(bodyPath, 'utf8') : '';
  for (const chartId of article.chartIds ?? []) {
    const chart = charts.find((item) => item.id === chartId);
    if (!chart || chart.articleId !== article.id) errors.push(`${article.id}.chartIds: relación bidireccional inválida para ${chartId}`);
    else if (!normalized(markdown).includes(normalized(chart.placementAnchor))) errors.push(`${article.id}/${chartId}.placementAnchor: no aparece en ${article.bodyFile}`);
  }
}
for (const author of authors) {
  if (!author.name || !author.slug || !Array.isArray(author.articleIds) || !Array.isArray(author.responsibilities)) {
    errors.push(`${author.id ?? 'authors.json'}: faltan nombre, slug, artículos o responsabilidades`);
    continue;
  }
  for (const articleId of author.articleIds) {
    const article = articleById.get(articleId);
    if (!article) errors.push(`${author.id}.articleIds: ${articleId} no existe`);
    else if (!(article.authorIds ?? []).includes(author.id)) errors.push(`${author.id}.articleIds: ${articleId} no lo registra como autor`);
  }
  if (author.photoConsentStatus === 'consentimiento_confirmado') {
    if (!author.photo || !exists(path.join('public', author.photo).replaceAll('\\', '/'))) errors.push(`${author.id}.photo: consentimiento confirmado pero falta el archivo local`);
  } else if (author.photo) {
    errors.push(`${author.id}.photo: no debe exponerse una foto sin consentimiento confirmado`);
  }
}
for (const article of articles) {
  for (const authorId of article.authorIds ?? []) {
    const author = authors.find((item) => item.id === authorId);
    if (author && !(author.articleIds ?? []).includes(article.id)) errors.push(`${article.id}.authorIds: falta relación inversa en ${authorId}.articleIds`);
  }
}
for (const chart of charts) {
  if (!articleById.has(chart.articleId)) errors.push(`${chart.id}.articleId: ${chart.articleId} no existe`);
  else if (!(articleById.get(chart.articleId).chartIds ?? []).includes(chart.id)) errors.push(`${chart.id}: falta en ${chart.articleId}.chartIds`);
  for (const sourceId of chart.sourceIds ?? []) if (!sourceIds.has(sourceId)) errors.push(`${chart.id}.sourceIds: ${sourceId} no existe`);
  if (!chart.kind || !chart.data || !chart.placementAnchor) errors.push(`${chart.id}: faltan kind, data o placementAnchor`);
}
for (const item of news) {
  for (const sourceId of item.sourceIds ?? []) if (!sourceIds.has(sourceId)) errors.push(`${item.id}.sourceIds: ${sourceId} no existe`);
  if (!item.image) errors.push(`${item.id}.image: falta imagen documental integrada`);
  else if (!exists(path.join('public', item.image).replaceAll('\\', '/'))) errors.push(`${item.id}.image: no existe ${item.image}`);
}
for (const item of curiosities) {
  for (const sourceId of item.sourceIds ?? []) if (!sourceIds.has(sourceId)) errors.push(`${item.id}.sourceIds: ${sourceId} no existe`);
  if (!item.image) errors.push(`${item.id}.image: falta imagen documental integrada`);
  else if (!exists(path.join('public', item.image).replaceAll('\\', '/'))) errors.push(`${item.id}.image: no existe ${item.image}`);
}
for (const item of [...sources, ...resources, ...news, ...curiosities]) {
  const url = item.url ?? item.sourceUrl;
  if (url && !validUrl(url)) errors.push(`${item.id ?? item.title}.url: URL inválida ${url}`);
}
for (const source of sources) {
  if (!source.verificationStatus || /no_reverificado/i.test(source.verificationStatus)) errors.push(`${source.id}.verificationStatus: falta un estado legible y actualizado`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(source.verificationDate ?? '')) errors.push(`${source.id}.verificationDate: falta fecha ISO de cotejo`);
  if (!['reachable', 'http_error', 'request_error'].includes(source.linkAuditOutcome)) errors.push(`${source.id}.linkAuditOutcome: estado de acceso no registrado`);
  if (!source.linkAuditNote) errors.push(`${source.id}.linkAuditNote: falta explicación del resultado de acceso`);
  if (source.linkAuditOutcome !== 'reachable' && !validUrl(source.verificationEvidenceUrl)) errors.push(`${source.id}.verificationEvidenceUrl: falta evidencia institucional alternativa`);
}
for (const route of routes) if (!route.path?.startsWith('/') || route.path === '/') errors.push(`routes.json: ruta inválida ${route.path}`);
for (const item of videos.items ?? []) {
  if (!item.youtubeId || item.url !== `https://www.youtube.com/watch?v=${item.youtubeId}`) errors.push(`${item.id}: URL o youtubeId no coinciden`);
  for (const articleId of item.articleIds ?? []) if (!articleIds.has(articleId)) errors.push(`${item.id}.articleIds: ${articleId} no existe`);
}
for (const item of documentary) {
  if (!validUrl(item.sourcePage) || !validUrl(item.downloadUrl)) errors.push(`${item.id}: sourcePage/downloadUrl inválido`);
  if (!item.author || !item.license || !item.caption || !item.alt || !item.targetPath) errors.push(`${item.id}: faltan autor, licencia, pie, alt o targetPath`);
  if (item.targetPath.startsWith('/images/news/') !== (item.category === 'news')) errors.push(`${item.id}.targetPath: categoría no coincide con ${item.targetPath}`);
  if (!item.downloadUrl || !validUrl(item.downloadUrl)) errors.push(`${item.id}.downloadUrl: URL original inválida`);
  if (item.status?.startsWith('integrated_local')) {
    const localPath = path.join(root, 'public', item.targetPath.replace(/^\//, ''));
    if (!fs.existsSync(localPath)) errors.push(`${item.id}: figura integrada sin archivo ${item.targetPath}`);
    else {
      const header = fs.readFileSync(localPath).subarray(0, 12).toString('ascii');
      if (path.extname(localPath).toLowerCase() !== '.webp' || header.slice(0, 4) !== 'RIFF' || header.slice(8, 12) !== 'WEBP') errors.push(`${item.id}: ${item.targetPath} no es un WebP válido`);
    }
    if (item.status !== 'integrated_local_not_approved_for_publication') errors.push(`${item.id}.status: las imágenes locales requieren revisión de derechos antes de aprobar publicación`);
    if (!item.visualReview?.result || !item.visualReview?.scope || !item.visualReview?.publicationRights || !item.visualReview?.derivative) errors.push(`${item.id}.visualReview: faltan alcance, revisión visual, derechos o datos de transformación`);
  }
}
for (const cover of coverManifest) if (!exists(path.join('public', cover.coverImage).replaceAll('\\', '/'))) errors.push(`assets-manifest.json/${cover.coverImage}: falta archivo de portada`);

if (normalizationManifest) {
  const manifestArticles = new Map((normalizationManifest.articles ?? []).map((item) => [item.articleId, item]));
  if (manifestArticles.size !== articles.length) errors.push(`normalization-manifest.json: esperados ${articles.length} artículos; encontrados ${manifestArticles.size}`);
  for (const article of articles) {
    const entry = manifestArticles.get(article.id);
    if (!entry) { errors.push(`normalization-manifest.json/${article.id}: falta registro`); continue; }
    const body = fs.readFileSync(path.join(root, 'content', article.bodyFile), 'utf8');
    const digest = createHash('sha256').update(body).digest('hex');
    if (entry.sourceSha256 !== digest) errors.push(`normalization-manifest.json/${article.id}: sourceSha256 desactualizado`);
    const placed = entry.placedCharts ?? [];
    if (placed.length !== article.chartIds.length || new Set(placed).size !== placed.length || article.chartIds.some((chartId) => placed.filter((id) => id === chartId).length !== 1)) errors.push(`normalization-manifest.json/${article.id}.placedCharts: cada figura debe quedar insertada exactamente una vez`);
  }
}

const expectedPaths = new Set([...routes.map((item) => item.path), ...articles.map((item) => item.route)]);
if (expectedPaths.size !== routes.length + articles.length) errors.push('Hay rutas repetidas entre rutas fijas y artículos.');

if (errors.length) {
  console.error(`Validación de contenido: ${errors.length} error(es)`);
  for (const error of errors) console.error(` - ${error}`);
  process.exitCode = 1;
} else {
  console.log(`Validación correcta: 12 artículos, 8 noticias, 12 curiosidades, ${videos.items.length} videos, 44 visualizaciones, 81 referencias, 17 rutas y 20 fichas documentales.`);
  const pendingPhotos = authors.filter((author) => author.photoConsentStatus !== 'consentimiento_confirmado').length;
  console.log(`Integrantes registrados: ${authors.length}. Fotos con consentimiento pendiente: ${pendingPhotos}.`);
}
