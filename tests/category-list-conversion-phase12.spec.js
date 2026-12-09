const { test, expect } = require('@playwright/test');

const baseURL = process.env.BASE_URL || 'http://127.0.0.1:4173';

const pages = [
  ['/categoria/iphone-incell/', 'Stock en México'],
  ['/categoria/iphone-oled/', 'Stock en México'],
  ['/categoria/samsung-incell/', 'Stock en México'],
  ['/categoria/samsung-oled/', 'Referencia exacta'],
  ['/categoria/samsung-tipo-original/', 'Stock en México'],
  ['/categoria/oled-diagnostica/', 'Stock en México'],
  ['/categoria/samsung-plegables/', 'Pedido especial'],
];

test.describe('HAODE dynamic category conversion UI phase 12', () => {
  for (const [path, firstBadge] of pages) {
    test(`${path} exposes first-screen WhatsApp category intake`, async ({ page }) => {
      await page.goto(`${baseURL}${path}`, { waitUntil: 'domcontentloaded' });

      await expect(page.locator('body')).toHaveClass(/conversion-reference-page/);
      await expect(page.locator('body')).toHaveClass(/category-list-reference-page/);
      await expect(page.locator('.reference-conversion-strip')).toContainText(firstBadge);
      await expect(page.locator('.reference-conversion-strip')).toContainText('WhatsApp privado');
      await expect(page.locator('.new-page-links a[href*="wa.me"]').first()).toBeVisible();
      await expect(page.locator('[data-category-whatsapp-panel], .contact-whatsapp-panel').first()).toBeVisible();
      await expect(page.locator('[data-detail-header-whatsapp]')).toBeVisible();
      await expect(page.locator('[data-detail-header-app]')).toBeVisible();
      await expect(page.locator('[data-site-sales-footer]')).toBeVisible();
      if (await page.locator('.category-whatsapp-primary').count()) {
        await expect(page.locator('.category-whatsapp-primary').first()).toContainText('Cotizar modelo por WhatsApp');
      }
      if (
        await page.locator('[data-category-products]').count()
        && await page.locator('.seo-content').count()
      ) {
        const order = await page.evaluate(() => {
          const products = document.querySelector('[data-category-products]')?.getBoundingClientRect();
          const seo = document.querySelector('.seo-content')?.getBoundingClientRect();
          return {
            productsTop: Math.round(products?.top || 0),
            seoTop: Math.round(seo?.top || 0),
          };
        });
        expect(order.productsTop).toBeLessThan(order.seoTop);
      }

      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(`${baseURL}${path}`, { waitUntil: 'domcontentloaded' });
      await expect(page.locator('.reference-conversion-strip')).toBeVisible();
      await expect(page.locator('.zay-menu-button')).toBeVisible();
      await expectCompactMobileTopbar(page, 100);
      const overflow = await page.evaluate(() => Math.max(0, document.documentElement.scrollWidth - document.documentElement.clientWidth));
      expect(overflow).toBe(0);
    });
  }
});

test('diagnostic OLED model card attributes a quote to the selected product', async ({ page }) => {
  const productId = 'haode-pantalla-oled-diagnostica-modelo-15-pro-max';
  const path = '/categoria/oled-diagnostica/';
  const whatsapp = /https:\/\/(?:wa\.me|[^/]+\.whatsapp\.com)\//;
  await page.context().route(whatsapp, route => route.fulfill({ status: 200, body: '' }));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(baseURL + path, { waitUntil: 'domcontentloaded' });
  await page.getByRole('button', { name: 'Configurar', exact: true }).click();
  await page.locator('[data-haode-consent-analytics]').check();
  await page.getByRole('button', { name: 'Guardar selección', exact: true }).click();
  await page.locator('[data-category-search]').fill('iPhone 15 Pro Max');

  const card = page.locator('.new-product-card').filter({
    has: page.locator('a[href="/producto/' + productId + '/"]')
  });
  const cardQuote = card.getByRole('link', { name: 'Cotizar modelo por WhatsApp' });
  const listQuote = page.locator('[data-category-whatsapp-panel] a');
  const contactEvents = () => page.evaluate(() =>
    window.dataLayer.filter(item => item[0] === 'event' && item[1] === 'contact').map(item => item[2])
  );

  async function quote(link) {
    const popupReady = page.waitForEvent('popup');
    await link.click();
    const popup = await popupReady;
    await popup.close();
  }

  await quote(cardQuote);
  const [event] = await contactEvents();
  expect(event).toMatchObject({ method: 'whatsapp', page_path: path, contact_area: 'product', product_id: productId });
  await quote(listQuote);
  const events = await contactEvents();
  expect(events).toHaveLength(2);
  expect(events[1]).not.toHaveProperty('product_id');
});

async function expectCompactMobileTopbar(page, maxHeight) {
  // The shared header inserts its stylesheet asynchronously. A visible menu
  // exists before CSS arrives; measure only once that stylesheet is available.
  await page.waitForFunction(() => Array.from(document.querySelectorAll('link[rel="stylesheet"]'))
    .some(link => link.href.includes('/zay-full-candidate.css') && link.sheet));
  const layout = await page.evaluate(() => {
    const topbar = document.querySelector('.zay-header')?.getBoundingClientRect();
    const brand = document.querySelector('.zay-brand')?.getBoundingClientRect();
    const logo = document.querySelector('.zay-brand img');

    return {
      topbarHeight: Math.round(topbar?.height || 0),
      brandLeft: Math.round(brand?.left || 0),
      brandWidth: Math.round(brand?.width || 0),
      logoDisplay: logo ? getComputedStyle(logo).display : null,
      logoWidth: Math.round(logo?.getBoundingClientRect().width || 0),
      logoSource: logo?.getAttribute('src') || '',
    };
  });

  expect(layout.topbarHeight).toBeLessThanOrEqual(maxHeight);
  expect(layout.brandLeft).toBeLessThanOrEqual(24);
  expect(layout.brandWidth).toBeGreaterThanOrEqual(100);
  expect(layout.logoDisplay).toBe('block');
  expect(layout.logoWidth).toBeGreaterThanOrEqual(118);
  expect(layout.logoSource).toContain('haode-header-logo-horizontal-preview.png');
}
