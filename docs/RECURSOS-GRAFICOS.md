# Recursos gráficos V6

## Integración local (4 de diciembre de 2026)

Se descargaron y revisaron visualmente las 20 candidaturas documentales: 8 noticias y 12 curiosidades. Las imágenes WebP se integraron en `public/images/news/` y `public/images/curiosities/`, y se vincularon a sus registros. Se mantuvieron las URL de ficha y archivo original, autor, licencia, pie y alt; las fichas anotan orientación EXIF, límite de 1600 px y WebP calidad 87. Ver `assets-review/resultado.json` (evidencia local excluida de Git) y `content/documentary-assets.json`.

La revisión visual acredita correspondencia con pie/tema, no con el evento original. La verificación actualizada de cada licencia, derechos de terceros y condiciones de adaptación queda pendiente antes de cualquier publicación. Se conserva el estado `integrated_local_not_approved_for_publication`; el validador lo exige. La marca y las autorías del equipo siguen pendientes.

- 12 portadas originales existentes, no modificadas.
- `content/documentary-assets.json`: 20 candidatos de Wikimedia Commons, con ficha, autor, licencia declarada, pie y ruta prevista. El acceso a las fichas se comprobó; no se descargaron ni inspeccionaron íntegramente los originales en este entorno. No publicar candidatos hasta revisar imagen y licencia, incluidas restricciones territoriales y derechos de terceros.
- Las ocho noticias utilizan propuestas de fotografía contextual; no atribuirlas a los eventos originales. Las fotografías institucionales pueden requerir autorización. La foto de UNESCO está acreditada a Shutterstock/Think Hub Studio; no reutilizarla sin permiso.
- `docs/REVISION-IMAGENES.html`: lista para revisión manual.
- `scripts/descargar-imagenes.py`: descarga opcional desde un equipo con Internet y Pillow. Guarda WebP en `assets-review/` y un reporte JSON, no en la carpeta pública. No se probó la descarga real por falta de conexión desde el entorno.
- Tras revisar los archivos, mover solo aprobados a las rutas de `targetPath` dentro de `public/`; actualizar `image` y datos de crédito en `news.json` / `curiosities.json` según contratos de arquitectura, sin alterar fuentes textuales. No mostrar rutas inexistentes. Las licencias CC BY-SA se conservan en adaptaciones y se informa cualquier cambio. Para recursos no aprobados usar diseño sin foto o reserva no publicada; nunca generar documentación ficticia.
- `public/images/branding/`: propuesta de marca horizontal (oscuro/claro), vertical, compacta, favicon SVG y OG PNG. Original, realizada con contornos de Noto Sans ExtraCondensed Black y Noto Sans Bold; no se distribuyen fuentes. Aprobación visual pendiente.
- Fotografías y datos reales del equipo pendientes, no inventarlos.
