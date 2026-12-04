import { ExternalLink } from "lucide-react";
import { getArticleById } from "@/lib/content.server";
import type { RawRecord } from "@/types/content";

export function VideoFrame({ item }: { item: RawRecord }) {
  const youtubeId = item.youtubeId;
  const url = item.url ?? (youtubeId ? `https://www.youtube.com/watch?v=${youtubeId}` : undefined);
  return <article className="video-entry" id={item.id}>
    <div className="video-entry__frame">
      {youtubeId ? <iframe title={item.title} src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(youtubeId)}`} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /> : <div className="video-entry__fallback"><span>RECURSO AUDIOVISUAL</span><strong>{item.type ?? item.category ?? "Material institucional"}</strong></div>}
    </div>
    <div className="video-entry__copy"><p className="eyebrow">{item.id} · {item.selectionStatus ?? item.type ?? "RECURSO INSTITUCIONAL"}</p><h2>{item.title}</h2><p>{item.descriptionOriginal ?? item.description ?? item.summary}</p>{item.embedPlaybackStatus === "reproduccion_verificada_en_navegador" && <p className="status-note status-note--verified">Reproducción verificada en este navegador mediante el reproductor de YouTube.</p>}{item.embedPlaybackStatus === "bloqueada_por_derechos_en_insercion" && <p className="status-note">YouTube bloquea la inserción de este video por derechos de LatinAutor - UMPG. Está disponible en la página oficial.</p>}{item.embedPlaybackStatus === "reproductor_cargado_reproduccion_no_confirmada" && <p className="status-note">El reproductor se carga sin error, pero no se confirmó que el video avanzara. El enlace oficial permanece disponible.</p>}{item.embedPlaybackStatus === "pendiente" && <p className="status-note">La reproducción incrustada está pendiente de comprobación en navegador. El enlace oficial permanece disponible.</p>}{url && <a className="text-link" href={url} target="_blank" rel="noreferrer">Ver fuente original <ExternalLink size={14} aria-hidden="true" /></a>}{item.articleIds?.length > 0 && <p className="related-links">Relacionado con: {item.articleIds.map((id: string, index: number) => { const article = getArticleById(id); return <span key={id}><a href={article?.route ?? "/articulos"}>{article?.title ?? id}</a>{index < item.articleIds.length - 1 ? ", " : ""}</span>; })}</p>}</div>
  </article>;
}
