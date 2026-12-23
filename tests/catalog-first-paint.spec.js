const { test, expect } = require('@playwright/test');
const base = process.env.BASE_URL || 'http://127.0.0.1:4173';
for (const [width, height] of [[1366, 621], [390, 844]]) {
  test(`catalog remains stable with slow layout CSS at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    let requests = 0;
    await page.route('**/zay-full-candidate.css*', async route => {
      requests++;
      await new Promise(resolve => setTimeout(resolve, 800));
      await route.continue();
    });
    await page.addInitScript(() => {
      window.catalogShift = 0;
      new PerformanceObserver(list => {
        for (const entry of list.getEntries()) {
          if (!entry.hadRecentInput) window.catalogShift += entry.value;
        }
      }).observe({ type: 'layout-shift', buffered: true });
    });
    await page.goto(new URL('/productos/', base).href);
    await expect(page.locator('.zay-product-grid article').first()).toBeVisible();
    await page.evaluate(async () => {
      await document.fonts.ready;
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
    });
    expect(requests).toBe(1);
    await expect(page.locator('head link[href*="zay-full-candidate.css"]')).toHaveCount(1);
    expect(await page.evaluate(() => window.catalogShift)).toBeLessThanOrEqual(0.1);
  });
}
