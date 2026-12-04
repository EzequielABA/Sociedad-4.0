# Visualizaciones de Sociedad 4.0

Datos estructurados a partir de los doce artículos originales de V2, sin nueva verificación externa. `content/charts.json` es el catálogo; `articles.json` vincula por `chartIds`. Los identificadores de fuentes apuntan a `sources.json`. Conservar los Markdown originales como respaldo.

## Implementación
- Cada visualización debe ocupar su ubicación editorial original (`placementAnchor`). El ancla identifica el bloque, no su extensión: sustituir únicamente las líneas de maqueta de la visualización al renderizar; no eliminar prosa ni duplicar etiquetas. Revisar manualmente los límites.
- Usar Recharts para barras, agrupadas, apiladas, anillos, divergentes y ranking. Usar componentes React semánticos para ratio, KPI, umbrales, rangos, cronologías, pasos, comparaciones, tarjetas y citas.
- Respetar el cero en barras, escala 0–100 para porcentajes y puntuaciones (excepto variaciones relativas), eje negativo cuando corresponda. Los rangos y umbrales no son valores puntuales. Mostrar siempre unidad, período, fuente, notas y proyecciones. No mostrar porcentajes de encuesta como categorías excluyentes.
- Tema oscuro #131313, acento #3CFFD0 y #5200FF; asegurar contraste y no depender solamente del color. En claro adaptar colores. Tooltip accesible, tabla de datos o equivalente textual, diseño móvil sin desbordamiento. No inventar series ni valores faltantes.
- `sourceLinksPending` señala referencias sin enlace directo. No presentar como verificadas las cifras cuya fuente no se ha reabierto. Los esquemas editoriales sin fuente individual se identifican como tales, no como evidencia estadística.
- El ranking ILIA conserva los 20 países; no asignar categorías de madurez si no están documentadas.
- No sumar porcentajes de exposición, productividad y automatización laboral; no mezclar millones de empleos con porcentajes en un eje.
- `statistics.json` conserva el inventario de auditoría anterior; no sustituirlo por el catálogo de visualizaciones.

## Inventario
- article-01: 3 visualizaciones
- article-02: 1 visualizaciones
- article-03: 2 visualizaciones
- article-04: 3 visualizaciones
- article-05: 4 visualizaciones
- article-06: 4 visualizaciones
- article-07: 4 visualizaciones
- article-08: 4 visualizaciones
- article-09: 5 visualizaciones
- article-10: 6 visualizaciones
- article-11: 5 visualizaciones
- article-12: 3 visualizaciones


Actualización: se localizaron los cinco enlaces bibliográficos faltantes. Cinco visualizaciones tienen verificación puntual actualizada; las otras conservan su estado de extracción. La visualización `viz-05-04` mantiene la proyección de UNCTAD, ahora explicita que representa ingresos de ventas y se basa en estudios externos de mercado.
