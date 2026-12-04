# Sociedad 4.0 — Recursos gráficos para integrar

## Estado de integración (4 de diciembre de 2026)

Las notas históricas de abajo describen el paquete antes de ejecutar la integración. Ya se descargaron las 20 imágenes documentales y se revisó que cada archivo concuerde visualmente con su pie y uso contextual. Las versiones WebP están en `public/images/news/` y `public/images/curiosities/`; `news.json` y `curiosities.json` apuntan a ellas. `documentary-assets.json` conserva ficha, archivo original, descarga original, autoría, licencia, pie, nota de derechos y parámetros de conversión. Las imágenes siguen sin aprobación para publicación hasta volver a verificar las fichas y los derechos vigentes.

Para repetir el flujo en un entorno con Python, Pillow y acceso a internet, ejecuta `python scripts/descargar-imagenes.py`; luego revisa los originales, los archivos en `assets-review/` y `assets-review/resultado.json`. `python scripts/integrar-imagenes.py` integra las derivadas locales previstas en `targetPath`. La validación (`npm run validate:content`) comprueba formato WebP, ruta, vínculo con cada registro y estado pendiente de derechos.

La marca sigue siendo provisional. Las fotos documentales contextualizan los temas y no deben presentarse como evidencia de un anuncio o acontecimiento.

Extrae este ZIP en la raíz del proyecto Sociedad-4.0. Conserva las rutas.

## Incluido físicamente
- 12 portadas WebP en public/images/articles/.
- 6 recursos de marca en public/images/branding/ (propuesta pendiente de aprobación).

## Pendiente
- 8 fotografías de noticias y 12 imágenes históricas: se incluyen sus enlaces y fichas, no sus bytes. El entorno no pudo resolver upload.wikimedia.org ni descargar el archivo de prueba.
- Fotografías de integrantes: pendientes de entrega.

## Descargar imágenes documentales desde Windows
1. Abre PowerShell en la raíz de la carpeta extraída.
2. Ejecuta `py -m pip install Pillow`.
3. Ejecuta `py scripts/descargar-imagenes.py`.
4. Revisa `assets-review/resultado.json`, las imágenes y las fichas originales.
5. Mueve únicamente las imágenes aprobadas a `public/images/news/` o `public/images/curiosities/`, usando el nombre indicado en `targetPath`. Actualiza los registros de contenido y créditos. No publiques fotografías sin revisar su licencia.

Puedes abrir docs/REVISION-IMAGENES.html para consultar las fichas y fuentes.
No confundir fotos de contexto con fotografías de los acontecimientos.
