import { test, expect } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";
import type { Page } from "@playwright/test";

const root = process.cwd();
const articles = JSON.parse(fs.readFileSync(path.join(root, "content/articles.json"), "utf8")) as Array<{ id: string; route: string; title: string }>;
const authors = JSON.parse(fs.readFileSync(path.join(root, "content/authors.json"), "utf8")).authors as Array<{ id: string; slug: string; name: string; articleIds: string[] }>;
const routes = JSON.parse(fs.readFileSync(path.join(root, "content/routes.json"), "utf8")) as Array<{ path: string; title: string }>;
const visit = (page: Page, url: string) => page.goto(url, { waitUntil: "domcontentloaded" });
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

test("inicio y rutas editoriales fijas muestran contenido real", async ({ page }) => {
  await visit(page, "/");
  await expect(page.locator("main#main h1")).toContainText("El futuro ya está aquí");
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

test("videos muestran la reproducción y restricción de inserción comprobadas", async ({ page }) => {
  await visit(page, "/videos");
  await expect(page.locator(".video-entry")).toHaveCount(13);
  await expect(page.locator("#video-01").getByText(/Reproducción verificada en este navegador/)).toBeVisible();
  await expect(page.locator("#video-02").getByText(/bloquea la inserción.*LatinAutor - UMPG/i)).toBeVisible();
  await expect(page.locator("#video-07").getByText(/no se confirmó que el video avanzara/i)).toBeVisible();
  await expect(page.getByRole("link", { name: /Ver fuente original/ }).first()).toHaveAttribute("href", /youtube\.com\/watch/);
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
      expect(documentWidth, `${name} a ${width}px`).toBeLessThanOrEqual(width);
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
  await expect(page.getByRole("status")).toHaveText("Enlace copiado.");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(articles[0].route);
});
