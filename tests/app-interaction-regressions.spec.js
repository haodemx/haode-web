const { test, expect } = require("@playwright/test");

const BASE_URL = (process.env.BASE_URL || "http://127.0.0.1:4173").replace(/\/$/, "");
const APP_URL = `${BASE_URL}/app/`;
const CONSENT_STORAGE_KEY = "haode-privacy-consent-v1";

test.beforeEach(async ({ page }) => {
  await page.addInitScript((key) => {
    localStorage.setItem(key, JSON.stringify({
      version: 1,
      analytics: false,
      advertising: false,
      updatedAt: new Date().toISOString(),
    }));
  }, CONSENT_STORAGE_KEY);
  await page.route("https://erp.haode.com.mx/**", (route) => {
    route.fulfill({ status: 200, contentType: "application/json", body: "[]" });
  });
});

test("App search keeps typed character order, caret position, and announces results", async ({ page }) => {
  let completedExternalRequests = 0;
  await page.unroute("https://erp.haode.com.mx/**");
  await page.route("https://erp.haode.com.mx/**", async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 150));
    await route.fulfill({ status: 200, contentType: "application/json", body: "[]" });
    completedExternalRequests += 1;
  });
  await page.goto(`${APP_URL}#lista`, { waitUntil: "domcontentloaded" });

  const search = page.locator("[data-search-products]");
  await expect(search).toBeVisible({ timeout: 15000 });
  await search.click();
  await page.keyboard.type("iphone");

  await expect.poll(() => completedExternalRequests).toBeGreaterThanOrEqual(2);
  await page.waitForTimeout(3500);

  await expect(search).toHaveValue("iphone");
  await expect(search).toBeFocused();
  await expect.poll(() => search.evaluate((input) => input.selectionStart)).toBe(6);

  await search.focus();
  await search.evaluate((input) => input.setSelectionRange(1, 1));
  await page.keyboard.type("X");
  await expect(search).toHaveValue("iXphone");
  await expect.poll(() => search.evaluate((input) => input.selectionStart)).toBe(2);
  await expect(page.locator("[data-app-status]")).toContainText('productos encontrados para "iXphone"');
});

test("App promotion cards show the box purchase condition next to the offer", async ({ page }) => {
  await page.goto(APP_URL);

  const promotion = page.locator('.promo-card[href="#producto/iphone-incell-11-bolsa-protectora"]');
  await expect(promotion.locator(".promo-price")).toContainText("$150");
  const prices = page.locator(".promo-card .promo-price");
  await expect(prices).toHaveCount(4);
  for (const price of await prices.all()) {
    await expect(price.locator("small")).toHaveText("Caja · confirmar por WhatsApp");
  }
});

test("App search finds compact models without treating partial model numbers as matches", async ({ page }) => {
  await page.goto(`${APP_URL}#lista`);

  const search = page.locator("[data-search-products]");
  const titles = page.locator(".product-card h3");
  const status = page.locator("[data-app-status]");

  for (const [spaced, compact] of [["Z Flip 5", "zflip5"], ["S20 5G", "s205g"]]) {
    await search.fill(spaced);
    await expect(status).toContainText(`para "${spaced}"`);
    await expect(titles.first()).toBeVisible();
    const spacedResults = await titles.allTextContents();

    await search.fill(compact);
    await expect(status).toContainText(`para "${compact}"`);
    await expect(titles).toHaveText(spacedResults);
  }

  for (const invalidModel of ["zflip50", "iphone1212pro"]) {
    await search.fill(invalidModel);
    await expect(status).toContainText(`para "${invalidModel}"`);
    await expect(titles).toHaveCount(0);
  }
});

test("App catalog links the large cutter to its published quote page", async ({ page }) => {
  await page.goto(`${APP_URL}#lista`);

  const search = page.locator("[data-search-products]");
  await search.fill("MX5T7-290");
  const cutter = page.locator(".product-card").filter({ hasText: "MX5T7-290" });
  await expect(cutter).toHaveCount(1);
  await expect(cutter).toContainText("290 mm");
  await expect(cutter.getByRole("img")).toHaveAttribute("src", /haode-cortadora-mx5t7-290-frente-v01\.webp$/);
  await expect(cutter.locator("[data-add-product]")).toHaveCount(0);
  await cutter.getByRole("link", { name: "Ver ficha y cotizar" }).click();
  await expect(page.getByRole("link", { name: "Enviar datos por WhatsApp" })).toHaveAttribute("href", /MX5T7-290/);
});

test("cart traps focus, closes with Escape, and restores the opening control", async ({ page }) => {
  await page.goto(APP_URL, { waitUntil: "domcontentloaded" });

  const addButton = page.locator("[data-add-product]").first();
  const closeButton = page.locator("[data-close-cart]");
  await expect(addButton).toBeVisible({ timeout: 15000 });
  await addButton.focus();
  await addButton.press("Enter");

  await expect(page.locator("[data-cart-drawer]")).toHaveAttribute("aria-hidden", "false");
  await expect(closeButton).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  expect(await page.evaluate(() => document.querySelector(".cart-panel")?.contains(document.activeElement))).toBe(true);
  await page.keyboard.press("Tab");
  await expect(closeButton).toBeFocused();

  await page.keyboard.press("Escape");
  await expect(page.locator("[data-cart-drawer]")).toHaveAttribute("aria-hidden", "true");
  await expect(addButton).toBeFocused();
  await expect(page.locator("body")).not.toHaveClass(/cart-open/);
});

test("desktop share copies the product URL when native sharing is unavailable", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "share", { configurable: true, value: undefined });
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: {
        writeText: async (value) => {
          window.__copiedProductUrl = value;
        },
      },
    });
  });
  await page.goto(`${APP_URL}#producto/x200t-cortadora-micas`, { waitUntil: "domcontentloaded" });

  await expect(page.getByRole("heading", { name: /X200T/i })).toBeVisible({ timeout: 15000 });
  await page.locator("[data-share-product]").click();

  await expect.poll(() => page.evaluate(() => window.__copiedProductUrl || "")).toBe(
    `${APP_URL}#producto/x200t-cortadora-micas`,
  );
  await expect(page.locator("[data-app-status]")).toHaveText("Enlace del producto copiado.");
});

test("catalog group and category use unique IDs", async ({ page }) => {
  await page.goto(`${BASE_URL}/productos/`, { waitUntil: "domcontentloaded" });

  const cards = page.locator('[data-catalog-card]');
  await expect(cards.first()).toBeAttached({ timeout: 15000 });
  const ids = await cards.evaluateAll((nodes) => nodes.map((node) => node.dataset.id));
  expect(ids.length).toBe(186);
  expect(new Set(ids).size).toBe(ids.length);
  expect(await page.locator('[data-catalog-card][data-id="celular-samsung-note-20-ultra-12-plus-256"]').count()).toBe(1);
});

test("homepage App links describe their real destinations", async ({ page }) => {
  await page.goto(`${BASE_URL}/`, { waitUntil: "domcontentloaded" });

  const appEntry = page.locator('[data-ui-id="header-app"]');
  await expect(appEntry).toContainText("APP");
  await expect(appEntry).toHaveAttribute("href", "/app/");
  await expect(page.locator('.reference-footer a[href="/app/"]')).toContainText("APP");
});
