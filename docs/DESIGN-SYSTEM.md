# Sociedad 4.0 — Sistema de diseño editorial

**Versión 1.0 · 4 de diciembre de 2026 · Especificación para Codex**

Revista académica de Historia Universal 101, ITLA. Lema: «El futuro ya está aquí. ¿Estamos preparados?». Recrear la organización editorial, jerarquía, densidad, composición asimétrica y comportamiento responsive de las referencias de The Verge, con marca, contenido, ilustraciones y código propios. No construir un dashboard, una landing genérica ni una colección uniforme de tarjetas.

## 1. Referencias y alcance de la evidencia

Cuatro HTML SingleFile del 4 de diciembre de 2026, revisados nuevamente en esta etapa mediante lectura del DOM y CSS. Las nueve capturas interiores de la etapa anterior son referencias estáticas. Los scripts ejecutables de los cuatro archivos están vacíos; por tanto, las interacciones dinámicas originales no están verificadas. Las reglas propuestas de interacción de este documento son requisitos para Sociedad 4.0, no afirmaciones sobre el comportamiento exacto de The Verge.

| Archivo privado | Página original | Uso |
|---|---|---|
| `references/home.html` | https://www.theverge.com/ | Portada, columna de actualidad, estanterías temáticas |
| `references/article.html` | https://www.theverge.com/tech/1048977/google-gemini-4-live-launch | Artículo, firma, portada y lectura |
| `references/category.html` | https://www.theverge.com/ai-artificial-intelligence | Cabecera de sección, destacados y listado |
| `references/author.html` | https://www.theverge.com/authors/emma-roth | Perfil, fotografía y publicaciones |

Las capturas se guardan en `references/screenshots/{desktop,tablet,mobile}/`. Los archivos no son páginas para servir, copiar ni embeber. No utilizar sus fuentes incrustadas, fotografías, SVG de marca, textos, scripts, anuncios, avisos legales o datos de usuarios. Excluir `references/` del sitio público y del repositorio público; mantenerlas localmente para Codex. No distribuirlas como parte del resultado web. No cargar recursos de The Verge en producción.

## 2. Tokens de color

Valores observados en las variables CSS de los HTML (`_1nfixzc0` oscuro; `_1se63890` claro, cuando se conserva). Los nombres de tokens son propios.

| Token | Oscuro inicial | Claro |
|---|---|---|
| `--page` | #131313 | #FFFFFF |
| `--text` | #FFFFFF | #131313 |
| `--text-secondary` | #E9E9E9 | #4A4A4A |
| `--muted` | #949494 | #636363 |
| `--surface` | #313131 | #E9E9E9 |
| `--rule` | #313131 | #E9E9E9 |
| `--rule-strong` | #4A4A4A | #BDBDBD (adaptación) |
| `--accent` | #3CFFD0 | #5200FF |
| `--accent-contrast` | #131313 | #FFFFFF |
| `--highlight` | #5200FF | #3CFFD0 |
| `--category-banner` | #5200FF | #5200FF |
| `--banner-text` | #FFFFFF | #FFFFFF |

El violeta de marca permanece en ambos modos. En modo claro no usar menta como texto sobre blanco. En oscuro, no usar violeta puro como texto pequeño sobre #131313: usar un violeta más luminoso (por ejemplo #A78BFA) o texto blanco. Comprobar contraste WCAG AA, incluidos hover, focus y gráficos. No añadir gradientes decorativos salvo la transición localizada de cabecera y el oscurecimiento de portada; no añadir glassmorphism, glow excesivo ni sombras genéricas.

## 3. Tipografía

Las fuentes de referencia son Manuka (display 900), PolySans (sans), FK Roman Standard (serif) y PolySans Mono. Sustituciones de proyecto propuestas, sin extraer fuentes originales: Anton, Space Grotesk, Source Serif 4 e IBM Plex Mono. Anton tiene peso real 400; no simular 900. Su ancho difiere de Manuka, por lo que la escala final debe ajustarse mediante pruebas de composición y no estirando texto artificialmente. Usar fuentes con licencia abierta, guardar sus avisos de licencia y permitir fallback. Fallback: Impact, Arial, Georgia, monospace. No depender de una petición a servicios externos en tiempo de lectura.

| Rol | Referencia CSS | Implementación inicial |
|---|---|---|
| Cabecera categoría/autor | 107px/1, peso 900; 160px/1 desde 1180 | Anton, `clamp(3.5rem, 10vw, 10rem)`, ajuste de títulos largos y salto de línea |
| Titular artículo | 22px/1, 700; 44px/1 desde 1180 | Space Grotesk 700, 22–44px, line-height 1.05–1.12 |
| Bajada artículo | CSS conserva 22px/1.2, 300 y 30px/1.1, 300; la variante concreta puede ocultarla | 20–30px, 400, visible cuando el contenido la incluye |
| Texto artículo | 18px/1.6, 400, tracking -.01em | Source Serif 4 18px/1.6; nunca reducir para encajar |
| Descripción categoría/autor | 19px/1.4; 22px/1.4 en escritorio | Source Serif 4 19–22px/1.4 |
| Destacados de categoría | 28px/1; 34px/1 escritorio, 700 | Space Grotesk 28–34px/1.08 |
| Titular de listado | 20px/1; 24px/1 escritorio en variante observada | 20–24px/1.12, 700 |
| Etiquetas y metadatos | 11–14px sans/mono, algunas mayúsculas con .1em | IBM Plex Mono 11–12px; firma y crédito 12–14px |
| Navegación | compacta, tamaño pequeño | 12–14px sans, peso 600 |

Mantener titulares con contraste de escala; no poner toda la revista en mayúsculas. Permitir tildes, ñ y signos de apertura. Usar `overflow-wrap` en URLs y nombres largos; no truncar titulares ni créditos esenciales. En pantallas pequeñas los títulos largos pueden ocupar varias líneas.

## 4. Rejilla y puntos de ruptura

| Ancho | Referencia observada | Adaptación propia |
|---|---|---|
| 320–767px | Portada hasta 600px; padding lateral 10px en bloque principal, 16px en shelves; interiores margen 20px | Columna única; márgenes 16–20px; menú compacto |
| 768–1179px | Portada sigue con máximo 600px, cambio de logo/hero y destacados; interiores máximo 700px | Mantener lectura estrecha centrada; destacados en 2 columnas si caben |
| >=1180px | Portada máximo 1300px, columna principal hasta 800px, rail 421px, margen y padding izquierdo 40px, borde dashed | Dos columnas con `minmax(0,1fr)`; rail 421px incluyendo padding; adaptar si hay desbordamiento |
| >=1440px | No ampliar más allá de los máximos anteriores | Centrar composición; aprovechar espacio exterior, no escalar texto sin límite |

Interiores: máximo 700px base, 1100px desde 1180px. Cuerpo de lectura de artículo alrededor de 600px (medición de la etapa previa); a 390px quedan 350px con márgenes de 20px. En el CSS original también existen umbrales de cabecera a 901px y variantes de contenedor; no tratar todos los media queries de terceros como breakpoints globales. Usar escala de espaciado propia 4/8/12/16/20/24/30/40/60/80/100/130px; 40px entre módulos compactos, 80–130px en separaciones grandes de escritorio. Reducir en móvil sin eliminar jerarquía.

## 5. Elementos globales

- `Header`: marca compacta original S4.0, enlaces de categorías, búsqueda, menú y selector de tema. Interior con gran marca de fondo discreta, franja violeta en categoría y autor; no reproducir logotipo de The Verge. En móvil mostrar acciones esenciales y el menú. Un único landmark `nav` principal, enlaces activos con `aria-current`.
- `VerticalBrand`: logo original vertical superpuesto al hero cuando hay espacio; horizontal en móvil. En referencia el SVG se rota -90° desde 768px, ancho 520px y 658px desde 1180px. Estos valores pertenecen al logotipo original y no son dimensiones obligatorias para Sociedad 4.0. Evitar cubrir caras, títulos o controles.
- `Footer`: identidad, categorías, videos, datos, equipo, sobre la revista, fuentes, ITLA / Historia Universal 101 / C3-2026. No añadir redes sociales, afiliaciones o suscripciones ficticias.
- `SectionHeading`: línea fina de acento, etiqueta de sección compacta, titular y enlace «Ver más» cuando hay destino real.
- `ArticleCard`: esquinas rectas, imagen recortada, título, autor real cuando esté definido, categoría y tipo. Sin sombra, borde de contenedor redondeado, comentarios o métricas inventadas. No envolver enlaces interactivos dentro de otros enlaces.

## 6. Inicio `/`

Referencia DOM: `.duet--homepage--hero`, `_1e7jslx*`, `.duet--homepage--category-shelf`, `.duet--layout--river`. Orden adaptado a la revista:

1. Navegación y marca.
2. Artículo principal «El futuro no será igual para todos» con portada dominante; hero hasta 680px, relación visual 5:4 observada, titular parcialmente superpuesto con -45px como referencia, ajustado para legibilidad. La imagen fuente es más ancha: recortar con `object-fit:cover` y posición configurada por artículo, nunca deformarla. Contraste detrás del título si necesario.
3. Cuatro historias secundarias: rejilla 2×2 desde 768px si cabe, lista o rejilla adaptable en móvil; divisores finos. Selección editorial propia, no ranking de popularidad.
4. Rail de actualidad en escritorio, integrado debajo del hero en móvil. Inspirado en el selector de cápsula Latest/Following: utilizar «Noticias / Curiosidades» o «Lo último / Selección editorial» como estados con contenido real. Decisión de adaptación: sin Following, cuenta, estadísticas de visitas o comentarios. Píldoras 11–12px, radius 24px, estado activo menta en oscuro y violeta en claro. El rail no puede impedir leer el resto de página.
5. Bloques curados, estanterías por categoría, sección audiovisual y explorador de datos. Alternar tarjeta destacada con listados, utilizar los 12 artículos sin inventar más. El artículo principal no necesita repetirse en cada módulo.
6. Enlaces a presentación académica y equipo, footer.

No conservar posiciones vacías que correspondían a publicidad en la referencia. En el sitio original la columna principal tiene gaps de 130px en escritorio y 40px base; adaptar según contenido. Evitar columnas ficticias y duplicación móvil/escritorio en el árbol accesible.

## 7. Artículo `/articulos/[slug]`

Referencia: `.cbn62f1` (titular), `._1044qiz3` (contenedor), `._1044qizx` (proporción 3:2), nav sticky y bloques Related / More in Tech / Top Stories.

- Categoría y etiquetas, titular, bajada cuando exista; portada 3:2 dentro de una composición editorial. En escritorio, referencia medida previamente: imagen 600×400px y firma/fecha/acciones en columna derecha alineada cerca de la base de la portada. En móvil y tableta, colocar debajo de la portada; preservar orden lógico de lectura. Crédito inmediatamente bajo imagen. La variante observada no siempre muestra la bajada; aquí no ocultar contenido original.
- Firma enlazada al perfil del integrante cuando se confirme. Avatar pequeño de 36px como referencia. Si autor aún no está asignado, estado interno «pendiente», no inventar nombres o biografías ni publicar marcadores de prueba como autores reales.
- Cuerpo de lectura 600px centrado o alineado en la columna de lectura. Serif, párrafos con 1.6 de interlineado y separación 16–24px. Subtítulos sans, enlaces subrayados; citas, notas, listas y figuras en su contexto. No editar prosa para encajar diseño.
- Integrar `chartIds` y `placementAnchor` de `content/charts.json` siguiendo `docs/VISUALIZACIONES.md`. Cargar reproductores pertinentes con título y alternativa. Mostrar fuentes específicas con nombre, enlace y estado de auditoría interno. Etiquetas, artículos relacionados de verdad, navegación a categoría. Opinión: rótulo visible «Opinión editorial».
- Barra de lectura opcional y navegación sticky compacta al desplazarse: funcionalidad propia; no afirmar que replica el umbral exacto original. No tapar encabezados al navegar a anclas (`scroll-margin-top`). Compartir y copiar enlace canónico, sin contador ficticio. No paywall.

## 8. Categorías y perfiles

Categorías: `/tecnologia`, `/economia`, `/democracia`, `/educacion`, `/republica-dominicana`, `/america-latina`, `/opinion`.

Referencia de categoría: `.dxb1h8*`, `.bpecqnq`, `.x96f282`. Franja violeta superior, título blanco condensado de gran tamaño, leve transición al fondo oscuro. El CSS presenta solapamiento -30/-43px en variantes de tableta/escritorio; no copiar valores si cortan títulos largos. Descripción editorial 19–22px, etiquetas relacionadas, dos destacados (imágenes 3:2, 530×353px medidos en escritorio en etapa previa); una columna móvil. «Lo último en [categoría]» con miniatura a derecha (195×130px en referencia previa), metadatos y reglas horizontales, contenido real. Paginación solo si la cantidad lo justifica. En categorías con un artículo, no rellenar el espacio con duplicados. La franja violeta conserva texto blanco en claro; transición hacia el fondo correspondiente.

Autores: `/equipo` es un índice de integrantes propio; `/equipo/[slug]` sigue la referencia del perfil. Franja y título como categoría, retrato circular 90px base, 150px desde 1180px (`._1f4081d5`), separación 20px escritorio. Rol, biografía, responsabilidades y artículos a cargo; datos reales pendientes del grupo. Lista «Publicaciones de [nombre]». Sin Follow, redes o credenciales no entregadas. No sustituir fotos reales por personas generadas con IA. No mostrar matrícula públicamente sin acuerdo del grupo.

## 9. Otras páginas (adaptaciones, no plantillas observadas)

- `/noticias`: cabecera editorial, noticia destacada y lista cronológica, fecha y medio institucional. Foto real con créditos/licencia cuando esté disponible; si falta, usar composición tipográfica neutra etiquetada, no imagen IA que simule el acontecimiento.
- `/curiosidades`: tarjetas compactas, año y categoría predominantes, texto breve con fuente. Imágenes de archivo autorizadas; si faltan, tarjetas tipográficas.
- `/videos`: cabecera «En video», reportaje destacado y lista de videos, podcast y materiales institucionales. Formato 16:9, miniaturas y enlaces oficiales; sustituir video dominicano por ID `uoK_oM6utJ8` como consta en contenido. No reproducir automáticamente.
- `/datos`: gráficas clasificadas por tema y filtros, con tabla accesible, contexto y fuente. Seguir las 44 visualizaciones estructuradas, sin inferir cifras ni escalas.
- `/sobre-nosotros`: presentación, introducción, justificación, objetivos, índice, metodología y conclusión de `academic.md` íntegros.
- `/fuentes`: listado agrupado por institución/tema, enlaces directos, referencias por artículo; mostrar estado honesto cuando no se haya comprobado. 81 registros no equivalen necesariamente a 81 documentos únicos.
- `/buscar`: búsqueda por título, resumen, tags, cuerpo y categoría; resultados con enlaces reales, mensaje vacío útil; conservar consulta en URL si procede.

## 10. Gráficas, recursos y marca

Paleta oscura #131313, menta #3CFFD0, violeta #5200FF y tonos accesibles. Títulos sans, etiqueta mono, fuentes legibles; unidades, período, rango, advertencias y notas originales. No mezclar unidades, no convertir datos de encuesta independientes en un pastel. Usar Recharts en gráficos numéricos; React semántico para cronologías e indicadores. Datos de `charts.json`, no valores hardcodeados fuera del catálogo. Tabla o descripción alternativa accesible. En móvil permitir desplazamiento local de tablas extensas sin scroll horizontal de página.

Portadas existentes en `public/images/articles/`, resolver rutas por `assets-manifest.json`. Dimensiones originales conservadas, recortes hero 5:4, artículo/tarjeta 3:2 y miniatura según componente. Reservar aspect ratio para evitar CLS. WebP, tamaños responsivos, carga diferida bajo el pliegue; hero prioritario. Alt descriptivo no redundante. Indicar «Ilustración editorial generada con IA» cuando corresponda. No estirar imágenes ni generar sustitutos sin aprobación. Las imágenes de noticias, curiosidades, retratos y marca definitiva no están incluidas en esta etapa. SVG propios para logotipo horizontal/vertical/compacto y favicon; propuesta tipográfica original, sin imitar trazos de terceros. OG 1200×630px; no usar portada The Verge.

## 11. Interacciones y accesibilidad

Evidencia CSS: hover de titular mediante subrayado de acento; enlaces del cuerpo con `box-shadow` inset que resalta parte inferior; variantes de botón con transición `.1s`; cápsulas de selector con focus visible y fondo activo; rail selector sticky; elementos de navegación superpuestos con posición fija. No se conoce la secuencia real de estados JS, duración de overlays o persistencia del original.

Requisitos propios:

- Menú: panel accesible con botón, `aria-expanded`, foco inicial, cierre Escape y clic exterior cuando modal, restauración de foco y bloqueo de scroll solo mientras esté abierto. Todos los destinos utilizables por teclado. Buscar: diálogo o página, enviar consulta, cerrar y navegar sin resultados falsos.
- Tema oscuro por defecto; opción claro y sistema. Persistir selección local, aplicar antes del primer pintado para evitar destellos, respetar `prefers-color-scheme` solo si se selecciona sistema. Comprobar contraste en ambos modos.
- Selector de actualidad y filtros: botones o tabs según semántica, estado seleccionado accesible, solo contenido correspondiente. Paginación/cargar más solo cuando haya publicaciones reales adicionales.
- Hover: subrayado fino de acento en titulares; resaltado en enlaces de lectura sin disminuir contraste. Focus visible de 2px con offset 2px. Transición de color/subrayado 100–150ms; overlay propio 160–220ms si se usa animación. `prefers-reduced-motion` elimina movimiento no esencial. No depender de hover para funciones.
- Compartir con Web Share si disponible; fallback copiar enlace, confirmar resultado solo tras éxito. Reproductor con carga bajo demanda, fallback a URL original si embedding no permitido. No asumir reproducción verificada.
- HTML semántico, un H1 descriptivo por página, navegación de salto a contenido, landmarks, botones etiquetados, imágenes con alt, objetivos táctiles de aproximadamente 44px, orden de foco lógico, sin trampas fuera de modales. No sustituir texto por imágenes. Nada debe cortar títulos, diagramas ni enlaces a zoom 200%.

## 12. Criterios de aceptación para Codex

1. Abrir las cuatro referencias localmente antes de implementar, en vez de inferir apariencia a partir del nombre The Verge. Usar las capturas privadas como comparación estructural, no como objetivo de copia de marca.
2. Capturas Playwright de `/`, una categoría con títulos largos, un artículo con visualizaciones y un perfil real (cuando existan datos); resoluciones 390, 768, 820, 1180, 1440 y 1920px. Prueba adicional a 320px y zoom 200%. Comparar jerarquía, anchos, posición de marca, portada, rail, encabezados y firma.
3. Revisión de modo claro/oscuro, teclado, foco, reducción de movimiento, enlaces internos y externos, búsqueda, filtros, navegación y compartir. Confirmar reproducción incrustada o fallback de cada video en navegador real. No declarar pruebas superadas sin ejecutarlas.
4. Verificar que ningún contenido original desaparece: 12 artículos, 8 noticias, 12 curiosidades, 9 videos, recursos, 44 visualizaciones, 81 registros bibliográficos y textos académicos. No duplicar cifras ni inventar popularidad. Comparar manifest con imágenes existentes y distinguir faltantes.
5. Rechazar: dashboard de tarjetas uniformes, efectos glass, títulos gigantes ilegibles, tipografía propietaria extraída, portadas deformadas, lorem ipsum, métricas ficticias, marcas o publicidad de The Verge, rutas rotas y desplazamiento horizontal global.
6. Validar build, lint, TypeScript, pruebas y revisión manual antes de publicar. Las especificaciones de arquitectura y el prompt maestro se documentarán por separado; este archivo no acredita que el sitio ya esté implementado.

## 13. Registro de comprobación

Confirmado en HTML: cuatro plantillas, variables de ambos temas (donde están presentes), dimensiones CSS de portada y rail, breakpoints, tipografías originales, tamaño de cabeceras y retratos, hover y selector de actualidad. Las dimensiones de imagen y lectura anotadas como mediciones previas proceden de la revisión visual anterior, no de un nuevo renderizado de Chromium en esta etapa. Las capturas interiores conservan banners de privacidad y algunas imágenes no cargadas; no reproducir esos defectos. No se ha verificado el funcionamiento JS del sitio vivo. Las sustituciones de fuente, escala de textos largos, controles propios y páginas adicionales son decisiones de implementación propuestas para Sociedad 4.0.
