import type { ImageAttribution } from "@/types/content";

export function ImageCredit({ asset, compact = false }: { asset?: ImageAttribution; compact?: boolean }) {
  if (!asset) return null;
  return (
    <div className={`image-credit ${compact ? "image-credit--compact" : ""}`}>
      {asset.caption && <p>{asset.caption}</p>}
      <p>Imagen: {asset.author}. <a href={asset.sourcePage} target="_blank" rel="noreferrer">Ficha original</a> · <a href={asset.downloadUrl} target="_blank" rel="noreferrer">Archivo original</a>. Licencia: {asset.licenseUrl ? <a href={asset.licenseUrl} target="_blank" rel="noreferrer">{asset.license}</a> : asset.license}.</p>
      <p>Orientación EXIF normalizada; versión WebP limitada a 1600 px (calidad 87). {asset.rightsNote}</p>
    </div>
  );
}
