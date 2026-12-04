# Sociedad 4.0 — Arquitectura técnica

Versión 5 · 4 de diciembre de 2026 · Especificación para implementación, no aplicación construida.

## 1. Decisión de arquitectura

Revista editorial en español, estática por naturaleza, con generación de HTML en compilación y pequeñas islas interactivas en cliente. Usar Next.js (App Router), React, TypeScript estricto, Tailwind CSS más CSS propio, Markdown/MDX controlado, Recharts, Lucide React, Fuse.js y Playwright. Despliegue previsto: GitHub y Vercel Hobby para uso académico no comercial, sujeto a las condiciones del plan al desplegar. Sin base de datos, autenticación, CMS, API propia, pagos ni servicios de IA. Los servicios externos se limitan a fuentes, enlaces y reproductores autorizados.

No imponer números de versión sin comprobar compatibilidad. Al iniciar, seleccionar versiones estables compatibles de Node LTS, Next, React, TypeScript y paquetes; registrar versiones exactas en package.json y lockfile, comprobar instalación limpia y documentar Node en `.nvmrc`/`engines`. Usar npm por defecto y no mezclar gestores. No instalar dependencias globales ni alterar políticas de seguridad de Windows. Preferir componentes locales sin dependencias adicionales innecesarias.

Usar generación estática por ruta y `generateStaticParams` para artículos y perfiles reales; no exigir `output: export` ni un servidor propio. Si se elige exportación estática estricta, comprobar imágenes, metadata y rutas con sus restricciones antes de activarla. Mantener la lectura y la navegación funcionales sin JavaScript siempre que sea posible; interacción progresiva para tema, filtros, búsqueda, gráficas y video.

## 2. Organización prevista del repositorio

```text
Sociedad-4.0/
  content/                        # Datos canónicos existentes, no mover ni reemplazar
    articles/                     # 12 originales Markdown
    articles.json
    charts.json
    news.json
    curiosities.json
    videos.json
    resources.json
    sources.json
    statistics.json
    data-downloads.json
    routes.json
    authors.json
    assets-manifest.json
    academic.md
    originals/                    # Respaldo, nunca servir al cliente
  public/images/
    articles/                     # 12 WebP existentes
    news/                         # Pendiente: fotos y créditos
    curiosities/                  # Pendiente: imágenes de archivo
    team/                         # Pendiente: fotografías reales
    branding/                     # Pendiente: identidad definitiva
  src/
    app/
      layout.tsx
      page.tsx
      globals.css
      not-found.tsx
      sitemap.ts
      robots.ts
      (editorial)/
        [category]/page.tsx       # Solo las siete categorías permitidas
        articulos/[slug]/page.tsx
        noticias/page.tsx
        curiosidades/page.tsx
        videos/page.tsx
        datos/page.tsx
        sobre-nosotros/page.tsx
        equipo/page.tsx
        equipo/[slug]/page.tsx
        fuentes/page.tsx
        buscar/page.tsx
    components/
      layout/                    # Header, Footer, Menu, ThemeProvider, VerticalBrand
      editorial/                 # HeroArticle, TopStories, LatestFeed, CategoryShelf, ArticleCard
      articles/                  # ArticleLayout, ArticleByline, ArticleBody, ReadingProgress, SourceReferences
      charts/                    # ChartRenderer, DataChart, ChartDataTable, Timeline, Comparison, KPI
      multimedia/                # VideoPlayer, PodcastLink, ResourceCard
      ui/                        # SearchDialog, FilterTabs, ShareButton, AuthorCard, CuriosityCard
    lib/
      content.server.ts          # Carga/normalización solo servidor
      schemas.ts                 # Contratos y validación de contenido
      categories.ts             # Taxonomía explícita
      editorial.ts              # Destacados, relacionados, orden estable
      search.ts                 # Contrato de índice público
      metadata.ts               # Títulos, descripción, URL canónica
    types/content.ts
  scripts/                       # Validación, transformación editorial, auditoría
  tests/                         # Unitarias e integración
  e2e/                           # Playwright
  docs/                          # Diseño, arquitectura, requisitos, auditorías
  references/                    # HTML y capturas privados, excluidos de git y publicación
  AGENTS.md                      # Fase posterior
  PROMPT-MAESTRO.md               # Fase posterior
  README.md
```

El árbol src es propuesto; no crear carpetas de ejemplo vacías ni declarar funciones implementadas hasta construirlas. No ubicar referencias dentro de public. Excluir `content/originals/` del índice, metadata, rutas y payload del cliente; mantenerlo como respaldo local. No publicar archivos de auditoría privados, instrucciones académicas originales ni fotos sin permiso. Mantener `references/` excluido de git; los HTML son para comparación local, no para reutilizar código, marca, fuentes ni contenido de terceros.

## 3. Rutas y taxonomía

`content/routes.json` contiene 17 entradas sin `/`. Añadir `/` como ruta raíz en la implementación: 18 patrones en total, incluyendo 2 dinámicos. No convertir cada etiqueta en una ruta nueva. Resolver categorías mediante tabla explícita de IDs (propuesta de agrupación, no reemplaza el campo category original):

| Ruta | Artículos principales | Complementarios permitidos |
| --- | --- | --- |
| /tecnologia | article-01, 02, 03, 04 | 06, 09, 10, 11 |
| /economia | article-05, 06, 08 | 03, 04, 11 |
| /democracia | article-07 | 08, 12 |
| /educacion | article-09 | 04, 10 |
| /republica-dominicana | article-10 | 09, 11 |
| /america-latina | article-11 | 10 |
| /opinion | article-12 | Ninguno como opinión sin etiqueta original |

Las etiquetas de los artículos se conservan; los complementarios deben identificarse como relacionados y nunca como contenido adicional inventado. `article-01` es el destacado principal existente; elegir otros destacados por relevancia editorial en configuración explícita, no por métricas ficticias. Las noticias se publican como entradas en `/noticias#news-XX` y curiosidades en `/curiosidades#curiosity-XX`, sin crear rutas de detalle no acordadas. Los enlaces a anclas deben funcionar desde búsqueda, inicio y páginas externas. `notFound()` para categorías/slugs desconocidos. No generar perfiles ficticios: `/equipo` mostrará estado honesto durante desarrollo, y `/equipo/[slug]` solo se generará con datos reales.

## 4. Modelo de datos y contratos

Fuente única: los JSON y Markdown incluidos. No mantener una segunda copia manual en TypeScript. Importar/leer en servidor, validar antes de compilar, normalizar a vistas tipadas y serializar exclusivamente campos públicos requeridos. Los siguientes contratos describen los campos existentes y las extensiones propuestas; no sustituir los JSON con ejemplos.

- Article: `id`, `slug`, `title`, `subtitle`, `category`, `kicker`, `type`, `readingTimeMinutes`, `tags`, `authorIds`, `authorStatus`, `publishedAt` (nullable), `edition`, `featured`, `route`, `coverImage`, `coverCredit`, `bodyFile`, `sourceIds`, `chartIds`, `multimedia`, `notes`. `coverAlt` e `imagePosition` en vista normalizada; posición desde manifest, texto alternativo editorial comprobado visualmente. `relatedArticleIds` y categorías desde configuración explícita, sin circularidad.
- News: `id`, `title`, `slug`, `category`, `date`, `body[]`, `whyItMatters`, `sourceIds`, `sourceUrl`, `sourceLinkStatus`, `image` nullable, `authorIds`. Curiosity: `id`, `title`, `category`, `year` (cadena, admite intervalos), `body[]`, `sourceIds`, `sourceUrl`, `sourceLinkStatus`, `image` nullable, `authorIds`; catálogo dentro de `curiosities.json.items`.
- Sources: `sources.json.publications[]` (id, institution, title, url, linkStatus, verificationStatus y demás campos presentes) e `institutions[]`. Relacionar por ID, no por texto o dominio. Diferenciar `opened`, `official_search_excerpt_only` y `no_reverificado_en_esta_integracion`. Una URL recuperada no es validación de la afirmación. No tratar instituciones como documentos específicos.
- Videos: `videos.json.items[]` con id, título, descripción original, youtubeId, url, articleIds, selectionStatus, embedPlaybackStatus. `podcasts[]`, `institutional[]` se renderizan según sus contratos existentes; enlaces externos sin iframe cuando no se ha confirmado soporte. `resources.json` y `data-downloads.json` son enlaces de recursos, no datasets locales descargados.
- Authors: `authors.json.authors` es actualmente vacío. Extensión propuesta por integrante: id estable, slug, name, photo, articleIds, responsibilities; role, career, bio, studentId opcionales. Validar correspondencia bidireccional; excluir studentId de salida pública salvo consentimiento explícito. Confirmar permiso de retratos. No usar un nombre de ejemplo como real.
- Assets: `assets-manifest.json` relaciona título e imagen con width/height/credit/position/type. Extender para documentales solo cuando existan archivos reales, con URL de origen, autor/institución, licencia/permiso y alt. No asumir licencia por aparecer en sitio institucional.
- Chart: unión discriminada por `kind`, con id, articleId, title, placementAnchor, sourceIds, data, unit, period, note, verificationStatus, dataOrigin, sourceLinksPending; conservar otros campos originales (series, escala, notas, etc.). Usar los tipos reales de cada registro y validar campos específicos. `statistics.json` es un registro de auditoría anterior, no el catálogo de gráficos.

### Integridad y normalización de artículos

Los Markdown recuperados incluyen encabezados planos, metadatos al principio, bloques de gráfica serializados como texto y rastros de citas de interfaz (p.ej. `ITU+1`). No ejecutar como MDX arbitrario ni usar HTML sin sanitizar. Mantener originales intactos. Crear capa de transformación determinista y mapa editorial revisable, con segmentos de prosa, subtítulo, figuras y referencias; registrar cada limpieza en un diff/manifest. Renderizar H1/kicker/bajada desde metadatos una sola vez; convertir únicamente encabezados inequívocos en H2. Usar `placementAnchor` para insertar cada `chartId` y sustituir solo el bloque visual duplicado identificado, preservando todo texto narrativo. Si ancla repetida o bloque ambiguo, marcar revisión manual en vez de eliminar prosa por regex. No borrar notas, cifras, advertencias ni referencias. La bibliografía se resuelve por sourceIds; conservar la lista original en el respaldo. Mantener el cuerpo visible en HTML generado y evitar publicar tokens de UI copiados. No reformular hechos para ajustarlos al diseño.

## 5. Renderizado y componentes

Server Components para páginas, metadatos, listas, artículo, texto académico, bibliografía, portada y navegación base. Client Components pequeños para menú/modal, selector de tema, búsqueda, filtros, compartir, progreso de lectura, reproductor y gráficas interactivas. Pasar datos serializables mínimos. No marcar layout completo con `use client`. Mantener fronteras para no importar fs o datos privados en navegador.

- Home: `Header`, `VerticalBrand`, `HeroArticle`, `TopStories`, `LatestFeed`, `CategoryShelf`, `Footer` siguiendo DESIGN-SYSTEM.md; la portada del destacado es prioritaria; el resto lazy.
- Artículo: `ArticleLayout`, `ArticleByline`, `ArticleBody`, `ReadingProgress`, `SourceReferences`, `ShareButton`, relacionados y figuras insertadas donde corresponden. Los videos se relacionan por articleIds, sin repetirlos indiscriminadamente.
- Categorías: misma plantilla, etiquetas, destacados, archivo con datos reales. Perfiles: misma franja de categoría más retrato y contribuciones verificadas.
- Datos: `ChartRenderer` por `kind`, tabla equivalente, filtro por tema o artículo. Mismo catálogo que artículos. No duplicar fuentes de datos.
- Noticias/curiosidades: listas, anclas estables, tarjetas y crédito; cuando no exista imagen, placeholder tipográfico etiquetado (no URL rota ni imagen artificial presentada como evidencia). 

## 6. Visualizaciones

44 registros y 16 tipos. Recharts para `bar`, `donut`, `grouped-bar`, `diverging-bar`, `ranking`, `stacked-bar`; utilizar CSS/SVG semántico cuando sea más adecuado para `ratio`, `kpi`, `threshold`, `scorecard`, `range-kpi`, `timeline`, `steps`, `comparison`, `cards`, `quote`. `comparison` contiene tanto filas capitalismo/socialismo como grupos `items`; distinguir por estructura validada. No interpretar campos mixtos como datos homogéneos. Para barras y scorecard usar cero; porcentajes de participación en 0–100; variaciones relativas pueden superar 100 o ser negativas. Unidades y período según cada serie/registro; un rango no es media. Todos los gráficos deben disponer de tabla o texto equivalente y mostrar fuente, notas, alcance y proyección. Si no hay fuente individual de un esquema, rotular síntesis editorial. Seguir VISUALIZACIONES.md.

## 7. Búsqueda, tema y multimedia

Generar índice público de documentos en compilación: artículos, noticias, curiosidades y videos (opcionalmente recursos), con id, tipo, title, resumen derivado fielmente, tags, category, route y texto indexable limpio. Fuse.js búsqueda tolerante a tildes/caso y pesos title > tags > resumen > texto; no indexar originales completos sin limpiar, nombres privados ni notas internas. Limitar resultados visuales con opción mostrar más. Consulta en `/buscar?q=...`, diálogo accesible y navegación al resultado. Sin llamadas a IA ni backend.

Tema oscuro inicial; claro y sistema según DESIGN-SYSTEM.md, persistencia local no sensible. Preaplicar tema antes de pintar, sin errores de hidratación. Implementar menú, estados hover/focus, teclado y Escape; respetar reduced-motion. Web Share y portapapeles con fallback de selección manual y confirmación real. No inventar interacción del sitio original: la secuencia dinámica no está comprobada.

Videos: miniatura o tarjeta con botón reproducir y carga diferida de iframe oficial, preferir youtube-nocookie.com, sin autoplay, título y enlace original visible siempre. Video 02 es `uoK_oM6utJ8`. Manejar bloqueo, error de embed y enlace alternativo. Una prueba HTTP o miniatura disponible no confirma reproducción. No almacenar ni redistribuir video ajeno.

## 8. SEO, accesibilidad y seguridad

Metadata por ruta, locale es-DO, `lang="es-DO"`, URL canónica configurada solo al conocer dominio real, Open Graph con marca y portadas propias. `Article`/`NewsArticle` según tipo real y autor/fecha solo si confirmados; no inventar fecha para `publishedAt:null`; mostrar edición diciembre 2026. Sitemap solo páginas públicas reales; staging no indexado mientras falte autoría/fuentes. Evitar trackers y cookies de publicidad, solicitar reproducción al usuario, sin formularios de recolección. Validar URL http(s), proteger links nuevos con rel noopener/noreferrer, evitar HTML no confiable; no secretos en bundle. Usar CSP compatible con iframe y assets propios si se activa, sin deshabilitar protecciones del navegador. Contraste WCAG AA como objetivo; landmarks, skip link, etiquetas, foco, zoom, controles de 44px y equivalentes textuales.

## 9. Compilación, pruebas y publicación

Scripts previstos: `dev`, `build`, `start`, `lint` (ESLint por CLI), `typecheck` (`tsc --noEmit`), `validate:content`, `test`, `test:e2e`. Ajustar configuración al Next instalado sin asumir comandos obsoletos. Lockfile reproducible, `npm ci`, sin errores críticos; tests Playwright en entorno local usando `webServer`. Validación interna sin depender de red; auditoría externa separada con fecha y resultado. Probar cada slug, fuentes, gráficos, manifest, rutas, teclado, temas, búsqueda, video/fallback y 320/390/768/820/1180/1440/1920px. Comparar capturas con referencias localmente, documentar diferencias y no copiar activos ajenos.

Flujo de trabajo: (1) validar datos y preparar normalización; (2) estructura y tokens de diseño; (3) home + artículo piloto + categoría; (4) restantes páginas, visualizaciones y multimedia; (5) autorías/recursos documentales; (6) QA, auditoría, revisión del grupo; (7) publicar en Vercel y comprobar URL pública real; (8) preparar carpeta Drive para entrega según consigna. No publicar automáticamente sin aprobación ni dar por completada una prueba pendiente. No introducir credenciales o dependencias pagadas sin autorización.
