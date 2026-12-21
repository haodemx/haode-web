const {test, expect} = require('@playwright/test');
const root = (process.env.BASE_URL || 'http://127.0.0.1:4173').replace(/\/$/, '');
for (const width of [390, 1280]) {
  test('workshop links and current quote source at ' + width, async ({page}) => {
    await page.setViewportSize({width, height: 880});
    await page.route('**/*', route => route.request().url().startsWith(root + '/') ? route.continue() : route.abort());
    await page.addInitScript(() => {
      localStorage.setItem('haode-privacy-consent-v1', JSON.stringify({version: 1,analytics:true,advertising:false}));
    });
    await page.goto(root + '/categoria/oled-diagnostica/?utm_source=qr&utm_campaign=hd');
    await page.locator('a[href="#surtir-taller"]').click();
    const nav = page.locator('#surtir-taller nav');
    await expect(nav.locator('a')).toHaveCount(5);
    await nav.locator('a[href="/categoria/iphone-incell/"]').click();
    await expect(page.getByRole('link',{name:'Ver iPhone 11/XR mayoreo'})).toBeVisible();
    await expect(page.getByText(/Precios habituales por pieza fuera de la promoción/).first()).toBeVisible();
    for (const path of ['/producto/iphone-incell-11/', '/producto/iphone-incell-xr/', '/producto/mica-hd/']) {
      await page.goto(root + path);
      const links = page.locator('#promocion-mayoreo a');
      await expect(links).toHaveCount(path.includes('mica') ? 1 : 2);
      await expect.poll(async () => links.evaluateAll(items => items.every(item => {
        const u = new URL(item.href);
        const msg = u.searchParams.get('text');
        return u.hostname === 'wa.me' && u.pathname === '/523326684296' &&
          msg.includes('Origen anterior: qr/hd') && !msg.includes('Origen: qr/hd') &&
          msg.includes('[' + item.dataset.offer + ']');
      }))).toBe(true);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    }
    await page.goto(root + '/categoria/maquinas-de-hidrogel/');
    const box = page.getByRole('link',{name:'Cotizar micas HD Clear por caja'});
    await expect(box).toBeVisible();
    await expect(box).toHaveAttribute('href','/micas-hidrogel-mayoreo-mexico/');
  });
}
