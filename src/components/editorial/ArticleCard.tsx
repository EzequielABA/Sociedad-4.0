import Image from "next/image";
import Link from "next/link";
import type { ArticleView } from "@/lib/content.server";
import type { RawRecord } from "@/types/content";

export function ArticleCard({ article, cover, variant = "standard" }: { article: ArticleView; cover?: RawRecord; variant?: "standard" | "compact" | "feature" }) {
  return (
    <article className={`article-card article-card--${variant}`}>
      <Link className="article-card__image-link" href={article.route} aria-label={`Leer: ${article.title}`}>
        <div className="article-card__image">
          <Image
            src={article.coverImage}
            alt={cover?.alt ?? article.title}
            fill
            sizes={variant === "feature" ? "(max-width: 768px) 100vw, 65vw" : "(max-width: 768px) 42vw, 32vw"}
            quality={90}
            priority={variant === "feature"}
          />
          <span className="article-card__image-label">{cover?.type === "editorial-illustration" ? "ILUSTRACIÓN EDITORIAL" : article.category}</span>
          <span className="article-card__open" aria-hidden="true">Leer artículo ↗</span>
        </div>
      </Link>
      <div className="article-card__copy">
        <p className="eyebrow article-card__kicker">{article.kicker ?? article.category}</p>
        <h2><Link href={article.route}>{article.title}</Link></h2>
        {variant !== "compact" && article.subtitle && <p className="article-card__dek">{article.subtitle}</p>}
        <div className="article-card__meta"><span>{article.readingTimeMinutes} min de lectura</span><span>Edición diciembre 2026</span></div>
      </div>
    </article>
  );
}
