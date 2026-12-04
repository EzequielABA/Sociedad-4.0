# Sociedad 4.0 — Requisitos y criterios de aceptación

Versión 5 · 4 de diciembre de 2026 · Documento de alcance y pruebas; no certifica implementación ni exactitud externa.

## 1. Objetivo y alcance

Revista digital para Historia Universal 101, ITLA, C3-2026, docente Alexis Batista. Temas 2 y 7: desigualdad social de las riquezas y desarrollo de la democracia y el socialismo; revolución tecnológica, IA y efecto en desigualdad social. Identidad «Sociedad 4.0», lema «El futuro ya está aquí. ¿Estamos preparados?». Usar contenido original y un diseño editorial inspirado estructuralmente en las cuatro referencias locales de The Verge, con marca propia. La edición es diciembre 2026, no un portal que simula publicación continua.

Documentos de referencia internos: `DESIGN-SYSTEM.md` para diseño, `ARCHITECTURE.md` para implementación, `VISUALIZACIONES.md` para figuras, `ESTADO-Y-REGLAS.md` y `AUDITORIA-ENLACES.md` para estado de contenido. En conflicto, conservar datos originales y reglas de integridad; no inventar para resolver. Registrar decisiones no confirmadas. Los estados de auditorías anteriores son históricos, no evidencia de prueba nueva.

## 2. Requisitos académicos (derivados de la consigna)

| ID | Requisito | Criterio de aceptación |
| --- | --- | --- |
| AC-01 | Nombre y presentación | Marca y presentación accesibles; identificar Historia Universal 101, ITLA, edición y docente. |
| AC-02 | Introducción y objetivos | Mostrar texto íntegro de academic.md, objetivo general y siete específicos, índice navegable; incluir justificación y metodología como complementos acordados. |
| AC-03 | Desarrollo por secciones | 12 artículos, 8 noticias, 12 curiosidades, opiniones y audiovisuales, agrupados por temas. |
| AC-04 | Enlaces y multimedia | Referencias por artículo/sección, gráficas explicadas, imágenes con crédito y recursos audiovisuales funcionales o alternativa clara. |
| AC-05 | Conclusión y bibliografía | Conclusión original íntegra, página de fuentes agrupadas y enlaces a publicaciones. |
| AC-06 | Colaboración | Nombres, fotografía de cada integrante y sección/contribución identificable; distribución real y equitativa, validada por el grupo. |
| AC-07 | Entrega | Compartir únicamente el enlace a la carpeta Drive según la consigna; preparar carpeta con acceso y enlace a revista publicada comprobados. No asumir hora exacta: la consigna indica semana del parcial. |

La rúbrica valora estructura de cada entrada (título, texto, multimedia, referencias, etiquetas), calidad y pertinencia del contenido, inserción funcional de multimedia/enlaces, organización de ideas, corrección escrita y colaboración. No prometer calificación. Verificar ortografía y problemas de extracción mediante revisión/diff, nunca reescritura sin aprobación.

## 3. Requisitos funcionales

Prioridad P0 = obligatorio para entrega; P1 = mejora prevista, no sustituye P0. Las pruebas se ejecutarán tras implementar.

| ID | Prioridad | Requisito y aceptación |
| --- | --- | --- |
| F-01 | P0 | Inicio editorial con destacado article-01, historias secundarias, actualidad y secciones. Todos los enlaces apuntan a contenido real. Sin noticias falsas, contadores, anuncios ni suscripción. |
| F-02 | P0 | Navegación: las 18 rutas/patrones definidos en arquitectura; menú responsive con teclado, Escape, foco restaurado y cierre correcto al navegar. Rutas desconocidas devuelven 404. |
| F-03 | P0 | 12 páginas de artículos con título, bajada, categoría, etiquetas, portada, prosa íntegra, autor real cuando se complete, fuentes, figuras y relaciones pertinentes. No duplicar H1, cifras de bloques ni bibliografía. Identificar editorial/opinión. |
| F-04 | P0 | Siete categorías con listados pertinentes, sin relleno. Títulos largos se ajustan sin corte. Cada categoría tiene al menos un artículo principal real. |
| F-05 | P0 | Noticias: 8 textos originales con fecha de publicación institucional, fuente y relevancia; enlaces/anclas estables; validar discrepancias antes de publicar. |
| F-06 | P0 | Curiosidades: 12 elementos, categoría, año, cuerpo, referencia e imagen acreditada cuando disponible. |
| F-07 | P0 | Audiovisual: nueve videos, podcast, tres recursos institucionales, seis recursos interactivos. Video dominicano correcto. Reproducción no automática y fallback siempre visible. |
| F-08 | P0 | Datos: 44 visualizaciones en artículos y explorador; filtros por artículo/tema, notas, unidad, fecha, fuente y tabla/equivalente textual; sin datos inventados. |
| F-09 | P0 | `/sobre-nosotros`: presentación, introducción, justificación, objetivos, índice, metodología, conclusión sin pérdida. |
| F-10 | P0 | `/equipo` y perfiles: nombres, fotos y contribuciones reales, artículos enlazados; no publicar matrícula sin autorización, ni perfilar autores ficticios. |
| F-11 | P0 | `/fuentes`: 81 registros bibliográficos enlazados con sus publicaciones y agrupados; estados no verificados honestos; no contar registros repetidos como fuentes distintas. |
| F-12 | P0 | Búsqueda por título, tags, categoría y cuerpo; consulta compartible en URL; acentos/caso, sin resultados, limpiar y teclado; resultado abre destino real. |
| F-13 | P0 | Tema oscuro inicial, claro y sistema, persistencia y contraste; sin destellos significativos ni estado perdido al navegar. |
| F-14 | P0 | Compartir artículo: Web Share si soportado, copiar URL real como alternativa, mensaje de éxito solo tras copia efectiva. |
| F-15 | P1 | Barra de progreso de lectura, filtros de exploración, orden estable, cargar más/paginación solo con suficiente contenido. Sin Following ficticio ni personalización que requiera cuenta. |
| F-16 | P0 | Carga y manejo de error de imágenes/video; miniaturas documentales nunca sustituidas por IA que simule evento; fallback tipográfico temporal. |

## 4. Requisitos no funcionales y de diseño

| ID | Criterio medible |
| --- | --- |
| NF-01 | Aplicar DESIGN-SYSTEM.md: menta/violeta/oscuro, retícula asimétrica, márgenes, marca vertical de inicio, categorías con franja violeta y tipografía condensada, lectura serif, metadatos mono. No dashboard genérico. |
| NF-02 | Capturas a 390, 768, 820, 1180, 1440 y 1920px; prueba adicional a 320px. Sin desplazamiento horizontal global, textos cortados ni solapamientos ilegibles. Tablas extensas admiten scroll local. Comparar con las referencias privadas sin copiar marca. |
| NF-03 | Teclado funcional, foco visible, Escape, lector de pantalla y nombres accesibles; zoom 200%, contraste objetivo WCAG AA y reducción de movimiento. Prueba automatizada de accesibilidad y revisión manual, no declarar conformidad total sin auditoría. |
| NF-04 | Optimizar imágenes (WebP originales), reserva de dimensiones y carga diferida. Objetivos orientativos de rendimiento: LCP <=2.5 s, CLS <=0.1, INP <=200 ms en condiciones representativas si se dispone de medición; reportar método/entorno, no inventar métricas. |
| NF-05 | TypeScript estricto, build limpio, lint, validación de datos y tests reproducibles; errores de consola relevantes resueltos. |
| NF-06 | No recursos comerciales obligatorios, backend propio, datos privados en cliente ni credenciales comprometidas. Solo dependencias necesarias y licencias comprobadas; fuentes abiertas sustitutas. Referencias HTML nunca públicas. |
| NF-07 | Metadatos por ruta y enlaces canónicos reales, sitemap y robots según estado del sitio; no incluir fechas/autores desconocidos. |

## 5. Matriz de pruebas y cierre

### Pruebas locales automatizadas

1. `validate:content`: parsear todos los JSON; comprobar IDs únicos, relaciones de article/chart/source/video/author, URL HTTP(S), archivos bodyFile y coverImage, 18 patrones de ruta, y catálogo de imágenes. Permitir authorIds vacío solo en modo desarrollo; bloquear release cuando falten responsables reales. Verificar `chartIds` bidireccionalmente, tipos, unidades, anclas y dimensiones. Comprobar suma de donuts únicamente cuando representan partes de un total; no aplicar a encuestas o rangos. Mostrar errores con ID, archivo y campo.
2. `test`: probar normalización de prosa/figuras sin pérdida, búsqueda con/sin tilde, agrupaciones editoriales, formateo de números en es-DO, rangos, fechas nulas y estados de fuentes. Verificar que tokens de interfaz extraídos no se muestran al lector y que cada visualización se renderiza una sola vez por artículo.
3. `test:e2e`: visitar las páginas fijas y todos los 12 slugs; comprobar navegación y enlaces de anclas, 404, categorías, buscador, filtros, copiar/compartir, cambio de tema persistente, menú con teclado, contraste y video/fallback. Usar mocks solo para probar estados de error; mock no acredita reproducción externa. Guardar evidencia local, no los archivos de terceros en repositorio público.
4. `npm ci`, `npm run validate:content`, `npm run typecheck`, `npm run lint`, `npm run test`, `npm run build`, `npm run test:e2e`. Los nombres de scripts son contrato previsto, deben existir al implementar. No usar solo build como evidencia de cumplimiento académico.

### Auditoría manual y externa (obligatoria antes de entrega)

| Control | Estado al elaborar V5 |
| --- | --- |
| 12 artículos, 8 noticias, 12 curiosidades, 12 portadas, 44 gráficas, 81 registros con URL | Inventario local comprobado en V4; contenido no revalidado externamente en V5. |
| 81 referencias | 76 no reabiertas en integración, 3 con estado opened previo, 2 de UNCTAD identificadas por extracto oficial. Contrastar cada afirmación y registrar fecha, URL final y evidencia. |
| Noticias | Revisar fecha y horizonte de estimación del BID, alcance del reglamento dominicano y meta vs resultado del plan RD Inteligente. |
| Videos | 1, 2 y 9 seleccionados por usuario; 3–8 pendientes de confirmación de selección; los nueve tienen embedPlaybackStatus pendiente. Probar en navegador real y conservar enlaces alternativos. |
| Imágenes documentales | 8 noticias, 12 curiosidades sin archivos asignados; buscar fotografías/archivo autorizados y registrar crédito, licencia, origen y alt. Fallback válido para desarrollo; completar o acordar alternativas antes de entrega. |
| Identidad gráfica | Logotipos SVG, favicon e imagen OG pendientes de diseño definitivo; no copiar The Verge. |
| Integrantes | Lista vacía por decisión del usuario de aportarlos al final. Completar nombres, fotografías, contribuciones y autorías; verificar consentimiento. |
| Interacciones originales | CSS y controles analizados previamente; JS real no comprobado. Probar interacciones propias según especificación; no afirmar identidad exacta. |
| Aplicación | No implementada ni probada todavía. |

Cierre de publicación: registrar pruebas reales y fecha, incidencias y resoluciones, diferencias visuales, aprobación del contenido por el grupo, estado de cada fuente y video, permisos de imágenes, autorías y URL final. Si una fuente o video no está disponible, documentar y sustituir solo con publicación que respalde la misma afirmación, con revisión editorial. No esconder incertidumbres ni reemplazar material silenciosamente. No publicar automáticamente; entregar preview y esperar autorización.

## 6. Exclusiones y pendientes posteriores

No están incluidos CMS, registro de usuarios, comentarios, seguidores, publicidad, rankings de popularidad, pago, analítica invasiva ni portal de noticias en vivo. No se requiere almacenar datos personales. La arquitectura y los criterios de esta versión no construyen todavía el sitio. Faltan el inventario gráfico definitivo, `AGENTS.md`, `PROMPT-MAESTRO.md`, implementación, pruebas y publicación. Mantener las decisiones de diseño no confirmadas como propuestas ajustables (taxonomía por IDs, rutas con anclas de noticias/curiosidades, scripts npm, métricas objetivo). Priorizar el requisito académico y la fidelidad editorial sobre funcionalidades accesorias.
