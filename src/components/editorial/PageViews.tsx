import Image from "next/image";
import Link from "next/link";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import { ArticleCard } from "@/components/editorial/ArticleCard";
import { CategoryBanner } from "@/components/editorial/CategoryBanner";
import { DocumentaryCard } from "@/components/editorial/DocumentaryCard";
import { ArticleBody } from "@/components/articles/ArticleBody";
import { ArticleProgress } from "@/components/articles/ArticleProgress";
import { ShareButton } from "@/components/articles/ShareButton";
import { DataExplorer } from "@/components/charts/DataExplorer";
import { VideoFrame } from "@/components/multimedia/VideoFrame";
import { SearchExperience } from "@/components/ui/SearchExperience";
import { categoryDefinitions } from "@/lib/categories";
import { academicMarkdown, authorData, charts, curiosityData, getArticleById, getArticles, getCategoryArticles, getCover, getCuriosities, getNews, getSearchIndex, resources, sources, videos } from "@/lib/content.server";
import type { ArticleView } from "@/lib/content.server";
import type { RawRecord } from "@/types/content";

const academicComponents: Components = {
  a: ({ href, children }) => <a href={href} target={href?.startsWith("http") ? "_blank" : undefined} rel={href?.startsWith("http") ? "noreferrer" : undefined}>{children}</a>,
  h2: ({ children, ...props }) => <h2 {...props} id={headingSlug(String(children))}>{children}</h2>,
};

function CoverImage({ article, priority = false }: { article: ArticleView; priority?: boolean }) {
  const cover = getCover(article.coverImage);
  return <>
    <a className="article-cover__link" href={article.coverImage} target="_blank" rel="noreferrer" aria-label={`Abrir imagen completa: ${article.title}`}>
      <div className="article-cover__image"><Image src={article.coverImage} alt={`${article.title} — ilustración editorial`} fill priority={priority} quality={90} sizes="(max-width: 900px) 100vw, 760px" style={{ objectPosition: cover?.imagePosition ?? "center" }} /><span className="article-cover__open" aria-hidden="true">Ver imagen completa ↗</span></div>
    </a>
    <figcaption className="cover-credit">{article.coverCredit ?? cover?.imageCredit ?? "Ilustración editorial."}{cover?.type === "editorial-illustration" && <span> · Ilustración editorial generada con IA.</span>}</figcaption>
  </>;
}

export function HomePage() {
  const articles = getArticles();
  const hero = articles.find((item) => item.featured) ?? articles[0];
  const topIds = ["article-02", "article-05", "article-07", "article-10"];
  const top = topIds.map(getArticleById).filter((item): item is ArticleView => Boolean(item));
  const news = getNews();
  const curious = getCuriosities();
  const video = videos.items[1];
  const videoYoutubeId = typeof video?.youtubeId === "string" ? video.youtubeId : undefined;
  const heroAuthors = hero.authorIds.map((id) => authorData.authors.find((author) => author.id === id)?.name).filter((name): name is string => Boolean(name));
  return <main id="main" className="home-page">
    <section className="home-masthead page-shell"><div className="home-masthead__mark"><Image src="/images/branding/logo-vertical.svg" width={180} height={320} alt="Sociedad 4.0" priority /></div><div className="home-masthead__message"><p className="eyebrow">PRIMERA EDICIÓN · HISTORIA UNIVERSAL 101 · ITLA</p><h1>El futuro ya está aquí.<br /><em>¿Estamos preparados?</em></h1><p>Una revista sobre tecnología, desigualdad y las decisiones que transforman a la sociedad.</p><span className="home-masthead__date">DICIEMBRE · 2026</span></div></section>

    <section className="home-hero page-shell" aria-labelledby="hero-title">
      <div className="home-hero__lead"><p className="eyebrow">REPORTAJE ESPECIAL <span>·</span> {hero.category}</p><h2 id="hero-title"><Link href={hero.route}>{hero.title}</Link></h2><p>{hero.subtitle}</p><Link className="button button--mint" href={hero.route}>Leer reportaje <span aria-hidden="true">↗</span></Link><div className="home-hero__byline">{hero.readingTimeMinutes} min de lectura <span>·</span> <span className="home-hero__byline-authors">{heroAuthors.length ? heroAuthors.join(", ") : "Equipo editorial"}</span></div></div>
      <Link className="home-hero__image" href={hero.route} aria-label={`Leer reportaje: ${hero.title}`}><Image src={hero.coverImage} alt={`${hero.title} — ilustración editorial`} fill priority quality={90} sizes="(max-width: 768px) 100vw, 66vw" style={{ objectPosition: getCover(hero.coverImage)?.imagePosition ?? "center" }} /><span className="home-hero__image-label">HISTORIA · TECNOLOGÍA · SOCIEDAD</span><span className="home-hero__open" aria-hidden="true">Leer reportaje ↗</span></Link>
      <aside className="home-top-stories" aria-label="Historias seleccionadas"><div className="section-rule"><span>EN ESTA EDICIÓN</span><span>01—04</span></div>{top.map((article, index) => <article key={article.id}><span className="home-top-stories__number">0{index + 1}</span><div><p className="eyebrow">{article.category}</p><h3><Link href={article.route}>{article.title}</Link></h3><Link className="text-link" href={article.route}>Leer historia</Link></div></article>)}<Link className="home-top-stories__all" href="/tecnologia">Explorar todos los artículos <span aria-hidden="true">→</span></Link></aside>
    </section>

    <section className="home-briefing page-shell" aria-labelledby="briefing-title"><div className="home-briefing__head"><div><p className="eyebrow">EL CONTEXTO DE HOY</p><h2 id="briefing-title">Noticias y memoria</h2></div><Link href="/noticias" className="text-link">Todas las noticias →</Link></div><div className="home-briefing__grid">{news.slice(0, 3).map((item) => <DocumentaryCard key={item.id} item={item} asset={item.imageAttribution} idPrefix="news" />)}</div></section>

    <section className="home-category-shelves page-shell"><div className="section-heading"><p className="eyebrow">SIETE MIRADAS</p><h2>Una historia, distintas preguntas.</h2><p>Recorre los temas centrales de la edición y conecta la transformación tecnológica con su contexto social.</p></div>{categoryDefinitions.map((category, index) => {
      const article = getArticleById(category.mainArticleIds[0]);
      return article ? <article className="category-shelf" key={category.path}><div className="category-shelf__index">{String(index + 1).padStart(2, "0")}</div><div><p className="eyebrow">SECCIÓN</p><h3><Link href={category.path}>{category.title}</Link></h3><p>{category.description}</p></div><div className="category-shelf__story"><Link href={article.route}>{article.title}</Link><span>{article.readingTimeMinutes} min · {article.type}</span></div><Link className="category-shelf__arrow" href={category.path} aria-label={`Explorar ${category.title}`}>↗</Link></article> : null;
    })}</section>

    <section className="home-curiosity page-shell"><div className="home-curiosity__title"><p className="eyebrow">ARCHIVO · ¿SABÍAS QUE?</p><h2>El pasado<br />también explica<br /><em>el futuro.</em></h2><Link className="button button--outline" href="/curiosidades">Explorar curiosidades</Link></div><div className="home-curiosity__items">{curious.slice(0, 3).map((item) => <article key={item.id}><span>{item.year}</span><h3><Link href={`/curiosidades#${item.id}`}>{item.title}</Link></h3><p>{item.body[0]}</p></article>)}</div></section>

    {video && <section className="home-video page-shell"><div><p className="eyebrow">EN VIDEO · RECURSO SELECCIONADO</p><h2>{video.title}</h2><p>{video.descriptionOriginal}</p><Link className="button button--mint" href="/videos">Ver sección audiovisual <span aria-hidden="true">↗</span></Link></div><a className="home-video__preview" href={video.url ?? "/videos"} target={video.url ? "_blank" : undefined} rel={video.url ? "noreferrer" : undefined} aria-label={`Ver en YouTube: ${video.title}`}>{videoYoutubeId && <Image src={`https://i.ytimg.com/vi/${videoYoutubeId}/hqdefault.jpg`} alt="" fill unoptimized sizes="(max-width: 768px) 100vw, 42vw" />}<span className="home-video__preview-overlay" aria-hidden="true"><span className="home-video__play">▶</span><span className="home-video__preview-label">Vista previa · Abrir en YouTube ↗</span></span></a></section>}

    <section className="home-academic page-shell"><div><p className="eyebrow">PROYECTO ACADÉMICO</p><h2>La tecnología no ocurre fuera de la historia.</h2><p>Esta edición reúne Historia Universal 101, el análisis de la riqueza y la democracia, y las preguntas que trae la inteligencia artificial.</p></div><div className="home-academic__links"><Link href="/sobre-nosotros">Conoce el proyecto <span>↗</span></Link><Link href="/datos">Explora las 44 visualizaciones <span>↗</span></Link><Link href="/fuentes">Consulta las referencias <span>↗</span></Link></div></section>
  </main>;
}

export function CategoryPage({ pathname }: { pathname: string }) {
  const definition = categoryDefinitions.find((item) => item.path === pathname);
  if (!definition) return null;
  const { main, related } = getCategoryArticles(pathname);
  return <main id="main"><CategoryBanner title={definition.title} description={definition.description} />
    <div className="page-shell category-page"><div className="category-page__intro"><span className="eyebrow">{main.length} {main.length === 1 ? "ARTÍCULO PRINCIPAL" : "ARTÍCULOS PRINCIPALES"}</span><p>Lecturas de la edición diciembre de 2026. Las historias relacionadas aparecen identificadas por separado.</p></div>
      <div className="category-page__main">{main.map((article, index) => <ArticleCard article={article} cover={getCover(article.coverImage)} variant={index === 0 ? "feature" : "standard"} key={article.id} />)}</div>
      {related.length > 0 && <section className="related-shelf"><div className="section-rule"><span>RELACIONADO</span><span>{definition.title}</span></div><div className="related-shelf__list">{related.map((article) => <ArticleCard key={article.id} article={article} cover={getCover(article.coverImage)} variant="compact" />)}</div></section>}
    </div></main>;
}

export function ArticlePage({ article }: { article: ArticleView }) {
  const tags = Array.isArray(article.tags) ? article.tags : [];
  const opinion = article.type?.toLocaleLowerCase("es-DO").includes("opinión") || article.id === "article-12";
  const articleCategory = categoryDefinitions.find((category) => category.mainArticleIds.includes(article.id)) ?? categoryDefinitions[0];
  const relatedIds = categoryDefinitions.flatMap((category) => category.mainArticleIds.includes(article.id) ? category.relatedArticleIds : []).slice(0, 3);
  const related = relatedIds.map(getArticleById).filter((item): item is ArticleView => item !== undefined && item.id !== article.id);
  const relatedVideos = videos.items.filter((item: RawRecord) => Array.isArray(item.articleIds) && item.articleIds.includes(article.id));
  return <main id="main" className="article-page"><ArticleProgress /><div className="page-shell article-shell">
    <div className="article-crumb"><Link href={articleCategory.path}>{articleCategory.title}</Link><span aria-hidden="true">/</span><span>{article.edition ?? "Edición diciembre 2026"}</span></div>
    <header className="article-heading"><p className="eyebrow">{opinion ? "OPINIÓN EDITORIAL" : article.kicker ?? article.category}</p><h1>{article.title}</h1>{article.subtitle && <p className="article-dek">{article.subtitle}</p>}<div className="article-tags">{tags.map((tag: string) => <span key={tag}>{tag}</span>)}</div></header>
    <div className="article-cover-row"><figure className="article-cover"><CoverImage article={article} priority /></figure><aside className="article-byline"><div className="article-byline__label">{article.authorIds.length ? "AUTORÍA" : "CRÉDITO EDITORIAL"}</div>{article.authorIds.length ? article.authorIds.map((id: string) => { const author = authorData.authors.find((entry) => entry.id === id); return author ? <p key={id}>{author.name}</p> : null; }) : <p>Integrantes y responsabilidades pendientes de confirmación.</p>}<dl><div><dt>Edición</dt><dd>{article.publishedAt ? new Intl.DateTimeFormat("es-DO", { dateStyle: "long" }).format(new Date(`${article.publishedAt}T12:00:00`)) : "Diciembre de 2026"}</dd></div><div><dt>Lectura</dt><dd>{article.readingTimeMinutes} minutos</dd></div><div><dt>Tipo</dt><dd>{opinion ? "Opinión editorial" : article.type}</dd></div></dl><ShareButton title={article.title} /></aside></div>
    <div className="article-reading-grid"><aside className="article-reading-aside"><span className="eyebrow">SOCIEDAD 4.0</span><p>Una publicación de Historia Universal 101 · ITLA.</p><Link href="/fuentes">Fuentes de la edición →</Link></aside><ArticleBody article={article} /></div>
    {relatedVideos.length > 0 && <section className="article-videos" aria-label="Videos relacionados"><div className="section-rule"><span>VIDEOS RELACIONADOS</span><Link href="/videos">Ver sección audiovisual →</Link></div>{relatedVideos.map((item: RawRecord) => <VideoFrame item={item} key={item.id} />)}</section>}
    {related.length > 0 && <section className="article-related"><div className="section-rule"><span>PARA SEGUIR LEYENDO</span><Link href={articleCategory.path}>Más en {articleCategory.title} →</Link></div><div>{related.map((item) => <ArticleCard key={item.id} article={item} cover={getCover(item.coverImage)} variant="compact" />)}</div></section>}
  </div></main>;
}

export function NewsPage() {
  const items = getNews();
  return <main id="main"><CategoryBanner title="Noticias" description="Hechos, anuncios e informes que conectan el presente con las preguntas centrales de esta edición." eyebrow="ACTUALIDAD · ARCHIVO EDITORIAL"/><div className="page-shell documentary-page"><p className="editorial-intro">Las imágenes se identifican como fotografías de contexto o documentos históricos. No representan a las personas ni a los eventos de cada noticia.</p>{items.map((item) => <DocumentaryCard key={item.id} item={item} asset={item.imageAttribution} idPrefix="news" />)}</div></main>;
}

export function CuriositiesPage() {
  const items = getCuriosities();
  return <main id="main"><CategoryBanner title={curiosityData.title} description={curiosityData.subtitle} eyebrow="ARCHIVO · HISTORIA BREVE"/><div className="page-shell documentary-page"><p className="editorial-intro">{curiosityData.intro}</p>{items.map((item) => <DocumentaryCard key={item.id} item={item} asset={item.imageAttribution} idPrefix="curiosity" />)}</div></main>;
}

export function VideosPage() {
  return <main id="main"><CategoryBanner title="En video" description={videos.subtitle} eyebrow="SOCIEDAD 4.0 · AUDIOVISUAL"/><div className="page-shell video-page"><p className="editorial-intro">{videos.intro}</p>{videos.items.map((item) => <VideoFrame item={item} key={item.id} />)}<section className="media-support"><div className="section-rule"><span>PODCAST</span><span>{videos.podcasts.length} RECURSO</span></div>{videos.podcasts.map((item) => <VideoFrame key={item.id} item={item} />)}</section><section className="media-support"><div className="section-rule"><span>RECURSOS INSTITUCIONALES</span><span>{videos.institutional.length} RECURSOS</span></div>{videos.institutional.map((item) => <VideoFrame key={item.id} item={item} />)}</section><section className="resource-list"><div className="section-rule"><span>RECURSOS INTERACTIVOS</span><span>{resources.length}</span></div>{resources.map((item) => <article id={item.id} key={item.id}><div><p className="eyebrow">{item.id} · {item.linkStatus}</p><h2>{item.title}</h2><p>{item.description}</p></div><a href={item.url} target="_blank" rel="noreferrer" aria-label={`Abrir ${item.title}`}>↗</a></article>)}</section></div></main>;
}

export function DataPage() {
  return <main id="main"><CategoryBanner title="Los datos detrás de las historias" description="Explora las visualizaciones reunidas en la edición. Cada figura conserva su unidad, período, nota y procedencia editorial." eyebrow="DATOS · 44 VISUALIZACIONES"/><div className="page-shell data-page"><p className="editorial-intro">Las cifras mantienen su estado de verificación del catálogo. Una fuente enlazada no implica que el dato haya sido revalidado durante esta integración.</p><DataExplorer charts={charts} sourceRecords={sources.publications} /></div></main>;
}

function headingSlug(value: string): string {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("es-DO").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function AboutPage() {
  const headings = [...academicMarkdown.matchAll(/^##\s+(.+)$/gm)].map((match) => match[1].trim());
  return <main id="main"><CategoryBanner title="Sobre el proyecto" description="Presentación académica de Sociedad 4.0, primera edición, diciembre de 2026." eyebrow="HISTORIA UNIVERSAL 101 · ITLA"/><div className="page-shell academic-page"><aside className="academic-index"><p className="eyebrow">EN ESTA PÁGINA</p><ol>{headings.map((heading) => <li key={heading}><a href={`#${headingSlug(heading)}`}>{heading.replace(/^\d+\.\s*/, "")}</a></li>)}</ol></aside><article className="prose-article academic-prose"><ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeSlug]} components={academicComponents}>{academicMarkdown}</ReactMarkdown></article></div></main>;
}

export function TeamPage() {
  const articles = getArticles();
  const articleById = new Map(articles.map((article) => [article.id, article]));
  return <main id="main"><CategoryBanner title="Equipo editorial" description="Cuatro integrantes comparten la edición y sus doce artículos en partes equilibradas." eyebrow="COLABORACIÓN · C3-2026"/><div className="page-shell team-directory"><p className="editorial-intro">El reparto aprobado asigna tres artículos a cada integrante. Las fotografías del equipo acompañan sus perfiles y responsabilidades.</p><div className="team-grid">{authorData.authors.map((author) => <article className="team-card" key={author.id}><Link className="team-card__portrait" href={`/equipo/${author.slug}`} aria-label={`Ver perfil de ${author.name}`}>{author.photo && author.photoConsentStatus === "consentimiento_confirmado" ? <Image src={author.photo} alt={`Retrato de ${author.name}`} fill sizes="(max-width: 768px) 105px, 140px" style={{ objectFit: "cover" }} /> : <span>{author.name.split(/\s+/).slice(0, 2).map((part: string) => part[0]).join("").toLocaleUpperCase("es-DO")}</span>}</Link><div className="team-card__body"><p className="eyebrow">EQUIPO EDITORIAL · {author.articleIds.length} ARTÍCULOS</p><h2><Link href={`/equipo/${author.slug}`}>{author.name}</Link></h2><ul className="team-card__responsibilities">{author.responsibilities.map((responsibility: string) => <li key={responsibility}>{responsibility}</li>)}</ul><ol className="team-card__articles">{author.articleIds.map((articleId: string) => { const article = articleById.get(articleId); return article ? <li key={articleId}><Link href={article.route}>{article.title}</Link></li> : null; })}</ol></div></article>)}</div></div></main>;
}

export function AuthorPage({ author }: { author: RawRecord }) {
  const assignedArticleIds: string[] = Array.isArray(author.articleIds) ? author.articleIds : [];
  const articles: ArticleView[] = assignedArticleIds.map((id) => getArticleById(id)).filter((article): article is ArticleView => article !== undefined);
  const initials = String(author.name).split(/\s+/).slice(0, 2).map((part: string) => part[0]).join("").toLocaleUpperCase("es-DO");
  return <main id="main"><CategoryBanner title={author.name} description="Integrante del equipo editorial de Sociedad 4.0." eyebrow="PERFIL EDITORIAL · ITLA"/><div className="page-shell author-profile"><div className="author-profile__portrait">{author.photo && author.photoConsentStatus === "consentimiento_confirmado" ? <Image src={author.photo} alt={`Retrato de ${author.name}`} fill sizes="(max-width: 768px) 120px, 190px" style={{ objectFit: "cover" }} /> : <span>{initials}</span>}</div><div className="author-profile__copy"><p className="eyebrow">RESPONSABILIDADES EDITORIALES</p><ul>{author.responsibilities.map((responsibility: string) => <li key={responsibility}>{responsibility}</li>)}</ul><Link className="text-link" href="/equipo">Volver al equipo →</Link></div></div><section className="page-shell author-articles"><div className="section-rule"><span>ARTÍCULOS ASIGNADOS</span><span>{articles.length} {articles.length === 1 ? "ARTÍCULO" : "ARTÍCULOS"}</span></div><div className="author-articles__list">{articles.map((article) => <ArticleCard key={article.id} article={article} cover={getCover(article.coverImage)} variant="compact" />)}</div></section></main>;
}

export function SourcesPage() {
  const grouped = new Map<string, RawRecord[]>();
  for (const source of sources.publications) grouped.set(source.institution, [...(grouped.get(source.institution) ?? []), source]);
  return <main id="main"><CategoryBanner title="Fuentes" description="Bibliografía de los artículos y las visualizaciones, con el alcance de la revisión y el acceso a cada publicación." eyebrow={`BIBLIOGRAFÍA · ${sources.publications.length} REGISTROS`}/><div className="page-shell sources-page"><p className="editorial-intro">Se cotejaron las 81 fichas bibliográficas, agrupadas en 72 URL únicas: 53 respondieron con HTTP 2xx, 16 devolvieron 403 y 3 tuvieron un error de conexión. Las fichas sin acceso directo se contrastaron con referencias institucionales alternativas. “Ficha bibliográfica cotejada” confirma organismo, título y pertinencia temática; no certifica exhaustivamente cada cifra o afirmación de los artículos.</p>{[...grouped.entries()].map(([institution, items]) => <section className="source-group" key={institution}><div className="section-rule"><span>{institution}</span><span>{items.length} {items.length === 1 ? "REGISTRO" : "REGISTROS"}</span></div><ol>{items.map((item) => <li id={item.id} key={item.id}><div><span className="eyebrow">{item.id} · {item.verificationStatus ?? "estado no registrado"}</span><h2><a href={item.url} target="_blank" rel="noreferrer">{item.title}</a></h2><p>{item.urlLabel ?? item.url}</p>{item.linkAuditNote && <p className="source-audit-note">{item.linkAuditNote}</p>}{item.previousReviewNote && <p className="source-audit-note">Revisión específica anterior: {item.previousReviewNote}</p>}{item.verificationEvidenceUrl && <a className="source-evidence" href={item.verificationEvidenceUrl} target="_blank" rel="noreferrer">Consultar evidencia institucional ↗</a>}</div><a className="source-open" href={item.url} target="_blank" rel="noreferrer" aria-label={`Abrir: ${item.title}`}>↗</a></li>)}</ol></section>)}</div></main>;
}

export function SearchPage({ query }: { query: string }) {
  const index = getSearchIndex();
  return <main id="main"><CategoryBanner title="Buscar en Sociedad 4.0" description="Explora artículos, actualidad, archivo histórico y recursos audiovisuales de la edición." eyebrow="BÚSQUEDA EDITORIAL"/><div className="page-shell search-page"><SearchExperience index={index} initialQuery={query} initialResults={query ? index.filter((item) => item.title.toLowerCase().includes(query.toLowerCase())) : []} /></div></main>;
}
