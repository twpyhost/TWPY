import { expect, test } from "@playwright/test";

test("el historial del ranking y los partidos personales siguen disponibles", async ({ page }) => {
  await page.goto("/ranking");
  await expect(page.getByRole("combobox", { name: "Ranking después del torneo" })).toBeVisible();

  await page.goto("/liga");
  const participant = page.getByRole("combobox", { name: "Elegí tu participante" });
  await expect(participant).toBeEnabled();
  const id = await participant.locator("optgroup option").first().getAttribute("value");
  await participant.selectOption(id);
  await expect(page).toHaveURL(new RegExp(`[?&]participante=${id}(?:&|$)`));
  await expect(page.getByRole("heading", { name: "Pendientes" })).toBeVisible();
});

test("el archivo en pausa no aparece ni acepta acceso directo", async ({ page, request }) => {
  test.skip(process.env.ENABLE_COMMUNITY_ARCHIVE === "true", "Archivo habilitado en este entorno");

  await page.goto("/");
  await expect(page.locator('a[href="/archivo"]')).toHaveCount(0);

  for (const route of ["/archivo", "/archivo/recap", "/archivo/recap.png", "/admin/archivo", "/api/admin/archivo"]) {
    expect((await request.get(route, { maxRedirects: 0 })).status(), route).toBe(404);
  }
  expect((await request.post("/api/admin/archivo", { data: {} })).status()).toBe(404);

  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBe(true);
  expect(await sitemap.text()).not.toContain("/archivo");
});

test("las tarjetas en pausa no tienen controles, metadatos ni acceso directo", async ({ page, request }) => {
  test.skip(process.env.ENABLE_RESULTS_CARDS === "true", "Tarjetas habilitadas en este entorno");

  for (const route of ["/api/cards/torneos/1", "/api/cards/jugadores/1", "/api/cards/torneos/1.png"]) {
    expect((await request.get(route)).status(), route).toBe(404);
  }

  for (const [listing, detail] of [["/torneos", "/torneo-resultado/"], ["/competidores", "/competidores/"]]) {
    await page.goto(listing);
    const href = await page.locator(`a[href^="${detail}"]`).first().getAttribute("href");
    await page.goto(href);
    await expect(page.locator('meta[property="og:image"][content*="/api/cards/"]')).toHaveCount(0);
    await expect(page.getByRole("region", { name: "Compartir resultados" })).toHaveCount(0);
  }
});
