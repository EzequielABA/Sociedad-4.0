# Integración de referencias — versión 2

Los enlaces provienen del Markdown aportado por el usuario. Se retiró únicamente el parámetro de seguimiento `utm_source` y se conservaron otros parámetros. No se realizó una nueva comprobación de disponibilidad ni exactitud de las publicaciones en internet. No confundir enlace recuperado con enlace verificado.

- Registros bibliográficos: 81.
- Registros con enlace asignado: 76.
- Registros con enlace específico pendiente: 5.
- URLs únicas asignadas a registros: 68.
- Recursos interactivos: 6/6. Podcast y recursos institucionales: 4/4. Portales de descarga: 4/4.

## Referencias específicas pendientes

- src-018 — UIT, 2026: Uso de internet en zonas urbanas y rurales. Informe general; falta enlace específico de zonas urbanas y rurales. Enlace relacionado: https://www.itu.int/itu-d/reports/statistics/facts-figures-2026/
- src-023 — UNCTAD: Proyecciones del mercado mundial de IA. Informe general; falta identificar sección de proyección del mercado. Enlace relacionado: https://unctad.org/publication/technology-and-innovation-report-2025
- src-029 — UNESCO e Ipsos, 2023: Elecciones, redes sociales y desinformación. Portal de documentos; falta identificar la encuesta exacta. Enlace relacionado: https://www.unesco.org/es/internet-trust/working-papers
- src-061 — UNCTAD, 2025: Inteligencia artificial inclusiva para el desarrollo. Informe relacionado; falta publicación o sección específica de IA inclusiva. Enlace relacionado: https://unctad.org/publication/technology-and-innovation-report-2025
- src-081 — Gobierno de Alaska: Cronología del Permanent Fund Dividend. FAQ del programa; no corresponde al título Cronología. Enlace relacionado: https://pfd.alaska.gov/FAQ

## Antes de publicar

- Verificar las URLs y que cada publicación respalde las afirmaciones.
- Confirmar fecha de la noticia del BID y alcance del reglamento dominicano.
- Estructurar gráficas desde las cifras de los artículos; los SVG originales no se recuperaron en esta versión.
- Completar créditos y licencias documentales, autorías e imágenes faltantes.
- Verificar reproducción incrustada y comportamiento de interacciones.
- Mantener los cuerpos originales y las portadas. No publicar textos de trabajo.


## Actualización V3 (4 de diciembre de 2026)
Los cinco enlaces antes pendientes se localizaron. Los registros src-018, src-029 y src-081 se abrieron y se contrastaron; src-023 y src-061 se identificaron por extractos oficiales de UNCTAD, sin acceso directo en el entorno. 81/81 registros tienen URL; no equivale a verificación exhaustiva de los 81 enlaces. Las listas de pendientes de V2 son históricas.

## Actualización V4 (4 de diciembre de 2026)

Esta sección es un registro histórico; la actualización V5 posterior contiene el resultado vigente.

### Disponibilidad de las 81 referencias

Se realizó una comprobación GET de las 81 filas bibliográficas, agrupadas por URL exacta para evitar llamadas duplicadas: 72 URL únicas. El informe local por URL está en `assets-review/source-link-audit.json` (excluido de Git). El método sigue redirecciones y captura el código HTTP y, para HTML, `<title>` y `<h1>`; no comprueba que cada publicación respalde todas las afirmaciones de los artículos.

- 55 respuestas satisfactorias (HTTP 2xx, incluida una respuesta 202 de EU-Lex).
- 16 respuestas HTTP 403, compatibles con bloqueo automatizado o protección anti-bot; no se interpretan como enlaces rotos.
- 1 fallo de solicitud/DNS para src-044 (marco UNESCO de competencias para docentes).
- No hubo respuestas 404 en esta pasada.

El resultado actualiza la comprobación de disponibilidad, no transforma los 81 registros en fuentes validadas ni certifica cada afirmación. Los registros que no se contrastaron en su contenido conservan el estado de verificación pendiente. Los bloqueos 403 y el fallo DNS requieren comprobación manual desde una conexión normal.

### Contrastes editoriales y datos

- **BID, src-065 / news-04:** la fecha de publicación del comunicado es 16/11/2026, no 01/12. El 5,1 % corresponde a un escenario de adopción amplia y fuertes ganancias de productividad al cabo de una década; el escenario de adopción limitada y ganancias modestas es 0,3 %. No es un resultado observado ni garantizado. El cuerpo y titular de news-04 reflejan ahora los dos escenarios y el estado condicional. [Comunicado del BID](https://www.iadb.org/es/noticias/una-amplia-adopcion-de-la-ia-puede-aumentar-el-pib-de-america-latina-y-el-caribe-un-51-en-una-decada) · [índice oficial con fecha](https://www.iadb.org/es/noticias/buscador-de-noticias?page=2).
- **República Dominicana, src-069 / news-08:** el anuncio del MAP trata del sector público; la propuesta se elaboraría en 2027 y se sometería al Poder Ejecutivo para aprobación por decreto. El título/cuerpo ya no sugieren una regulación nacional general vigente. [Presidencia de la República Dominicana](https://presidencia.gob.do/noticias/ministerio-de-administracion-publica-elaborara-reglamento-general-de-inteligencia).
- **RD Inteligente, src-067 / news-06:** el Ministerio publicó la noticia el 11/09/2026 sobre un acto celebrado el 10/09/2026. El millón es la meta del programa. La ficha usa fecha de publicación y conserva la fecha del evento en el cuerpo. [Ministerio de la Presidencia](https://minpre.gob.do/comunicacion/notas-de-prensa/gobierno-lanza-programa-rd-inteligente-para-capacitar-a-un-millon-de-dominicanos-en-inteligencia-artificial/).
- **CEPAL, src-068 / news-07:** el enlace corresponde al resumen ejecutivo del Panorama Social 2026, publicado el 18/11/2026. Su resumen enfatiza la sostenibilidad de las pensiones y el envejecimiento poblacional. El título y cuerpo de la noticia se ajustaron a ese contenido. [Resumen ejecutivo CEPAL](https://dds.cepal.org/redesoc/publicacion?id=6457).
- **UNCTAD, src-023 / stat-07:** ambos enlaces UNCTAD responden HTTP 200 en la comprobación GET y sus títulos oficiales coinciden con el informe/publicación. El navegador de consulta no pudo abrir directamente las páginas HTML de UNCTAD, pero la búsqueda oficial y el capítulo oficial corroboran la proyección. El informe define el tamaño como ingresos por ventas de productos y servicios, calcula ambas cifras con base en estudios externos de mercado y califica 2033 como estimación; no es una observación de ingresos. Se ajustó el texto del artículo y la visualización para distinguir estimación 2023 de proyección 2033. [Artículo oficial de UNCTAD](https://unctad.org/news/ai-market-projected-hit-48-trillion-2033-emerging-dominant-frontier-technology) · [Capítulo oficial](https://unctad.org/system/files/official-document/tir2025ch1_en.pdf).
- **UNCTAD, src-061:** la página de la publicación responde HTTP 200 y su título confirma “Inclusive artificial intelligence for development”; no se hizo una lectura integral del informe.

También se completó el título bibliográfico de src-076 y src-078 desde los encabezados/títulos de sus páginas. El nombre de src-068 se corrigió para que corresponda a la publicación enlazada.

### Pendiente al cierre de V4

La comprobación de V4 medía disponibilidad y metadatos. V5 reintentó la auditoría y contrastó las referencias sin acceso directo con fuentes oficiales alternativas; sigue pendiente la revisión exhaustiva de las afirmaciones y cifras citadas en los artículos.

## Actualización V5 (4 de diciembre de 2026)

Se repitió la consulta de disponibilidad de las 72 URL únicas que agrupan los 81 registros:

- 53 URL respondieron con HTTP 2xx.
- 16 respondieron con HTTP 403; la mayoría presenta protección anti-bot. Esto no se tomó como prueba de enlace roto.
- 3 URL de UNESCO fallaron por conexión en esta ejecución.
- No se observaron respuestas 404.

Las 19 URL sin acceso directo se cotejaron con fichas o publicaciones institucionales alternativas. Las evidencias alternativas y la fecha de revisión (4 de diciembre, hora local de Santo Domingo) están asociadas a cada registro en `content/sources.json`; se conservaron sus URLs originales. La ficha visible ahora informa “Ficha bibliográfica cotejada” y muestra el resultado de acceso de cada enlace.

El cotejo confirma identidad bibliográfica (institución, título y pertinencia temática) y disponibilidad o procedencia de la referencia. **No certifica de forma exhaustiva las 81 afirmaciones ni todos los valores de las visualizaciones.** Los datos numéricos requieren revisión claim-by-claim; las notas V4 anteriores sobre BID, MAP, RD Inteligente, CEPAL y UNCTAD conservan su alcance específico.
