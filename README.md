# Sociedad 4.0

Revista digital para Historia Universal 101, ITLA (C3-2026). Edición de diciembre de 2026. Lema: «El futuro ya está aquí. ¿Estamos preparados?».

## Requisitos y arranque local

- Node.js 24 LTS (versión de referencia: 24.21.0; definida en `.nvmrc`).
- npm incluido con Node.

```powershell
npm ci
npm run dev
```

Abre la dirección local que indique Next.js. No se requieren cuentas, claves ni servicios externos para recorrer la revista. Los enlaces de YouTube solo cargan sus iframes cuando se pulsa el control de reproducción.

## Comprobaciones

```powershell
npm run validate:content
npm run typecheck
npm run lint
npm run test
npm run build
npm run install:browsers # solo la primera vez en una máquina
npm run test:e2e
```

`npm run normalize:content` regenera `content/normalization-manifest.json`. La normalización actúa al renderizar y conserva intactos los artículos originales; el manifiesto registra sus huellas, transformaciones y ubicación de figuras.

## Estructura

- `content/`: artículos Markdown y catálogos JSON canónicos (noticias, curiosidades, visualizaciones, fuentes, audiovisual, rutas, marca y atribuciones).
- `src/app/`: rutas Next.js App Router.
- `src/components/`: componentes editoriales, gráficos, multimedia, navegación e interacción.
- `src/lib/`, `src/types/`: lectura de contenido, búsqueda, normalización y contratos.
- `scripts/`: validación, descarga e integración local de recursos y generación del manifiesto.
- `tests/`, `e2e/`: pruebas unitarias y de navegador con Playwright.
- `public/images/`: portadas existentes, marca provisional y 20 imágenes documentales en WebP.
- `references/`, `content/originals/`, `assets-review/`, `qa-artifacts/`: material privado y evidencias locales; excluidos de publicación en Git.

## Estado editorial

La app incluye las rutas de `content/routes.json`, 12 artículos, 8 noticias, 12 curiosidades, 9 videos, 1 podcast, 3 recursos institucionales, 6 interactivos, 44 figuras y 81 referencias bibliográficas. Las cifras y referencias conservan sus estados de verificación originales. Los cuatro integrantes y sus artículos asignados están registrados; sus fotografías esperan autorización individual.

Las 20 imágenes documentales se descargaron, inspeccionaron visualmente y prepararon como WebP. Cada crédito muestra autor, pie, ficha y archivo original, licencia y nota de transformación. La revisión de vigencia de licencias y derechos de terceros sigue pendiente; las imágenes son contextuales y no acreditan los hechos noticiosos. La marca también es provisional.

El sitio lleva metadatos `noindex` y no se ha publicado. El canonical y sitemap requieren configurar `NEXT_PUBLIC_SITE_URL` con el dominio aprobado. El informe `docs/IMPLEMENTATION-REPORT.md` es una nota local de revisión excluida del repositorio público; consúltala antes de preparar la entrega.
