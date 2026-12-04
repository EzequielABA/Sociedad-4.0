"""Descarga candidatos de Wikimedia, conserva el informe y genera WebP para revisión local.

Ejecutar desde cualquier carpeta: py scripts/descargar-imagenes.py
Requiere Pillow. Los archivos se guardan primero en assets-review/; esta herramienta
no altera el contenido editorial ni declara aprobadas las licencias.
"""

from pathlib import Path
from urllib.error import HTTPError
from urllib.parse import quote, urlsplit
from urllib.request import Request, urlopen
import io
import json
import time

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
REVIEW = ROOT / "assets-review"
RECORDS = json.loads((ROOT / "content" / "documentary-assets.json").read_text(encoding="utf-8"))
PREVIOUS_REPORT = REVIEW / "resultado.json"
previous = {}
if PREVIOUS_REPORT.exists():
    try:
        previous = {entry["id"]: entry for entry in json.loads(PREVIOUS_REPORT.read_text(encoding="utf-8"))}
    except (ValueError, KeyError, TypeError):
        previous = {}


def thumbnail_url(url: str) -> str:
    """Build Wikimedia's standard 1600px thumbnail URL from a Commons upload URL."""
    parsed = urlsplit(url)
    parts = parsed.path.split("/")
    if len(parts) < 6 or parts[1:3] != ["wikipedia", "commons"]:
        raise ValueError("downloadUrl no tiene el formato de Wikimedia Commons esperado")
    filename = quote(parts[-1], safe="()_,.-")
    folder = "/".join(parts[3:-1])
    return f"{parsed.scheme}://{parsed.netloc}/wikipedia/commons/thumb/{folder}/{filename}/1024px-{filename}"


def fetch(url: str) -> bytes:
    request = Request(url, headers={"User-Agent": "Sociedad4AcademicMagazine/1.0 (academic editorial image review; contact via source page)"})
    with urlopen(request, timeout=45) as response:
        data = response.read(30 * 1024 * 1024 + 1)
    if len(data) > 30 * 1024 * 1024:
        raise ValueError("archivo supera el límite de 30 MB")
    return data


def image_bytes(item: dict) -> tuple[bytes, str]:
    direct = item["downloadUrl"]
    thumb = thumbnail_url(direct)
    previous_status = previous.get(item["id"], {}).get("status")
    urls = [thumb, direct] if previous_status == "failed" else [direct, thumb]
    failures = []
    for url in urls:
        for attempt in range(3):
            try:
                return fetch(url), url
            except HTTPError as error:
                failures.append(f"{url}: HTTP {error.code}")
                if error.code != 429 or attempt == 2:
                    break
                wait_seconds = min(30, 8 * (attempt + 1))
                print(f"  Esperando {wait_seconds}s por límite HTTP 429 ({item['id']})")
                time.sleep(wait_seconds)
            except Exception as error:
                failures.append(f"{url}: {error}")
                break
    raise RuntimeError("; ".join(failures))


report = []
for item in RECORDS:
    target = REVIEW / item["category"] / f"{item['id']}.webp"
    target.parent.mkdir(parents=True, exist_ok=True)
    try:
        if target.exists():
            with Image.open(target) as existing:
                existing.verify()
            report.append({"id": item["id"], "status": "existing_needs_review", "path": str(target.relative_to(ROOT)), "targetPath": item["targetPath"], "sourcePage": item["sourcePage"]})
            print("EXISTENTE", item["id"])
        else:
            data, downloaded_from = image_bytes(item)
            with Image.open(io.BytesIO(data)) as original:
                original = ImageOps.exif_transpose(original).convert("RGB")
                original.thumbnail((1600, 1600), Image.Resampling.LANCZOS)
                original.save(target, format="WEBP", quality=87, method=6)
                width, height = original.size
            report.append({"id": item["id"], "status": "downloaded_needs_review", "path": str(target.relative_to(ROOT)), "targetPath": item["targetPath"], "sourcePage": item["sourcePage"], "downloadedFrom": downloaded_from, "width": width, "height": height})
            print("OK", item["id"], f"{width}×{height}")
    except Exception as error:
        report.append({"id": item["id"], "status": "failed", "error": str(error), "sourcePage": item["sourcePage"], "downloadUrl": item["downloadUrl"]})
        print("ERROR", item["id"], error)
    time.sleep(2.5)

REVIEW.mkdir(exist_ok=True)
PREVIOUS_REPORT.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
successful = sum(entry["status"] != "failed" for entry in report)
print(f"Revisión pendiente: {successful}/{len(RECORDS)} imágenes descargadas o existentes. Informe: assets-review/resultado.json")
