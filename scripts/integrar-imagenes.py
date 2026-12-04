"""Integra a public/ los 20 WebP revisados visualmente, sin aprobar publicación.

El archivo por archivo de origen y sus créditos permanecen en documentary-assets.json.
Las notas de derechos se conservan y se marcan para revisión final antes de desplegar.
"""

from pathlib import Path
from datetime import date
from PIL import Image
import json
import shutil

ROOT = Path(__file__).resolve().parent.parent
REVIEW_ROOT = (ROOT / "assets-review").resolve()
REPORT = REVIEW_ROOT / "resultado.json"
MANIFEST_PATH = ROOT / "content" / "documentary-assets.json"
NEWS_PATH = ROOT / "content" / "news.json"
CURIOSITIES_PATH = ROOT / "content" / "curiosities.json"

manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
results = json.loads(REPORT.read_text(encoding="utf-8"))
result_by_id = {item["id"]: item for item in results}
if len(manifest) != 20 or len(result_by_id) != 20:
    raise SystemExit(f"Se requieren 20 fichas e informes únicos; fichas={len(manifest)}, resultados={len(result_by_id)}")

news = json.loads(NEWS_PATH.read_text(encoding="utf-8"))
curiosities = json.loads(CURIOSITIES_PATH.read_text(encoding="utf-8"))
news_by_id = {item["id"]: item for item in news}
curiosity_by_id = {item["id"]: item for item in curiosities["items"]}
integrated = []

for asset in manifest:
    result = result_by_id.get(asset["id"])
    if not result or result.get("status") == "failed":
        raise SystemExit(f"{asset['id']}: no se puede integrar; revise assets-review/resultado.json")
    source = (ROOT / result["path"]).resolve()
    if not source.is_relative_to(REVIEW_ROOT) or not source.is_file():
        raise SystemExit(f"{asset['id']}: archivo de revisión inexistente o fuera de assets-review/")
    target = (ROOT / "public" / asset["targetPath"].lstrip("/")).resolve()
    public_root = (ROOT / "public").resolve()
    if not target.is_relative_to(public_root):
        raise SystemExit(f"{asset['id']}: targetPath fuera de public/")
    target.parent.mkdir(parents=True, exist_ok=True)
    with Image.open(source) as image:
        if image.format != "WEBP" or image.width < 1 or image.height < 1:
            raise SystemExit(f"{asset['id']}: archivo no es WebP válido")
        image.verify()
    if not target.exists():
        shutil.copy2(source, target)
    with Image.open(target) as image:
        if image.format != "WEBP":
            raise SystemExit(f"{asset['id']}: el destino integrado no es WebP")
        width, height = image.size
        image.verify()

    entry = news_by_id.get(asset["id"]) if asset["category"] == "news" else curiosity_by_id.get(asset["id"])
    if not entry:
        raise SystemExit(f"{asset['id']}: no se encontró la noticia o curiosidad correspondiente")
    entry["image"] = asset["targetPath"]
    asset["status"] = "integrated_local_not_approved_for_publication"
    asset["visualReview"] = {
        "date": date(2026, 12, 4).isoformat(),
        "result": "La imagen coincide visualmente con el pie y el tema documental registrado.",
        "scope": "Imagen contextual o de archivo; no afirma representar el evento o a sus participantes.",
        "publicationRights": "Pendiente de comprobación final de la ficha, licencia vigente y posibles derechos locales o de terceros.",
        "derivative": "Orientación EXIF normalizada; imagen limitada a 1600 px; conversión a WebP, calidad 87.",
        "width": width,
        "height": height,
    }
    integrated.append({"id": asset["id"], "path": asset["targetPath"], "width": width, "height": height})

NEWS_PATH.write_text(json.dumps(news, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
CURIOSITIES_PATH.write_text(json.dumps(curiosities, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
MANIFEST_PATH.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print(f"Integradas {len(integrated)}/20 imágenes WebP en public/images/news y public/images/curiosities.")
print("Créditos, licencia declarada, pie, autor, origen y URLs fuente permanecen en documentary-assets.json.")
print("Las 20 fichas siguen marcadas como no aprobadas para publicación.")
