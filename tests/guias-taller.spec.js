const {test,expect} = require('@playwright/test');
const base = (process.env.BASE_URL || 'http://127.0.0.1:4173').replace(/\/$/, '') + '/guias-taller/';
for (const width of [360,1280]) {
  test('Guías y cálculos de taller ' + width, async ({page}) => {
    await page.setViewportSize({width,height:800});
    await page.route('**/*', route => route.request().url().startsWith(new URL(base).origin + '/') ? route.continue() : route.abort());
    await page.goto(base);
    const links = await page.locator('.grid a').evaluateAll(items => items.map(item=>item.href));
    expect(new Set(links).size).toBe(12);
    for (const [index,url] of links.entries()) {
      expect((await page.goto(url)).ok()).toBeTruthy();
      await expect(page.locator('article h1')).toBeVisible();
      await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href','https://haode.com.mx'+new URL(url).pathname);
      expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
      const href = await page.locator('article a[href*="wa.me"]').getAttribute('href');
      expect(new URL(href).pathname).toBe('/523326684296');
      expect(new URL(href).searchParams.get('text')).toMatch(/\[GUIA-\d\d\]/);
      const output = page.locator('output');
      if (url.includes('incell-fhd-hd')) {
        await expect(output).toContainText('40.0%');
        await page.locator('#calculo input').last().fill('1250');
        await expect(output).toContainText('-10.0%');
      }
      if (url.includes('recuperacion-cortadora')) {
        await expect(output).toContainText('150 servicios · 30 días');
        await page.locator('#calculo input').nth(1).fill('0');
        await expect(output).toContainText('Revisa');
      }
    }
  });
}
