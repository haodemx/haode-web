const {test, expect} = require('@playwright/test');
const base = (process.env.BASE_URL || 'http://127.0.0.1:4173').replace(/\/$/, '');
test('Mobile previews load without gallery originals until opened', async ({page}) => {
  await page.setViewportSize({width:375,height:812});
  const originals = [];
  await page.route('**/*', route => {
    const url = route.request().url();
    if (url.match(/gallery-0\d\.jpg/)) originals.push(url);
    return url.startsWith(base + '/') ? route.continue() : route.abort();
  });
  await page.goto(base + '/guias-taller/');
  await expect(page.locator('header img')).toHaveAttribute('src','/assets/logo/logo-display.webp');
  for (const model of ['11','xr']) {
    originals.length = 0;
    await page.goto(base + '/producto/iphone-incell-' + model + '/');
    const thumbs = page.locator('.detail-media-thumb--image img');
    const count = model === '11' ? 3 : 4;
    await expect(thumbs).toHaveCount(count);
    for (let i=1;i<count;i++) {
      await thumbs.nth(i).scrollIntoViewIfNeeded();
      await expect(thumbs.nth(i)).toHaveAttribute('src',/\.thumb\.webp$/);
      await expect.poll(()=>thumbs.nth(i).evaluate(el=>el.naturalWidth)).toBe(240);
    }
    expect(originals).toHaveLength(0);
    await thumbs.nth(1).click();
    await expect.poll(()=>originals.length).toBeGreaterThan(0);
    expect(originals[0]).toContain('/iphone-incell/' + model + '/gallery-');
  }
});
