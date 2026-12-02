import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

const read = (path) => fs.readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

const productPages = [
  ['producto/mica-hd/index.html', 'MICA HD', 'https://haode.com.mx/producto/mica-hd/'],
  ['producto/mica-matte/index.html', 'MICA MATTE', 'https://haode.com.mx/producto/mica-matte/'],
  ['producto/mica-privacidad-hd/index.html', 'MICA PRIVACIDAD HD', 'https://haode.com.mx/producto/mica-privacidad-hd/'],
  ['producto/mica-privacidad-matte/index.html', 'MICA PRIVACIDAD MATTE', 'https://haode.com.mx/producto/mica-privacidad-matte/'],
];

test('machine category targets the measured hydrogel-machine searches', () => {
  const html = read('categoria/maquinas-de-hidrogel/index.html');
  assert.match(html, /<title>Cortadora de micas de hidrogel para tiendas \| HAODE México<\/title>/);
  assert.match(html, /<h1>Cortadora de micas de hidrogel para tiendas<\/h1>/);
  assert.match(html, /meta name="description" content="Cortadora de micas de hidrogel[^"]*"/);
  assert.match(html, /meta property="og:title" content="Cortadora de micas de hidrogel para tiendas/);
  assert.match(html, /href="\/producto\/x200t-cortadora-micas\/"/);
  assert.match(html, /href="\/mx5t7-290-cortadora-micas\/"/);
  assert.doesNotMatch(html, /30,000 modelos/);
});

test('X200T page has exact machine intent and valid product schema', () => {
  const html = read('producto/x200t-cortadora-micas/index.html');
  assert.match(html, /<title>X200T máquina para cortar micas de hidrogel \| HAODE<\/title>/);
  assert.match(html, /rel="canonical" href="https:\/\/haode\.com\.mx\/producto\/x200t-cortadora-micas\/"/);
  assert.match(html, /href="\/categoria\/maquinas-de-hidrogel\/"/);
  assert.match(html, /href="\/micas-hidrogel-mayoreo-mexico\/"/);
  assert.match(html, /Máquina para cortar micas de hidrogel/);
  assert.match(html, /<body[^>]*data-curated-seo/);

  const productSchema = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
    .map((match) => JSON.parse(match[1]))
    .find((schema) => schema['@type'] === 'Product');
  assert.equal(productSchema.name, 'HAODE X200T Cortadora Inteligente de Micas');
  assert.equal(productSchema.category, 'Máquinas de hidrogel');
});

test('MX5T7-290 page publishes confirmed discovery facts without commercial promises', () => {
  const html = read('mx5t7-290-cortadora-micas/index.html');
  assert.match(html, /<title>MX5T7-290 cortadora de micas de hidrogel \| HAODE<\/title>/);
  assert.match(html, /rel="canonical" href="https:\/\/haode\.com\.mx\/mx5t7-290-cortadora-micas\/"/);
  assert.match(html, /<h1>MX5T7-290 cortadora inteligente de micas<\/h1>/);
  const imagePath = '/assets/products/cut-machine/mx5t7-290/haode-cortadora-mx5t7-290-frente-v01.webp';
  assert.ok(fs.existsSync(new URL('..' + imagePath, import.meta.url)));
  for (const route of ['micas-hidrogel-mayoreo-mexico/index.html', 'categoria/maquinas-de-hidrogel/index.html', 'mx5t7-290-cortadora-micas/index.html']) {
    assert.ok(read(route).includes('src="' + imagePath + '"'), route);
  }
  assert.match(html, /src="\/analytics\.js/);
  assert.match(html, /src="\/campaign-attribution\.js/);
  assert.match(html, /wa\.me\/523326684296/);

  const graph = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
    .flatMap((match) => {
      const block = JSON.parse(match[1]);
      return block['@graph'] || [block];
    });
  const page = graph.find((node) => node['@type'] === 'WebPage');
  const faq = graph.find((node) => node['@type'] === 'FAQPage');
  assert.match(page.about.name, /MX5T7-290/);
  assert.ok(graph.some((node) => node['@type'] === 'BreadcrumbList'));
  assert.ok(!graph.some((node) => ['Product', 'Offer'].includes(node['@type'])));
  assert.equal(faq.mainEntity.length, 3);
  for (const question of faq.mainEntity) {
    assert.ok(html.includes(`<h3>${question.name}</h3><p>${question.acceptedAnswer.text}</p>`));
  }
  assert.doesNotMatch(html, /garantía de|disponible ahora|en stock/i);
});

test('four official MICA pages target hidrogel without changing master names', () => {
  const titles = new Set();
  for (const [path, officialName, canonical] of productPages) {
    const html = read(path);
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
    assert.match(title, /hidrogel/i, `${path} title must include hidrogel`);
    assert.ok(!titles.has(title), `${path} title must be unique`);
    titles.add(title);
    assert.ok(html.includes(`<link rel="canonical" href="${canonical}" />`));
    assert.match(html, /meta name="description" content="[^"]*hidrogel[^"]*"/i);
    assert.ok(html.includes(`data-detail-title>${officialName}</h1>`), `${path} must preserve official H1`);
    assert.match(html, /href="\/micas-hidrogel-mayoreo-mexico\/"/);
    assert.match(html, /data-detail-description>[^<]*hidrogel/i);
    assert.match(html, /<body[^>]*data-curated-seo/);
  }
});

test('client renderer preserves metadata on curated SEO product pages', () => {
  const renderer = read('products.js');
  assert.match(renderer, /hasAttribute\('data-curated-seo'\)/);
  assert.match(renderer, /if \(!preservesCuratedSeo\)/);
});

test('sitemap exposes the machine and MICA landing paths with current release date', () => {
  const sitemap = read('sitemap.xml');
  assert.match(sitemap, /<loc>https:\/\/haode\.com\.mx\/categoria\/maquinas-de-hidrogel\/<\/loc>\s*<lastmod>2026-08-21<\/lastmod>/);
  const urls = [
    'https://haode.com.mx/producto/x200t-cortadora-micas/',
    'https://haode.com.mx/mx5t7-290-cortadora-micas/',
    'https://haode.com.mx/micas-hidrogel-mayoreo-mexico/',
    'https://haode.com.mx/micas-hidrogel-marca-propia/',
    ...productPages.map(([, , canonical]) => canonical),
  ];
  for (const url of urls) {
    const lastmod = url.endsWith('/mx5t7-290-cortadora-micas/')
      ? '2026-11-21'
      : url.endsWith('/micas-hidrogel-mayoreo-mexico/')
        ? '2026-10-23'
        : '2026-09-18';
    assert.match(sitemap, new RegExp(`<loc>${url.replaceAll('.', '\\\.')}</loc>\\s*<lastmod>${lastmod}</lastmod>`));
  }
});
