import Image from "next/image";
import type { ImageAttribution, RawRecord } from "@/types/content";
import { ImageCredit } from "@/components/editorial/ImageCredit";

export function DocumentaryCard({ item, asset, idPrefix }: { item: RawRecord; asset?: ImageAttribution; idPrefix: string }) {
  return (
    <article className="documentary-card" id={item.id} data-collection={idPrefix}>
      <div className="documentary-card__image">
        {item.image ? <Image src={item.image} alt={asset?.alt ?? item.title} fill sizes="(max-width: 680px) 100vw, 45vw" /> : <div className="documentary-placeholder" aria-label="Imagen documental aún no disponible"><span>ARCHIVO</span><strong>{item.year ?? "S4"}</strong><small>Imagen no disponible</small></div>}
      </div>
      {item.image && <ImageCredit asset={asset} compact />}
      <div className="documentary-card__body">
        <div className="documentary-card__meta"><span>{item.category}</span><span>{item.year ?? item.date ?? ""}</span></div>
        <h2>{item.title}</h2>
        {(item.body ?? []).map((paragraph: string, index: number) => <p key={`${item.id}-p-${index}`}>{paragraph}</p>)}
        {item.whyItMatters && <p className="documentary-card__why">{item.whyItMatters}</p>}
        {item.sourceUrl && <a className="text-link" href={item.sourceUrl} target="_blank" rel="noreferrer">Fuente original <span aria-hidden="true">↗</span></a>}
        {item.sourceIds?.length > 0 && <a className="text-link" href={`/fuentes#${item.sourceIds[0]}`}>Ver referencia bibliográfica</a>}
      </div>
    </article>
  );
}
