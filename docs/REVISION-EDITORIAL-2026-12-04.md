# Revisión editorial y audiovisual — 4 de diciembre de 2026

## Fuentes y datos

Se revisaron 81 registros bibliográficos agrupados en 72 URL distintas mediante GET, redirecciones y lectura de títulos y encabezados HTML. Hubo 55 respuestas HTTP 2xx, 16 respuestas 403 compatibles con protección anti-bot y un fallo de resolución DNS en src-044; no hubo 404. Esta pasada mide disponibilidad y metadatos, no valida de forma exhaustiva que cada texto respalde cada afirmación. El detalle y los casos no comprobados están en [Auditoría de enlaces](AUDITORIA-ENLACES.md).

- **BID, news-04 / src-065:** el comunicado se publicó el 16 de noviembre de 2026. La estimación de 5,1 % del PIB requiere adopción amplia y fuertes aumentos de productividad en una década; el escenario de adopción limitada estima 0,3 %. Se dejó claro que son escenarios, no resultados garantizados. [Comunicado del BID](https://www.iadb.org/es/noticias/una-amplia-adopcion-de-la-ia-puede-aumentar-el-pib-de-america-latina-y-el-caribe-un-51-en-una-decada).
- **Reglamento dominicano, news-08 / src-069:** el anuncio trata del sector público. El MAP prepararía una propuesta durante 2027 para someterla a aprobación por decreto; la noticia ya no la presenta como una norma nacional vigente. [Presidencia de la República Dominicana](https://presidencia.gob.do/noticias/ministerio-de-administracion-publica-elaborara-reglamento-general-de-inteligencia).
- **RD Inteligente, news-06 / src-067:** el millón de personas es una meta de formación, no un resultado alcanzado. Se separaron la fecha del acto (10 de septiembre) y la publicación de la noticia (11 de septiembre de 2026). [Ministerio de la Presidencia](https://minpre.gob.do/comunicacion/notas-de-prensa/gobierno-lanza-programa-rd-inteligente-para-capacitar-a-un-millon-de-dominicanos-en-inteligencia-artificial/).
- **CEPAL, news-07 / src-068:** se corrigió el título y cuerpo para corresponder al resumen ejecutivo del Panorama Social 2026, que cubre sostenibilidad de las pensiones y envejecimiento. [Resumen ejecutivo](https://dds.cepal.org/redesoc/publicacion?id=6457).
- **UNCTAD, src-023 / src-061:** sus páginas respondieron HTTP 200 y se confirmaron títulos oficiales. La consulta de navegador no permitió leer directamente las dos páginas HTML; la proyección de mercado se contrastó con el artículo y capítulo oficiales. El tamaño de mercado representa ingresos estimados por ventas de productos y servicios, usa investigación externa de mercado y distingue la estimación 2023 de la proyección 2033. La lectura integral de ambos informes sigue pendiente. [Artículo](https://unctad.org/news/ai-market-projected-hit-48-trillion-2033-emerging-dominant-frontier-technology) · [Capítulo del informe](https://unctad.org/system/files/official-document/tir2025ch1_en.pdf).

## Audiovisual

Se consultaron los nueve metadatos oEmbed (HTTP 200) y se intentó reproducir cada iframe en el navegador de la revista. Los siete videos con reproducción confirmada son 01, 03, 04, 05, 06, 08 y 09; en el 03–06 y 08–09 se vieron subtítulos o controles de reproducción activos. El video 01 también registró estado de reproducción activo, avance a 1,2 s y cuadro de 360 × 640 en la prueba automatizada.

| Video | Resultado observado |
| --- | --- |
| 01 | Reproducción verificada en navegador. |
| 02 | Inserción bloqueada por LatinAutor - UMPG; YouTube muestra “Video no disponible”. El enlace a la página oficial sigue activo. |
| 03 | Reproducción verificada en navegador. |
| 04 | Reproducción verificada en navegador. |
| 05 | Reproducción verificada en navegador. |
| 06 | Reproducción verificada en navegador. |
| 07 | El reproductor carga sin error, pero no se confirmó avance de imagen o tiempo; sigue pendiente. |
| 08 | Reproducción verificada en navegador. |
| 09 | Reproducción verificada en navegador. |

La respuesta oEmbed confirma metadatos públicos, no una licencia adicional. La reproducción técnica tampoco sustituye la revisión de permisos editoriales o de derechos de cada titular.

## Imágenes documentales

Las 20 fichas (8 noticias y 12 curiosidades) tienen un WebP en su destino correspondiente dentro de `public/images`. El descargador registró seis descargas nuevas, catorce archivos ya existentes y cero fallos; los 20 WebP publicados son idénticos a sus copias de revisión. Las 20 fichas conservan autor, licencia, enlace a la página original, URL de descarga y revisión visual que limita explícitamente su uso a contexto o archivo. Su estado de derechos permanece `integrated_local_not_approved_for_publication`; no se sustituuyó ninguna URL porque no hubo fallos.

## Marca, legibilidad y revisión académica

- Se revisaron los seis recursos gráficos y se aprobaron **para la vista previa local**. La aprobación final de marca por parte del grupo queda pendiente.
- Se aumentó el cuerpo base a 18 px, se elevaron etiquetas pequeñas a 12 px y los avisos de reproducción a 14 px. La comprobación visual y de desbordamientos a tamaños de laptop y móvil forma parte de E2E.
- La documentación académica ya incluye presentación, introducción, objetivos, índice, metodología y conclusión. El equipo entregó cuatro nombres y fotos, y Ezequiel confirma que todos autorizaron su uso. El reparto de los 12 artículos quedó aprobado y equilibrado en tres por persona (2,587–2,613 palabras aproximadas). Las autorías y responsabilidades están registradas; las matrículas no se publican. La aprobación editorial completa del grupo sigue pendiente.
- En `content/academic.md` queda la línea “Organización de las páginas web” al final, sin encabezado. Se conserva hasta que el grupo confirme si es contenido que debe incorporarse o un apunte de trabajo.

## Pruebas

En la revisión del 4 de diciembre de 2026 pasaron la validación de contenido, TypeScript, ESLint completo y las 6 pruebas unitarias. El renderizado Markdown estático confirmó los 8 IDs de encabezado, los 7 vínculos académicos internos y los 12 enlaces a artículos del índice. No se ejecutaron build ni E2E del navegador en esta actualización; la comprobación HTTP local fue denegada por los permisos de sockets del entorno.

La página de preview permanece en `http://localhost:3000/videos`. No se publicó ni desplegó el proyecto.

## Actualización de fuentes e índice — 4 de diciembre de 2026

Se actualizaron las 81 fichas bibliográficas tras consultar sus 72 URL únicas: 53 dieron HTTP 2xx, 16 respondieron 403 y 3 URL de UNESCO fallaron por conexión. Los bloqueos y errores de red se cotejaron con referencias institucionales alternativas y se enlazó esa evidencia en cada registro afectado. La etiqueta “Ficha bibliográfica cotejada” indica que se comprobó institución, título y tema; no afirma que se hayan verificado exhaustivamente todas las cifras de los artículos. Detalle: [Auditoría de enlaces](AUDITORIA-ENLACES.md).

En “Sobre el proyecto”, los ocho enlaces de “En esta página” comparten ahora anclajes ASCII explícitos con el índice lateral. El índice general enlaza los 12 artículos, las secciones multimedia y las secciones académicas. Se corrigió el nombre citado del documento para eliminar “(2)”; el PDF no está incluido en el repositorio.

## Cierre de revisión — 5 de diciembre de 2026

- Se cotejaron las 44 visualizaciones y las 17 métricas auxiliares con sus fuentes primarias o institucionales. Cada visualización y métrica conserva fecha, nota de alcance, referencias relacionadas y enlace de evidencia; las síntesis editoriales se identifican como tales. En el registro de métricas ya no queda el estado de extracción `no_reverificado`.
- Se precisó que las cifras de UIT describen uso de internet; que el “menos del 10 %” de UNESCO mide orientaciones formales sobre IA en instituciones encuestadas en 2023; y que el informe completo de UNCTAD atribuye más del 40 % de la inversión empresarial mundial en I+D a 100 empresas. Se documentó la diferencia con la noticia web de UNCTAD, que describe la cifra como I+D en IA. También se documentaron como modeladas las estimaciones ILIA de adopción empresarial y como estimaciones/proyecciones externas las cifras del mercado de IA.
- La página de portada muestra los nombres asociados al reportaje destacado; se eliminó el aviso heredado de autoría pendiente. La prueba responsive encontró y corrigió un ancho intrínseco de 330 px en el cuerpo del artículo a 320 px.
- El PDF de instrucciones académicas está integrado en `public/documents/TRABAJO_FINAL_ITLA_HIS-UNI_101_MODIFICADO.pdf`, enlazado desde la página académica y comprobado como PDF válido. El original no contiene nombres, correos ni números de matrícula; la primera página se revisó visualmente.
- El video 02 carga como enlace externo, pero su inserción está bloqueada por LatinAutor - UMPG. El 07 carga sin error, aunque no se confirmó avance del video. La reproducción se confirmó en 01, 03–06 y 08–09. Estos resultados técnicos no representan una autorización de derechos; sigue pendiente esa revisión editorial.
- Siguen pendientes la aprobación editorial final del grupo y la aprobación definitiva de los seis recursos gráficos de marca. El consentimiento de las cuatro fotos está confirmado y el reparto de tres artículos por integrante fue aprobado.
- Verificación automatizada final de esta actualización: 12 rutas/casos E2E, seis pruebas unitarias, validación de contenido, TypeScript, ESLint y build de producción; no se publicó ni desplegó el sitio.
