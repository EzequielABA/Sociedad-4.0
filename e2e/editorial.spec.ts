import { test, expect } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";
import type { Page } from "@playwright/test";

const root = process.cwd();
const articles = JSON.parse(fs.readFileSync(path.join(root, "content/articles.json"), "utf8")) as Array<{ id: string; route: string; title: string }>;
const authors = JSON.parse(fs.readFileSync(path.join(root, "content/authors.json"), "utf8")).authors as Array<{ id: string; slug: string; name: string; articleIds: string[] }>;
const statistics = JSON.parse(fs.readFileSync(path.join(root, "content/statistics.json"), "utf8")) as Array<{ id: string; relatedChartId: string; relatedSourceIds: string[]; verificationStatus: string; verificationNote: string; verificationDate: string; verificationEvidenceUrl: string }>;
const chartRecords = JSON.parse(fs.readFileSync(path.join(root, "content/charts.json"), "utf8")) as Array<{ id: string; sourceIds: string[]; verificationEvidenceUrl?: string }>;
const routes = JSON.parse(fs.readFileSync(path.join(root, "content/routes.json"), "utf8")) as Array<{ path: string; title: string }>;
const visit = async (page: Page, url: string) => {
  const response = await page.goto(url, { waitUntil: "domcontentloaded" });
  const guide = page.getByRole("dialog", { name: "¿Qué quieres encontrar?" });
  await guide.waitFor({ state: "visible" });
  await page.getByRole("button", { name: "Cerrar guía" }).click();
  return response;
};
const waitForHydration = (page: Page) => page.waitForLoadState("load");

async function prepareFullPage(page: Page) {
  await page.evaluate(async () => {
    const step = window.innerHeight;
    const pageHeight = document.documentElement.scrollHeight;
    for (let top = 0; top < pageHeight; top += step) {
      window.scrollTo(0, top);
      await new Promise((resolve) => window.setTimeout(resolve, 60));
    }
    window.scrollTo(0, 0);
    await new Promise((resolve) => window.setTimeout(resolve, 200));
  });
}

test("la guía se abre al entrar y ofrece Equipo y Sobre el proyecto", async ({ page }) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const guide = page.getByRole("dialog", { name: "¿Qué quieres encontrar?" });
  await expect(guide).toBeVisible();
  await expect(guide.getByRole("link", { name: /Ir a Sobre el proyecto/i })).toHaveAttribute("href", "/sobre-nosotros");
  await expect(guide.getByRole("link", { name: /Ver equipo editorial/i })).toHaveAttribute("href", "/equipo");
  await page.getByRole("button", { name: "Cerrar guía" }).click();
  await expect(guide).toHaveCount(0);
});

test("inicio y rutas editoriales fijas muestran contenido real", async ({ page }) => {
  await visit(page, "/");
  await expect(page.locator("main#main h1")).toContainText("El futuro ya está aquí");
  await expect(page.locator(".home-hero__byline")).not.toContainText(/pendiente de confirmación/i);
  for (const route of routes.filter((item) => !item.path.includes("["))) {
    const response = await visit(page, route.path);
    expect(response?.status(), route.path).toBe(200);
    await expect(page.locator("main#main h1").first(), route.path).toBeVisible();
  }
});

test("los doce artículos conservan título y página editorial", async ({ page }) => {
  for (const article of articles) {
    const response = await visit(page, article.route);
    expect(response?.status(), article.id).toBe(200);
    await expect(page.locator("main#main h1")).toHaveText(article.title);
    await expect(page.getByTestId("article-body")).toBeVisible();
  }
});

test("equipo y perfiles muestran el reparto aprobado de artículos", async ({ page }) => {
  const response = await visit(page, "/equipo");
  expect(response?.status()).toBe(200);
  await expect(page.locator(".team-card")).toHaveCount(4);
  await expect(page.locator(".team-card__portrait img")).toHaveCount(4);
  await expect(page.locator(".team-card__articles li")).toHaveCount(12);

  for (const author of authors) {
    const profileResponse = await visit(page, `/equipo/${author.slug}`);
    expect(profileResponse?.status(), author.slug).toBe(200);
    await expect(page.locator("main#main h1")).toHaveText(author.name);
    await expect(page.locator(".author-profile__portrait img")).toHaveCount(1);
    await expect(page.locator(".author-articles__list .article-card")).toHaveCount(author.articleIds.length);
  }
});

test("figuras, anclas, bibliografía y error 404 están disponibles", async ({ page }) => {
  await visit(page, "/datos");
  await expect(page.locator("[data-chart-id]")).toHaveCount(44);
  await expect(page.locator("[data-chart-id] .chart-audit-status")).toHaveCount(44);
  await expect(page.getByText(/extracted_from_original_article_not_reverified/)).toHaveCount(0);
  await visit(page, "/noticias#news-01");
  await expect(page.locator("#news-01")).toBeVisible();
  await visit(page, "/curiosidades#curiosity-12");
  await expect(page.locator("#curiosity-12")).toBeVisible();
  await visit(page, "/fuentes");
  await expect(page.locator(".source-group li")).toHaveCount(81);
  const response = await visit(page, "/articulos/no-existe");
  expect(response?.status()).toBe(404);
});

test("búsqueda conserva la consulta y encuentra títulos con tildes", async ({ page }) => {
  await visit(page, "/buscar?q=america%20latina");
  await waitForHydration(page);
  await expect(page.getByRole("searchbox")).toHaveValue("america latina");
  await expect(page.getByRole("link", { name: /América Latina: ¿participante/ })).toBeVisible();
  await page.getByRole("searchbox").fill("xyzzzz no coincide");
  await expect(page.getByText(/No encontramos/)).toBeVisible();
});

test("tema persistente y navegación de menú por teclado", async ({ page }) => {
  await visit(page, "/");
  await waitForHydration(page);
  const trigger = page.getByRole("button", { name: /Secciones/ });
  await trigger.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("dialog", { name: "Menú de secciones" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(trigger).toBeFocused();
  await page.getByRole("button", { name: /Tema actual/ }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.reload({ waitUntil: "load" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("videos muestran el estado comprobado y conservan enlaces originales", async ({ page }) => {
  await visit(page, "/videos");
  await expect(page.locator(".video-entry")).toHaveCount(13);
  await expect(page.locator(".video-entry[id^='video-'] iframe")).toHaveCount(9);
  await expect(page.locator("#video-01").getByText(/Reproducción verificada en este navegador/)).toBeVisible();
  await expect(page.locator("#video-02").getByText(/bloquea la inserción.*LatinAutor - UMPG/i)).toBeVisible();
  await expect(page.locator("#video-07").getByText(/no se confirmó que el video avanzara/i)).toBeVisible();
  await expect(page.getByRole("link", { name: /Ver fuente original/ }).first()).toHaveAttribute("href", /youtube\.com\/watch/);
});

test("las métricas de apoyo enlazan su visualización y evidencia cotejada", () => {
  expect(statistics).toHaveLength(17);
  for (const statistic of statistics) {
    const chart = chartRecords.find((item) => item.id === statistic.relatedChartId);
    expect(chart, statistic.id).toBeDefined();
    expect(statistic.relatedSourceIds, statistic.id).toEqual(chart?.sourceIds);
    expect(statistic.relatedSourceIds.length, statistic.id).toBeGreaterThan(0);
    expect(statistic.verificationStatus, statistic.id).not.toMatch(/no_reverificado|pendiente/i);
    expect(statistic.verificationNote, statistic.id).not.toMatch(/no_reverificado|pendiente/i);
    expect(statistic.verificationDate, statistic.id).toBe("2026-12-05");
    expect(statistic.verificationEvidenceUrl, statistic.id).toMatch(/^https:\/\//);
    expect(statistic.verificationEvidenceUrl, statistic.id).toBe(chart?.verificationEvidenceUrl);
  }
});

test("el documento de instrucciones enlazado responde como PDF", async ({ page }) => {
  await visit(page, "/sobre-nosotros");
  const link = page.getByRole("link", { name: /Descargar documento de instrucciones \(PDF\)/ });
  await expect(link).toHaveAttribute("href", "/documents/TRABAJO_FINAL_ITLA_HIS-UNI_101_MODIFICADO.pdf");
  const response = await page.request.get("/documents/TRABAJO_FINAL_ITLA_HIS-UNI_101_MODIFICADO.pdf");
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("application/pdf");
  expect((await response.body()).length).toBeGreaterThan(1000);
});

test("no hay desbordamiento horizontal global en anchos requeridos", async ({ page }) => {
  await visit(page, "/");
  fs.mkdirSync(path.join(root, "qa-artifacts"), { recursive: true });
  for (const width of [320, 390, 768, 820, 1180, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    if ([320, 768, 1440].includes(width)) {
      await prepareFullPage(page);
      await page.screenshot({ path: path.join(root, "qa-artifacts", `home-${width}.png`), fullPage: true });
    }
    const dimensions = await page.evaluate(() => ({ viewport: window.innerWidth, document: document.documentElement.scrollWidth, body: document.body.scrollWidth }));
    expect(dimensions.document, `html a ${width}px`).toBeLessThanOrEqual(dimensions.viewport);
    expect(dimensions.body, `body a ${width}px`).toBeLessThanOrEqual(dimensions.viewport);
  }
});

test("captura inicio, artículo y categoría en móvil, tableta y escritorio", async ({ page }) => {
  fs.mkdirSync(path.join(root, "qa-artifacts"), { recursive: true });
  const pages = [["/", "home"], [articles[0].route, "article-01"], ["/tecnologia", "technology"]] as const;
  for (const [width, height] of [[320, 844], [768, 1024], [1440, 1000]]) {
    await page.setViewportSize({ width, height });
    for (const [url, name] of pages) {
      await visit(page, url);
      await expect(page.locator("main#main h1").first()).toBeVisible();
      const documentWidth = await page.evaluate(() => document.documentElement.scrollWidth);
      const overflowDetails = documentWidth > width ? await page.evaluate(() => Array.from(document.body.querySelectorAll<HTMLElement>("*"))
        .map((element) => {
          const rect = element.getBoundingClientRect();
          return { tag: element.tagName.toLowerCase(), className: String(element.className), right: Math.round(rect.right), width: Math.round(rect.width) };
        })
        .filter((element) => element.right > document.documentElement.clientWidth + 1)
        .sort((left, right) => right.right - left.right)
        .slice(0, 8)) : [];
      const layoutDetails = documentWidth > width ? await page.evaluate(() => {
        const prose = document.querySelector<HTMLElement>(".prose-article");
        return [prose, prose?.parentElement, prose?.parentElement?.parentElement].filter((element): element is HTMLElement => Boolean(element)).map((element) => {
          const rect = element.getBoundingClientRect();
          const style = getComputedStyle(element);
          return { tag: element.tagName.toLowerCase(), className: String(element.className), left: Math.round(rect.left), right: Math.round(rect.right), width: Math.round(rect.width), cssWidth: style.width, gridColumns: style.gridTemplateColumns, gridColumn: style.gridColumn, viewport: window.innerWidth };
        });
      }) : [];
      expect(documentWidth, `${name} a ${width}px; elementos fuera del viewport: ${JSON.stringify(overflowDetails)}; layout: ${JSON.stringify(layoutDetails)}`).toBeLessThanOrEqual(width);
      await prepareFullPage(page);
      await page.screenshot({ path: path.join(root, "qa-artifacts", `${name}-${width}.png`), fullPage: true });
    }
  }

  await page.evaluate(() => localStorage.setItem("s4-theme", "light"));
  await page.setViewportSize({ width: 390, height: 844 });
  await visit(page, "/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await prepareFullPage(page);
  await page.screenshot({ path: path.join(root, "qa-artifacts", "home-light-390.png"), fullPage: true });
});

test("copiar enlace informa éxito solo tras copiar", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await visit(page, articles[0].route);
  await waitForHydration(page);
  await page.getByRole("button", { name: /Compartir/ }).click();
  await expect(page.getByRole("status")).toHaveText("Enlace copiado al portapapeles.");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(articles[0].route);
});
