(function () {
  const PENDING_PRODUCT_MEDIA_IDS = new Set(['samsung-incell-note-10-lite', 'samsung-incell-note-20', 'samsung-incell-s10-lite']);
  const PENDING_PRODUCT_MEDIA_TEXT = 'Foto específica de este modelo pendiente de confirmar.';
  const WHATSAPP_PHONE = '523326684296';

  function escapeHtml(value) {
    return String(value || '').replace(/[&<>"']/g, (char) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    }[char]));
  }

  function toAssetPath(imagePath) {
    const image = String(imagePath || '').trim();
    if (!image || /[\u0000-\u001f\u007f"'<>`\\]/.test(image)) return '/assets/products/placeholder.svg';
    if (image.startsWith('/') && !image.startsWith('//')) return image;
    if (!/^[a-z][a-z0-9+.-]*:/i.test(image)) return `/${image.replace(/^\/+/, '')}`;
    try {
      const url = new URL(image);
      if (url.protocol === 'https:' && (url.origin === window.location.origin || url.origin === 'https://erp.haode.com.mx')) {
        return url.href;
      }
    } catch {
      // Invalid or untrusted product media uses the approved placeholder.
    }
    return '/assets/products/placeholder.svg';
  }

  function toCardImagePath(imagePath) {
    const original = toAssetPath(imagePath);
    if (!original.startsWith('/assets/products/')) return original;
    return original.replace(/\.(?:jpe?g|png)$/i, '.display.webp');
  }

  let categoryImageObserver;

  function loadCategoryImage(image) {
    const source = image.dataset.productSrc;
    const fallback = image.dataset.productFallback;
    if (!source) return;
    image.addEventListener('error', () => {
      if (fallback && image.getAttribute('src') !== fallback) image.src = fallback;
    }, { once: true });
    image.src = source;
    delete image.dataset.productSrc;
    delete image.dataset.productFallback;
  }

  function hydrateCategoryImages(root) {
    categoryImageObserver?.disconnect();
    const images = [...root.querySelectorAll('[data-product-src]')];
    if (!('IntersectionObserver' in window)) {
      images.forEach(loadCategoryImage);
      return;
    }
    categoryImageObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        categoryImageObserver.unobserve(entry.target);
        loadCategoryImage(entry.target);
      });
    }, { rootMargin: '256px 0px' });
    images.forEach((image) => categoryImageObserver.observe(image));
  }

  function buildWhatsappUrl(item) {
    const existingText = item.whatsappText || '';
    const productName = item.name || item.model || 'producto';
    const text = /stock en M[eé]xico/i.test(existingText) && /precio por cantidad/i.test(existingText) && /garant[ií]a local/i.test(existingText)
      ? existingText
      : [
        'Hola HAODE México, quiero cotizar este producto:',
        `Producto: ${productName}`,
        `SKU: ${item.sku || item.id || 'N/A'}`,
        'Cantidad:',
        'Ciudad:',
        '¿Me confirman stock en México, precio por cantidad, garantía local y envío?',
      ].join('\n');
    return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(text)}`;
  }

  function formatPrice(price) {
    return String(price || '').replace(/\$(\d+)\s*MXN/i, (_, amount) => `$${Number(amount).toLocaleString('es-MX')} MXN`);
  }

  function priceRowsFor(item) {
    if (item.priceText) {
      return `<p class="new-arrival-note">${escapeHtml(item.priceText)}</p>`;
    }
    if (!Array.isArray(item.prices) || !item.prices.length) return '';
    const rows = item.prices.map((price) => {
      const quantity = price.quantity || 'Precio';
      return `<span><b>${escapeHtml(quantity)}</b><strong>${escapeHtml(formatPrice(price.price))}</strong></span>`;
    }).join('');
    return `<div class="new-arrival-price-grid" aria-label="Precios">${rows}</div>`;
  }

  function categoryLabel(category) {
    const labels = {
      'iphone-incell': 'iPhone INCELL',
      'iphone-oled': 'iPhone OLED',
      'samsung-incell': 'Samsung INCELL',
      'samsung-oled': 'Samsung OLED',
      'samsung-tipo-original': 'Samsung TIPO ORIGINAL',
      fundas: 'Fundas',
      micas: 'Micas',
      'maquinas-de-hidrogel': 'Máquinas de hidrogel',
      'productos-ai': 'Productos AI',
      'gafas-ai': 'Gafas AI',
      'camaras-inteligentes': 'Cámaras inteligentes',
    };
    if (labels[category]) return labels[category];
    return String(category || 'producto')
      .split('-')
      .filter(Boolean)
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(' ');
  }

  function renderCategoryConversionPanel(root, category, count) {
    const existing = document.querySelector('[data-category-whatsapp-panel]');
    if (existing) existing.remove();

    const label = categoryLabel(category);
    const panel = document.createElement('aside');
    panel.className = 'category-whatsapp-panel';
    panel.setAttribute('data-category-whatsapp-panel', '');
    panel.innerHTML = `
      <div class="category-whatsapp-grid">
        <span class="category-whatsapp-mark" aria-hidden="true">W</span>
        <div>
          <p>Compra por cantidad</p>
          <h2>Envía tu lista de ${escapeHtml(label)} por WhatsApp</h2>
          <span>${count} modelos visibles. Confirmamos disponibilidad, precio final y envío antes de preparar el pedido.</span>
        </div>
      </div>
      <a class="btn btn-primary category-whatsapp-cta" href="${escapeHtml(buildWhatsappUrl({ name: `lista de ${label}` }))}" target="_blank" rel="noopener noreferrer">Enviar lista por WhatsApp</a>
    `;
    root.insertAdjacentElement('afterend', panel);
  }

  function buildProductCard(item) {
    const article = document.createElement('article');
    article.className = 'new-product-card';
    const mediaPending = PENDING_PRODUCT_MEDIA_IDS.has(item.id);
    if (mediaPending) article.dataset.productId = item.id;

    const image = mediaPending ? 'assets/products/placeholder.svg' : item.images && item.images.length ? item.images[0] : 'assets/products/placeholder.svg';
    const originalImage = toAssetPath(image);
    const cardImage = toCardImagePath(image);
    const priceRows = priceRowsFor(item);

    const detailHref = `/producto/${encodeURIComponent(String(item.id || ''))}/`;
    const quoteProductAttribute = item.category === 'oled-diagnostica' && item.id
      ? ` data-product-whatsapp="${escapeHtml(item.id)}"`
      : '';

    article.innerHTML = `
      <div class="new-product-visual">
        <img src="/assets/products/placeholder.svg" data-product-src="${escapeHtml(cardImage)}" data-product-fallback="${escapeHtml(originalImage)}" alt="${escapeHtml(mediaPending ? PENDING_PRODUCT_MEDIA_TEXT : item.name || item.model || 'Producto')}" loading="lazy" decoding="async" />
        <span class="new-arrival-tag">SKU ${escapeHtml(item.sku || item.id || 'HAODE')}</span>
      </div>
      <div class="new-product-content">
        <h3>${escapeHtml(item.name || item.model || 'Producto HAODE')}</h3>
        ${mediaPending ? `<p class="product-image-status">${PENDING_PRODUCT_MEDIA_TEXT}</p>` : ""}
        <div class="new-product-badges" aria-label="Ventajas HAODE">
          <span>Stock en México</span>
          <span>Precio por cantidad</span>
          <span>WhatsApp privado</span>
        </div>
        <div class="new-product-b2b-strip">
          <strong>Lista grande por WhatsApp</strong>
          <span>Confirma stock, garantía local y precio final antes del pedido.</span>
        </div>
        <p>${escapeHtml(item.description || 'Producto HAODE México con atención por WhatsApp para técnicos, talleres y distribuidores. Confirma disponibilidad actual, modelo y cantidad antes de comprar.')}</p>
        <p class="new-arrival-note">${escapeHtml(item.quality || '')}</p>
        ${priceRows}
        <div class="new-product-actions">
          <a class="btn btn-secondary" href="${escapeHtml(detailHref)}">Ver detalles</a>
          <a class="btn btn-primary category-whatsapp-primary" href="${escapeHtml(buildWhatsappUrl(item))}"${quoteProductAttribute} target="_blank" rel="noopener noreferrer">Cotizar modelo por WhatsApp</a>
        </div>
      </div>
    `;

    return article;
  }

  function productMatchesQuery(item, query) {
    const tokens = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (!tokens.length) return true;
    const searchText = [
      item.name,
      item.model,
      item.sku,
      item.id,
      item.quality,
      item.description,
    ].map((value) => String(value || '').toLowerCase()).join(' ');
    return tokens.every((token) => searchText.includes(token));
  }

  function renderNoMatches(root, category, query) {
    const label = categoryLabel(category);
    const empty = document.createElement('div');
    empty.className = 'category-search-empty';
    empty.setAttribute('data-category-search-empty', '');

    const title = document.createElement('strong');
    title.textContent = `Sin resultados para "${query}"`;

    const copy = document.createElement('span');
    copy.textContent = 'Revisa el modelo o envía el SKU por WhatsApp para confirmar disponibilidad.';

    const actions = document.createElement('div');
    actions.className = 'category-search-empty-actions';

    const clear = document.createElement('button');
    clear.type = 'button';
    clear.textContent = 'Ver todos';
    clear.setAttribute('data-clear-category-search', '');

    const whatsapp = document.createElement('a');
    whatsapp.href = buildWhatsappUrl({ name: `${label}: ${query}`, sku: query });
    whatsapp.target = '_blank';
    whatsapp.rel = 'noopener noreferrer';
    whatsapp.textContent = 'Enviar búsqueda por WhatsApp';

    actions.append(clear, whatsapp);
    empty.append(title, copy, actions);
    root.appendChild(empty);
  }

  function createCategoryToolbar(root, category, products, render) {
    const existing = document.querySelector('[data-category-search-toolbar]');
    if (existing) return existing;

    const toolbar = document.createElement('div');
    toolbar.className = 'category-search-toolbar';
    toolbar.setAttribute('data-category-search-toolbar', '');
    toolbar.innerHTML = `
      <label>
        <span>Buscar por modelo o SKU</span>
        <input type="search" inputmode="search" autocomplete="off" placeholder="Ej. iPhone 14 Pro, S24 Ultra o SKU" data-category-search />
      </label>
      <div>
        <strong data-category-search-count>${products.length} modelos</strong>
        <span>${escapeHtml(categoryLabel(category))}</span>
      </div>
    `;

    root.insertAdjacentElement('beforebegin', toolbar);

    const input = toolbar.querySelector('[data-category-search]');
    input.addEventListener('input', () => render(input.value));
    root.addEventListener('click', (event) => {
      if (!event.target.closest('[data-clear-category-search]')) return;
      input.value = '';
      render('');
      input.focus();
    });

    return toolbar;
  }

  function prioritizeProducts(root) {
    const sectionShell = root.closest('.section-shell');
    const sectionHead = sectionShell?.querySelector(':scope > .section-head');
    if (!sectionShell || !sectionHead || sectionHead.nextElementSibling === root) return;
    sectionHead.insertAdjacentElement('afterend', root);
  }

  function renderCategoryProducts() {
    const root = document.querySelector('[data-category-products]');
    if (!root || !window.HAODE_PRODUCTS_DATA) return;

    prioritizeProducts(root);

    const category = document.body.dataset.category;
    const products = window.HAODE_PRODUCTS_DATA.filter((item) => item.category === category);

    if (!products.length) {
      root.innerHTML = '';
      const empty = document.createElement('div');
      empty.className = 'contact-whatsapp-panel';
      empty.innerHTML = '<h2>Sin productos por ahora</h2><p>Estamos preparando nuevos modelos para esta categoría.</p>';
      root.appendChild(empty);
      return;
    }

    let toolbar;
    const render = (rawQuery = '') => {
      const query = rawQuery.trim();
      const visibleProducts = products.filter((item) => productMatchesQuery(item, query));

      root.innerHTML = '';
      if (visibleProducts.length) {
        for (const item of visibleProducts) {
          root.appendChild(buildProductCard(item));
        }
        hydrateCategoryImages(root);
      } else {
        renderNoMatches(root, category, query);
      }

      toolbar?.querySelector('[data-category-search-count]').replaceChildren(
        document.createTextNode(`${visibleProducts.length} de ${products.length} modelos`)
      );
      renderCategoryConversionPanel(root, category, visibleProducts.length);
    };

    toolbar = createCategoryToolbar(root, category, products, render);
    render('');
  }

  document.addEventListener('DOMContentLoaded', renderCategoryProducts);
})();
