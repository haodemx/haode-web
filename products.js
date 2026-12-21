// Owner-approved MEDIA-01 identities; kept in parity with scripts/product-media-policy.cjs.
const PENDING_PRODUCT_MEDIA_IDS = new Set(['samsung-incell-note-10-lite', 'samsung-incell-note-20', 'samsung-incell-s10-lite']);
const PENDING_PRODUCT_MEDIA_TEXT = 'Foto específica de este modelo pendiente de confirmar.';
const WHATSAPP_PHONE = '523326684296';
const IS_V3_DETAIL_ROUTE = /^\/producto(?:\/|\.html(?:$|\?))/.test(window.location.pathname);
if (IS_V3_DETAIL_ROUTE) document.body.dataset.v3Detail = 'true';
const PLACEHOLDER_IMAGE = 'assets/products/placeholder.svg';
const QUANTITY_LABELS = ['Menudeo', 'Mayoreo', 'Caja', '⭐ VIP'];
const ERP_LOCAL_PRODUCT_ID_BY_SKU = {
  'IP-XR-INCELL-FHD': 'iphone-incell-xr',
  'IP-INCELL-XR-HD': 'iphone-incell-xr-bolsa-protectora',
  'SS-NOTE10-LITE-INCELL-FHD': 'samsung-incell-note-10-lite',
  'SS-NOTE-20-INCELL-FHD': 'samsung-incell-note-20',
  'SS-S10-LITE-INCELL-FHD': 'samsung-incell-s10-lite',
  'AI-GAFAS-G3': 'haode-ai-g3-smart-glasses',
  'MICA-X200T': 'x200t-cortadora-micas',
};

const CATEGORY_META = {
  'iphone-incell': {
    brand: 'iPhone',
    title: 'iPhone INCELL',
    subtitle: 'Modelos iPhone de alta rotación para técnicos, tiendas y mayoreo por cantidad.',
    mainImage: 'assets/products/iphone-incell/main.jpg',
    galleryImages: [
      'assets/products/iphone-incell/gallery-01.jpg',
      'assets/products/iphone-incell/gallery-02.jpg',
      'assets/products/iphone-incell/gallery-03.jpg',
    ],
  },
  'iphone-oled': {
    brand: 'iPhone',
    title: 'iPhone OLED',
    subtitle: 'Ruta premium para iPhone Pro, Pro Max y clientes que buscan mejor calidad visual.',
    mainImage: 'assets/products/iphone-oled/main.jpg',
    galleryImages: [
      'assets/products/iphone-oled/gallery-01.jpg',
      'assets/products/iphone-oled/gallery-02.jpg',
      'assets/products/iphone-oled/gallery-03.jpg',
    ],
  },
  'samsung-incell': {
    brand: 'Samsung',
    title: 'Samsung INCELL',
    subtitle: 'Opciones Samsung para reparación profesional, compra recurrente y mayoreo por cantidad.',
    mainImage: 'assets/products/samsung-incell/main.jpg',
    galleryImages: [
      'assets/products/samsung-incell/gallery-01.jpg',
      'assets/products/samsung-incell/gallery-02.jpg',
      'assets/products/samsung-incell/gallery-03.jpg',
    ],
  },
  'samsung-oled': {
    brand: 'Samsung',
    title: 'Samsung OLED',
    subtitle: 'Pantallas Galaxy Ultra, Plus y líneas premium con mejor calidad visual.',
    mainImage: 'assets/products/samsung-oled/main.jpg',
    galleryImages: [
      'assets/products/samsung-oled/gallery-01.jpg',
      'assets/products/samsung-oled/gallery-02.jpg',
      'assets/products/samsung-oled/gallery-03.jpg',
    ],
  },
  'samsung-tipo-original': {
    brand: 'Samsung',
    title: 'Samsung TIPO ORIGINAL',
    subtitle: 'Pantallas Samsung TIPO ORIGINAL CON MARCO para reparación profesional y mayoreo.',
    mainImage: 'assets/products/samsung-original/z-fold6/main.png',
    galleryImages: [],
  },
  'celulares-samsung': {
    brand: 'Samsung',
    title: 'Celulares Samsung',
    subtitle: 'Modelos Samsung de oferta publicados desde la lista HAODE, con disponibilidad y estado bajo confirmación.',
    mainImage: 'assets/products/placeholder.svg',
    galleryImages: [],
  },
  'motorola-lcd': {
    brand: 'Motorola',
    title: 'Motorola LCD',
    subtitle: 'Pantallas Motorola publicadas desde el catálogo oficial de HAODE ERP.',
    mainImage: 'assets/products/placeholder.svg',
    galleryImages: [],
  },
  'oled-diagnostica': {
    brand: 'HAODE',
    title: 'OLED Diagnóstica',
    subtitle: 'Pantallas OLED HAODE Diagnóstica para reparación profesional de teléfonos móviles.',
    mainImage: 'assets/products/placeholder.svg',
    galleryImages: [],
  },
  'gafas-ai': {
    brand: 'HAODE',
    title: 'Gafas AI',
    subtitle: 'Productos inteligentes HAODE para venta en tienda, técnicos y mayoreo.',
    mainImage: 'assets/products/productos-ai/aimb-g5-ai-smart-glasses/main.jpg',
    galleryImages: [],
  },
  'camaras-inteligentes': {
    brand: 'HAODE',
    title: 'Cámaras Inteligentes',
    subtitle: 'Cámaras digitales y cámaras inteligentes para contenido, viajes, regalos y venta en tienda.',
    mainImage: 'assets/products/productos-ai/lk-007-camara-digital-4k/main.png',
    galleryImages: [
      'assets/products/productos-ai/lk-007-camara-digital-4k/gallery-01.png',
      'assets/products/productos-ai/lk-007-camara-digital-4k/gallery-02.png',
      'assets/products/productos-ai/lk-007-camara-digital-4k/gallery-03.png',
    ],
  },
  micas: {
    brand: 'HAODE',
    title: 'Micas',
    subtitle: 'Micas para protección celular en mostrador y mayoreo.',
    mainImage: 'assets/products/micas/hd/main.png',
    galleryImages: [],
  },
  'maquinas-de-mica': {
    brand: 'HAODE',
    title: 'Máquinas de Mica',
    subtitle: 'Máquinas y herramientas para corte profesional de micas.',
    mainImage: 'assets/products/cut-machine/x200t/main.jpg',
    galleryImages: [],
  },
  fundas: {
    brand: 'HAODE',
    title: 'Fundas',
    subtitle: 'Fundas y accesorios para venta rápida en tienda.',
    mainImage: 'assets/images/home-categories/fundas-accesorios.jpg',
    galleryImages: [],
  },
};

const CATEGORY_SLUGS = Object.keys(CATEGORY_META);
const CATEGORY_ALIASES = {
  all: 'all',
  todos: 'all',
  'iPhone INCELL': 'iphone-incell',
  'iPhone OLED': 'iphone-oled',
  'Samsung INCELL': 'samsung-incell',
  'Samsung OLED': 'samsung-oled',
  'Samsung TIPO ORIGINAL': 'samsung-tipo-original',
  'Pantallas Samsung Original': 'samsung-tipo-original',
  'Celulares Samsung': 'celulares-samsung',
  'Pantallas Motorola': 'motorola-lcd',
  'Pantallas OLED Diagnóstica': 'oled-diagnostica',
  'OLED Diagnóstica': 'oled-diagnostica',
  'Gafas AI': 'gafas-ai',
  'Productos AI': 'camaras-inteligentes',
  'Cámaras Inteligentes': 'camaras-inteligentes',
  'Camaras Inteligentes': 'camaras-inteligentes',
  'Micas': 'micas',
  'Máquinas de Mica': 'maquinas-de-mica',
  'Maquinas de Mica': 'maquinas-de-mica',
  'Fundas': 'fundas',
  'iphone-incell': 'iphone-incell',
  'iphone-oled': 'iphone-oled',
  'samsung-incell': 'samsung-incell',
  'samsung-oled': 'samsung-oled',
  'samsung-tipo-original': 'samsung-tipo-original',
  'celulares-samsung': 'celulares-samsung',
  'motorola-lcd': 'motorola-lcd',
  'oled-diagnostica': 'oled-diagnostica',
  'gafas-ai': 'gafas-ai',
  'camaras-inteligentes': 'camaras-inteligentes',
  micas: 'micas',
  'maquinas-de-mica': 'maquinas-de-mica',
  fundas: 'fundas',
};

const SAMSUNG_TIPO_ORIGINAL_MODEL_CARDS = [
  {
    title: 'Pantalla para Samsung S21 Ultra TIPO ORIGINAL CON MARCO',
    image: 'assets/products/samsung-original/s21-ultra/main.jpg',
    searchText: 'Samsung S21 Ultra TIPO ORIGINAL CON MARCO pantalla original app',
  },
  {
    title: 'Pantalla para Samsung S22 Plus TIPO ORIGINAL CON MARCO',
    image: 'assets/products/samsung-original/s22-plus/main-card.webp',
    searchText: 'Samsung S22 Plus S22+ TIPO ORIGINAL CON MARCO pantalla original app',
  },
  {
    title: 'Pantalla para Samsung S22 Ultra TIPO ORIGINAL CON MARCO',
    image: 'assets/products/samsung-original/s22-ultra/main.jpg',
    searchText: 'Samsung S22 Ultra TIPO ORIGINAL CON MARCO pantalla original app',
  },
  {
    title: 'Pantalla para Samsung S23 Plus TIPO ORIGINAL CON MARCO',
    image: 'assets/products/samsung-original/s23-plus/main-card.webp',
    searchText: 'Samsung S23 Plus S23+ TIPO ORIGINAL CON MARCO pantalla original app',
  },
  {
    title: 'Pantalla para Samsung S23 Ultra TIPO ORIGINAL CON MARCO',
    image: 'assets/products/samsung-original/s23-ultra/main.jpg',
    searchText: 'Samsung S23 Ultra TIPO ORIGINAL CON MARCO pantalla original app',
  },
  {
    title: 'Pantalla para Samsung S24 Ultra TIPO ORIGINAL CON MARCO',
    image: 'assets/products/samsung-original/s24-ultra/main-card.webp',
    searchText: 'Samsung S24 Ultra TIPO ORIGINAL CON MARCO pantalla original app',
  },
  {
    title: 'Pantalla para Samsung S25 Ultra TIPO ORIGINAL CON MARCO',
    image: 'assets/products/samsung-original/s25-ultra/main-card.webp',
    searchText: 'Samsung S25 Ultra TIPO ORIGINAL CON MARCO pantalla original app',
  },
  {
    title: 'Pantalla para Samsung Note 20 Ultra TIPO ORIGINAL CON MARCO',
    image: PLACEHOLDER_IMAGE,
    searchText: 'Samsung Note 20 Ultra TIPO ORIGINAL CON MARCO pantalla original app',
  },
  {
    title: 'Pantalla para Samsung Z Flip3 TIPO ORIGINAL CON MARCO',
    image: 'assets/products/samsung-original/z-flip3/main-card.webp',
    searchText: 'Samsung Z Flip3 Z Flip 3 TIPO ORIGINAL CON MARCO pantalla plegable flip original app',
  },
  {
    title: 'Pantalla para Samsung Z Flip4 TIPO ORIGINAL CON MARCO',
    image: 'assets/products/samsung-original/z-flip4/main-card.webp',
    searchText: 'Samsung Z Flip4 Z Flip 4 TIPO ORIGINAL CON MARCO pantalla plegable flip original app',
  },
  {
    title: 'Pantalla para Samsung Z Flip5 TIPO ORIGINAL CON MARCO',
    image: 'assets/products/samsung-original/z-flip5/main-card.webp',
    searchText: 'Samsung Z Flip5 Z Flip 5 TIPO ORIGINAL CON MARCO pantalla plegable flip original app',
  },
  {
    title: 'Pantalla para Samsung Z Flip6 TIPO ORIGINAL CON MARCO',
    image: 'assets/products/samsung-original/z-flip6/main-card.webp',
    searchText: 'Samsung Z Flip6 Z Flip 6 TIPO ORIGINAL CON MARCO pantalla plegable flip original app',
  },
  {
    title: 'Pantalla Samsung Z Flip7 TIPO ORIGINAL CON MARCO',
    image: 'assets/products/samsung-original/z-flip7/main-card.webp',
    href: '/producto/samsung-original-z-flip7/',
    cta: 'Ver producto',
    searchText: 'Samsung Z Flip7 Z Flip 7 TIPO ORIGINAL CON MARCO pantalla plegable flip original categoria producto',
  },
  {
    title: 'Pantalla Samsung Z Fold3 TIPO ORIGINAL CON MARCO',
    image: 'assets/products/samsung-original/z-fold3/main-card.webp',
    href: '/producto/samsung-original-z-fold3/',
    cta: 'Ver producto',
    searchText: 'Samsung Z Fold3 Z Fold 3 TIPO ORIGINAL CON MARCO pantalla plegable fold original categoria producto',
  },
  {
    title: 'Pantalla Samsung Z Fold4 TIPO ORIGINAL CON MARCO',
    image: 'assets/products/samsung-original/z-fold4/main-card.webp',
    href: '/producto/samsung-original-z-fold4/',
    cta: 'Ver producto',
    searchText: 'Samsung Z Fold4 Z Fold 4 TIPO ORIGINAL CON MARCO pantalla plegable fold original categoria producto',
  },
  {
    title: 'Pantalla Samsung Z Fold5 TIPO ORIGINAL CON MARCO',
    image: 'assets/products/samsung-original/z-fold5/main-card.webp',
    href: '/producto/samsung-original-z-fold5/',
    cta: 'Ver producto',
    searchText: 'Samsung Z Fold5 Z Fold 5 TIPO ORIGINAL CON MARCO pantalla plegable fold original categoria producto',
  },
  {
    title: 'Pantalla Samsung Z Fold6 TIPO ORIGINAL CON MARCO',
    image: 'assets/products/samsung-original/z-fold6/main-card.webp',
    href: '/producto/samsung-original-z-fold6/',
    cta: 'Ver producto',
    searchText: 'Samsung Z Fold6 Z Fold 6 TIPO ORIGINAL CON MARCO pantalla plegable fold original categoria producto',
  },
].map((card) => ({
  eyebrow: 'Samsung TIPO ORIGINAL',
  text: 'Modelo bajo pedido con marco para técnicos y tiendas de reparación.',
  href: '/app/',
  cta: 'Comprar en APP',
  filterId: 'samsung-tipo-original',
  ...card,
}));

const FUNDAS_MICAS_FILTERS = [
  { id: 'all', label: 'Todas' },
  { id: 'fundas', label: 'Fundas' },
  { id: 'micas', label: 'Micas' },
  { id: 'maquinas-de-hidrogel', label: 'Máquinas de hidrogel' },
  { id: 'kit-carcasa', label: 'Kits de carcasa' },
  { id: 'funda-5-en-1', label: 'Fundas 5 en 1' },
  { id: 'kit-aluminio', label: 'Kits de aluminio' },
  { id: 'privacy', label: 'Privacy' },
  { id: 'matte', label: 'Matte' },
  { id: 'hd', label: 'HD' },
];

const PRODUCTOS_AI_FILTERS = [
  { id: 'all', label: 'Todos' },
  { id: 'gafas-ai', label: 'Gafas AI' },
  { id: 'camaras-inteligentes', label: 'Cámaras inteligentes' },
];

const CATALOG_GROUPS = [
  {
    id: 'pantallas',
    kicker: 'Pantallas',
    title: 'Pantallas',
    subtitle: 'Entrada rápida a iPhone Pro Max, Samsung Ultra, OLED, AMOLED, INCELL y Samsung TIPO ORIGINAL.',
    categories: ['iphone-incell', 'iphone-oled', 'samsung-incell', 'samsung-oled', 'samsung-tipo-original', 'motorola-lcd', 'oled-diagnostica'],
    featureCards: [
      ...SAMSUNG_TIPO_ORIGINAL_MODEL_CARDS,
      {
        title: 'Samsung AMOLED',
        eyebrow: 'Pantallas Samsung',
        text: 'Consulta líneas Samsung AMOLED y opciones compatibles con tu pedido.',
        image: 'assets/products/samsung-oled/s24-ultra/main.jpg',
        href: buildWhatsAppUrl(buildProductCotizacionText('Samsung AMOLED')),
        cta: 'Cotizar por WhatsApp',
        external: true,
        filterId: 'samsung-amoled',
        searchText: 'Samsung AMOLED pantalla amoled oled galaxy premium cotizacion',
      },
    ],
  },
  {
    id: 'celulares-samsung',
    kicker: 'Celulares Samsung',
    title: 'Celulares Samsung de oferta',
    subtitle: 'Consulta modelo, memoria, precio publicado y disponibilidad antes de confirmar el pedido.',
    categories: ['celulares-samsung'],
    controls: {
      label: 'Buscar celular Samsung',
      placeholder: 'Buscar S9, S20, Note 20, Z Flip...',
      filters: [{ id: 'all', label: 'Todos los celulares' }],
      empty: {
        title: 'No encontramos ese celular.',
        text: 'Envía el modelo por WhatsApp para confirmar disponibilidad y estado.',
        cta: 'Cotizar por WhatsApp',
        href: buildWhatsAppUrl(buildMissingModelCotizacionText()),
      },
    },
  },
  {
    id: 'baterias',
    kicker: 'Baterías',
    title: 'Baterías',
    subtitle: 'Consulta modelos, capacidad y disponibilidad por WhatsApp.',
    categories: [],
    controls: {
      label: 'Buscar batería',
      placeholder: 'Buscar batería por modelo o descripción...',
      filters: [{ id: 'all', label: 'Todas las baterías' }],
      empty: {
        title: 'No encontramos esa batería.',
        text: 'Envía el modelo por WhatsApp para confirmar disponibilidad.',
        cta: 'Cotizar por WhatsApp',
        href: buildWhatsAppUrl(buildMissingModelCotizacionText()),
      },
    },
    featureCards: [
      {
        title: 'Original',
        eyebrow: 'Baterías por cotización',
        text: 'Indica modelo y cantidad para confirmar disponibilidad.',
        image: PLACEHOLDER_IMAGE,
        href: buildWhatsAppUrl(buildProductCotizacionText('Baterías')),
        cta: 'Cotizar por WhatsApp',
        external: true,
      },
      {
        title: 'Alta capacidad',
        eyebrow: 'Baterías por cotización',
        text: 'Consulta opciones por modelo antes de confirmar pedido.',
        image: PLACEHOLDER_IMAGE,
        href: buildWhatsAppUrl(buildProductCotizacionText('Baterías')),
        cta: 'Cotizar por WhatsApp',
        external: true,
      },
      {
        title: 'Sin mensaje',
        eyebrow: 'Baterías por cotización',
        text: 'Confirma compatibilidad y disponibilidad por WhatsApp.',
        image: PLACEHOLDER_IMAGE,
        href: buildWhatsAppUrl(buildProductCotizacionText('Baterías')),
        cta: 'Cotizar por WhatsApp',
        external: true,
      },
      {
        title: 'iPhone',
        eyebrow: 'Baterías por cotización',
        text: 'Comparte modelo exacto para revisar opciones disponibles.',
        image: PLACEHOLDER_IMAGE,
        href: buildWhatsAppUrl(buildProductCotizacionText('Baterías')),
        cta: 'Cotizar por WhatsApp',
        external: true,
      },
      {
        title: 'Samsung',
        eyebrow: 'Baterías por cotización',
        text: 'Envíanos modelo y cantidad para preparar la cotización.',
        image: PLACEHOLDER_IMAGE,
        href: buildWhatsAppUrl(buildProductCotizacionText('Baterías')),
        cta: 'Cotizar por WhatsApp',
        external: true,
      },
    ],
    empty: {
      title: 'Baterías disponibles por cotización',
      text: 'Consulta modelos, capacidad y disponibilidad por WhatsApp.',
      cta: 'Cotizar baterías por WhatsApp',
      href: buildWhatsAppUrl(buildProductCotizacionText('Baterías')),
    },
  },
  {
    id: 'fundas-micas',
    kicker: 'Protección',
    title: 'Fundas / Micas',
    subtitle: 'Fundas, micas y soluciones de corte se muestran aquí como una sección independiente.',
    categories: ['fundas', 'micas'],
    controls: {
      label: 'Buscar funda o mica',
      placeholder: 'Buscar funda, mica o modelo: 13 Pro, 14 Pro Max, 16 Pro, privacy, matte...',
      filters: FUNDAS_MICAS_FILTERS,
      empty: {
        title: 'No encontramos ese producto en Fundas / Micas.',
        text: 'Escríbenos por WhatsApp y te confirmamos disponibilidad.',
        cta: 'Cotizar por WhatsApp',
        href: buildWhatsAppUrl(buildMissingModelCotizacionText()),
      },
    },
    featureCards: [
      {
        title: 'Máquinas de Hidrogel',
        eyebrow: 'Micas',
        text: 'Máquinas de corte, micas y consumibles para tiendas y técnicos.',
        image: 'assets/products/cut-machine/x200t/main.jpg',
        href: '/categoria/maquinas-de-hidrogel/',
        cta: 'Ver producto',
        filterId: 'maquinas-de-hidrogel',
        searchText: 'maquinas de hidrogel maquinas de mica corte profesional micas consumibles x200t',
      },
    ],
  },
  {
    id: 'productos-ai',
    kicker: 'Productos AI',
    title: 'Productos AI',
    subtitle: 'AI glasses, cámaras inteligentes y productos electrónicos para venta en tienda.',
    categories: ['gafas-ai', 'camaras-inteligentes'],
    controls: {
      label: 'Buscar producto AI',
      placeholder: 'Buscar producto AI: G5, W630, S1, cámara, LK-007...',
      filters: PRODUCTOS_AI_FILTERS,
      empty: {
        title: 'No encontramos ese producto AI.',
        text: 'Escríbenos por WhatsApp y te confirmamos disponibilidad.',
        cta: 'Cotizar por WhatsApp',
        href: buildWhatsAppUrl(buildMissingModelCotizacionText()),
      },
    },
  },
];

const PANTALLAS_FILTERS = [
  { id: 'all', label: 'Todas las pantallas' },
  { id: 'iphone-incell', label: 'iPhone INCELL' },
  { id: 'iphone-oled', label: 'iPhone OLED' },
  { id: 'samsung-incell', label: 'Samsung INCELL' },
  { id: 'samsung-oled', label: 'Samsung OLED' },
  { id: 'samsung-tipo-original', label: 'Samsung TIPO ORIGINAL' },
  { id: 'samsung-amoled', label: 'Samsung AMOLED' },
  { id: 'motorola-lcd', label: 'Motorola LCD' },
  { id: 'oled-diagnostica', label: 'iPhone OLED Diagnóstica' },
];

const IPHONE_INCELL_MEDIA = {
  "iphone-x-incell": {
    "mainImage": "assets/products/iphone-incell/x/main.jpg",
    "galleryImages": [
      "assets/products/iphone-incell/x/gallery-01.jpg",
      "assets/products/iphone-incell/x/gallery-02.jpg",
      "assets/products/iphone-incell/x/gallery-03.jpg"
    ],
    "videos": [
      "assets/products/iphone-incell/x/video-01.mp4"
    ]
  },
  "iphone-xs-incell": {
    "mainImage": "assets/products/iphone-incell/xs/main.jpg",
    "galleryImages": [
      "assets/products/iphone-incell/xs/gallery-01.jpg",
      "assets/products/iphone-incell/xs/gallery-02.jpg",
      "assets/products/iphone-incell/xs/gallery-03.jpg"
    ],
    "videos": [
      "assets/products/iphone-incell/xs/video-01.mp4"
    ]
  },
  "iphone-xr-incell": {
    "mainImage": "assets/products/iphone-incell/xr/main.jpg",
    "galleryImages": [
      "assets/products/iphone-incell/xr/gallery-01.jpg",
      "assets/products/iphone-incell/xr/gallery-02.jpg",
      "assets/products/iphone-incell/xr/gallery-03.jpg"
    ],
    "videos": [
      "assets/products/iphone-incell/xr/video-01.mp4"
    ]
  },
  "iphone-11-pro-incell": {
    "mainImage": "assets/products/iphone-incell/11pro/main.jpg",
    "galleryImages": [
      "assets/products/iphone-incell/11pro/gallery-01.jpg",
      "assets/products/iphone-incell/11pro/gallery-02.jpg",
      "assets/products/iphone-incell/11pro/gallery-03.jpg"
    ],
    "videos": [
      "assets/products/iphone-incell/11pro/video-01.mp4",
      "assets/products/iphone-incell/11pro/video-02.mp4"
    ]
  },
  "iphone-11-pro-max-incell": {
    "mainImage": "assets/products/iphone-incell/11promax/main.jpg",
    "galleryImages": [
      "assets/products/iphone-incell/11promax/gallery-01.jpg",
      "assets/products/iphone-incell/11promax/gallery-02.jpg",
      "assets/products/iphone-incell/11promax/gallery-03.jpg"
    ],
    "videos": [
      "assets/products/iphone-incell/11promax/video-01.mp4"
    ]
  },
  "iphone-12-mini-incell": {
    "mainImage": "assets/products/iphone-incell/12mini/main.jpg",
    "galleryImages": [
      "assets/products/iphone-incell/12mini/gallery-01.jpg",
      "assets/products/iphone-incell/12mini/gallery-02.jpg",
      "assets/products/iphone-incell/12mini/gallery-03.jpg"
    ],
    "videos": [
      "assets/products/iphone-incell/12mini/video-01.mp4"
    ]
  },
  "iphone-12-pro-max-incell": {
    "mainImage": "assets/products/iphone-incell/12promax/main.jpg",
    "galleryImages": [
      "assets/products/iphone-incell/12promax/gallery-01.jpg",
      "assets/products/iphone-incell/12promax/gallery-02.jpg",
      "assets/products/iphone-incell/12promax/gallery-03.jpg"
    ],
    "videos": [
      "assets/products/iphone-incell/12promax/video-01.mp4"
    ]
  },
  "iphone-13-mini-incell": {
    "mainImage": "assets/products/iphone-incell/13mini/main.jpg",
    "galleryImages": [
      "assets/products/iphone-incell/13mini/gallery-01.jpg",
      "assets/products/iphone-incell/13mini/gallery-02.jpg",
      "assets/products/iphone-incell/13mini/gallery-03.jpg"
    ],
    "videos": [
      "assets/products/iphone-incell/13mini/video-01.mp4"
    ]
  },
  "iphone-13-incell": {
    "mainImage": "assets/products/iphone-incell/13/main.jpg",
    "galleryImages": [
      "assets/products/iphone-incell/13/gallery-01.jpg",
      "assets/products/iphone-incell/13/gallery-02.jpg",
      "assets/products/iphone-incell/13/gallery-03.jpg"
    ],
    "videos": [
      "assets/products/iphone-incell/13/video-01.mp4"
    ]
  },
  "iphone-13-pro-incell": {
    "mainImage": "assets/products/iphone-incell/13pro/main.jpg",
    "galleryImages": [
      "assets/products/iphone-incell/13pro/gallery-01.jpg",
      "assets/products/iphone-incell/13pro/gallery-02.jpg"
    ],
    "videos": [
      "assets/products/iphone-incell/13pro/video-01.mp4"
    ]
  },
  "iphone-13-pro-max-incell": {
    "mainImage": "assets/products/iphone-incell/13promax/main.jpg",
    "galleryImages": [
      "assets/products/iphone-incell/13promax/gallery-01.jpg",
      "assets/products/iphone-incell/13promax/gallery-02.jpg"
    ],
    "videos": [
      "assets/products/iphone-incell/13promax/video-01.mp4"
    ]
  },
  "iphone-14-incell": {
    "mainImage": "assets/products/iphone-incell/14/main.jpg",
    "galleryImages": [
      "assets/products/iphone-incell/14/gallery-01.jpg",
      "assets/products/iphone-incell/14/gallery-02.jpg",
      "assets/products/iphone-incell/14/gallery-03.jpg"
    ],
    "videos": [
      "assets/products/iphone-incell/14/video-01.mp4"
    ]
  },
  "iphone-14-plus-incell": {
    "mainImage": "assets/products/iphone-incell/14plus/main.jpg",
    "galleryImages": [
      "assets/products/iphone-incell/14plus/gallery-01.jpg",
      "assets/products/iphone-incell/14plus/gallery-02.jpg",
      "assets/products/iphone-incell/14plus/gallery-03.jpg"
    ],
    "videos": [
      "assets/products/iphone-incell/14plus/video-01.mp4"
    ]
  },
  "iphone-14-pro-incell": {
    "mainImage": "assets/products/iphone-incell/14pro/main.jpg",
    "galleryImages": [
      "assets/products/iphone-incell/14pro/gallery-01.jpg",
      "assets/products/iphone-incell/14pro/gallery-02.jpg"
    ],
    "videos": [
      "assets/products/iphone-incell/14pro/video-01.mp4"
    ]
  },
  "iphone-14-pro-max-incell": {
    "mainImage": "assets/products/iphone-incell/14promax/main.jpg",
    "galleryImages": [
      "assets/products/iphone-incell/14promax/gallery-01.jpg",
      "assets/products/iphone-incell/14promax/gallery-02.jpg"
    ],
    "videos": [
      "assets/products/iphone-incell/14promax/video-01.mp4"
    ]
  },
  "iphone-15-incell": {
    "mainImage": "assets/products/iphone-incell/15/main.jpg",
    "galleryImages": [
      "assets/products/iphone-incell/15/gallery-01.jpg",
      "assets/products/iphone-incell/15/gallery-02.jpg"
    ],
    "videos": [
      "assets/products/iphone-incell/15/video-01.mp4"
    ]
  }
};

const IPHONE_OLED_MEDIA = {
  'iphone-xs-max-oled': {
    mainImage: 'assets/products/iphone-oled/xsmax/main.jpg',
    galleryImages: [
      'assets/products/iphone-oled/xsmax/gallery-01.jpg',
      'assets/products/iphone-oled/xsmax/gallery-02.jpg',
    ],
    videos: ['assets/products/iphone-oled/xsmax/video-01.mp4'],
  },
  'iphone-11-pro-max-oled': {
    mainImage: 'assets/products/iphone-oled/11promax/main.jpg',
    galleryImages: [
      'assets/products/iphone-oled/11promax/gallery-01.jpg',
      'assets/products/iphone-oled/11promax/gallery-02.jpg',
    ],
    videos: ['assets/products/iphone-oled/11promax/video-01.mp4'],
  },
  'iphone-12-pro-max-oled': {
    mainImage: 'assets/products/iphone-oled/12promax/main.jpg',
    galleryImages: [
      'assets/products/iphone-oled/12promax/gallery-01.jpg',
      'assets/products/iphone-oled/12promax/gallery-02.jpg',
    ],
    videos: ['assets/products/iphone-oled/12promax/video-01.mp4'],
  },
  'iphone-13-oled': {
    mainImage: 'assets/products/iphone-oled/13/main.jpg',
    galleryImages: [
      'assets/products/iphone-oled/13/gallery-01.jpg',
      'assets/products/iphone-oled/13/gallery-02.jpg',
    ],
    videos: ['assets/products/iphone-oled/13/video-01.mp4'],
  },
  'iphone-13-pro-oled': {
    mainImage: 'assets/products/iphone-oled/13pro/main.jpg',
    galleryImages: [
      'assets/products/iphone-oled/13pro/gallery-01.jpg',
      'assets/products/iphone-oled/13pro/gallery-02.jpg',
    ],
    videos: ['assets/products/iphone-oled/13pro/video-01.mp4'],
  },
  'iphone-13-pro-max-oled': {
    mainImage: 'assets/products/iphone-oled/13promax/main.jpg',
    galleryImages: [
      'assets/products/iphone-oled/13promax/gallery-01.jpg',
      'assets/products/iphone-oled/13promax/gallery-02.jpg',
    ],
    videos: ['assets/products/iphone-oled/13promax/video-01.mp4'],
  },
  'iphone-14-oled': {
    mainImage: 'assets/products/iphone-oled/14/main.jpg',
    galleryImages: [
      'assets/products/iphone-oled/14/gallery-01.jpg',
      'assets/products/iphone-oled/14/gallery-02.jpg',
    ],
    videos: ['assets/products/iphone-oled/14/video-01.mp4'],
  },
  'iphone-14-plus-oled': {
    mainImage: 'assets/products/iphone-oled/14plus/main.jpg',
    galleryImages: [
      'assets/products/iphone-oled/14plus/gallery-01.jpg',
      'assets/products/iphone-oled/14plus/gallery-02.jpg',
    ],
    videos: ['assets/products/iphone-oled/14plus/video-01.mp4'],
  },
  'iphone-14-pro-max-oled': {
    mainImage: 'assets/products/iphone-oled/14promax/main.jpg',
    galleryImages: [
      'assets/products/iphone-oled/14promax/gallery-01.jpg',
      'assets/products/iphone-oled/14promax/gallery-02.jpg',
    ],
    videos: ['assets/products/iphone-oled/14promax/video-01.mp4'],
  },
};

const SAMSUNG_INCELL_MEDIA = {
  'samsung-s20-incell': {
    mainImage: 'assets/products/samsung-incell/s20/main.jpg',
    galleryImages: [
      'assets/products/samsung-incell/s20/gallery-01.jpg',
      'assets/products/samsung-incell/s20/gallery-02.jpg',
    ],
    videos: ['assets/products/samsung-incell/s20/video-01.mp4'],
  },
  'samsung-s21-incell': {
    mainImage: 'assets/products/samsung-incell/s21/main.jpg',
    galleryImages: [
      'assets/products/samsung-incell/s21/gallery-01.jpg',
      'assets/products/samsung-incell/s21/gallery-02.jpg',
    ],
    videos: [],
  },
  'samsung-s22-ultra-incell': {
    mainImage: 'assets/products/samsung-incell/s22-ultra/main.jpg',
    galleryImages: [
      'assets/products/samsung-incell/s22-ultra/gallery-01.jpg',
      'assets/products/samsung-incell/s22-ultra/gallery-02.jpg',
    ],
    videos: ['assets/products/samsung-incell/s22-ultra/video-01.mp4'],
  },
  'samsung-s23-ultra-incell': {
    mainImage: 'assets/products/samsung-incell/s23-ultra/main.jpg',
    galleryImages: [
      'assets/products/samsung-incell/s23-ultra/gallery-01.jpg',
      'assets/products/samsung-incell/s23-ultra/gallery-02.jpg',
    ],
    videos: ['assets/products/samsung-incell/s23-ultra/video-01.mp4'],
  },
  'samsung-s24-ultra-incell': {
    mainImage: 'assets/products/samsung-incell/s24-ultra/main.jpg',
    galleryImages: [],
    videos: [],
  },
  'samsung-note-20-ultra-incell': {
    mainImage: 'assets/products/samsung-incell/note-20-ultra/main.jpg',
    galleryImages: [
      'assets/products/samsung-incell/note-20-ultra/gallery-01.jpg',
      'assets/products/samsung-incell/note-20-ultra/gallery-02.jpg',
    ],
    videos: [],
  },
};

const SAMSUNG_OLED_MEDIA = {
  'samsung-s20-plus-oled': {
    mainImage: 'assets/products/samsung-oled/s20-plus/main.jpg',
    galleryImages: [
      'assets/products/samsung-oled/s20-plus/gallery-01.jpg',
      'assets/products/samsung-oled/s20-plus/gallery-02.jpg',
    ],
    videos: ['assets/products/samsung-oled/s20-plus/video-01.mp4'],
  },
  'samsung-s21-ultra-oled': {
    mainImage: 'assets/products/samsung-oled/s21-ultra/main.jpg',
    galleryImages: [
      'assets/products/samsung-oled/s21-ultra/gallery-01.jpg',
      'assets/products/samsung-oled/s21-ultra/gallery-02.jpg',
    ],
    videos: ['assets/products/samsung-oled/s21-ultra/video-01.mp4'],
  },
  'samsung-s22-ultra-oled': {
    mainImage: 'assets/products/samsung-oled/s22-ultra/main.jpg',
    galleryImages: [
      'assets/products/samsung-oled/s22-ultra/gallery-01.jpg',
      'assets/products/samsung-oled/s22-ultra/gallery-02.jpg',
    ],
    videos: ['assets/products/samsung-oled/s22-ultra/video-01.mp4'],
  },
  'samsung-s23-ultra-oled': {
    mainImage: 'assets/products/samsung-oled/s23-ultra/main.jpg',
    galleryImages: [
      'assets/products/samsung-oled/s23-ultra/gallery-01.jpg',
      'assets/products/samsung-oled/s23-ultra/gallery-02.jpg',
    ],
    videos: ['assets/products/samsung-oled/s23-ultra/video-01.mp4'],
  },
  'samsung-s24-ultra-oled': {
    mainImage: 'assets/products/samsung-oled/s24-ultra/main.jpg',
    galleryImages: [
      'assets/products/samsung-oled/s24-ultra/gallery-01.jpg',
      'assets/products/samsung-oled/s24-ultra/gallery-02.jpg',
    ],
    videos: ['assets/products/samsung-oled/s24-ultra/video-01.mp4'],
  },
  'samsung-s25-ultra-oled': {
    mainImage: 'assets/products/samsung-oled/s25-ultra/main.jpg',
    galleryImages: [
      'assets/products/samsung-oled/s25-ultra/gallery-01.jpg',
      'assets/products/samsung-oled/s25-ultra/gallery-02.jpg',
    ],
    videos: ['assets/products/samsung-oled/s25-ultra/video-01.mp4'],
  },
};

const CATEGORY_MEDIA = {
  'iphone-incell': IPHONE_INCELL_MEDIA,
  'iphone-oled': IPHONE_OLED_MEDIA,
  'samsung-incell': SAMSUNG_INCELL_MEDIA,
  'samsung-oled': SAMSUNG_OLED_MEDIA,
};

const PRODUCT_DEFINITIONS = [
  {
    id: 'iphone-x-incell',
    category: 'iphone-incell',
    name: 'Pantalla para iPhone X',
    quality: 'INCELL FHD+',
    prices: [],
    description: 'Reemplazo INCELL para talleres que buscan una opción confiable con precio competitivo.',
  },
  {
    id: 'iphone-xs-incell',
    category: 'iphone-incell',
    name: 'Pantalla para iPhone XS',
    quality: 'INCELL FHD+',
    prices: [],
    description: 'Pantalla INCELL pensada para reparación rápida y venta por mayoreo.',
  },
  {
    id: 'iphone-xr-incell',
    category: 'iphone-incell',
    name: 'Pantalla para iPhone XR',
    quality: 'INCELL FHD+',
    prices: [],
    description: 'Opción práctica para técnicos con buena respuesta táctil y compatibilidad estable.',
  },
  {
    id: 'iphone-11-pro-incell',
    category: 'iphone-incell',
    name: 'Pantalla para iPhone 11 Pro',
    quality: 'INCELL FHD+ MOVE IC',
    prices: [],
    description: 'Opción INCELL para iPhone 11 Pro con disponibilidad para pedidos de taller.',
  },
  {
    id: 'iphone-11-pro-max-incell',
    category: 'iphone-incell',
    name: 'Pantalla para iPhone 11 Pro Max',
    quality: 'INCELL FHD+ MOVE IC',
    prices: [],
    description: 'Producto de rotación alta para clientes que buscan precio de entrada y buen inventario.',
  },
  {
    id: 'iphone-12-mini-incell',
    category: 'iphone-incell',
    name: 'Pantalla para iPhone 12 mini',
    quality: 'INCELL FHD+ MOVE IC',
    prices: [],
    description: 'Repuesto compacto para reparación ágil y venta por pieza o mayoreo.',
  },
  {
    id: 'iphone-12-pro-max-incell',
    category: 'iphone-incell',
    name: 'Pantalla para iPhone 12 Pro Max',
    quality: 'INCELL FHD+ MOVE IC',
    prices: [],
    description: 'Pantalla INCELL para 12 Pro Max con disponibilidad por confirmar en CDMX.',
  },
  {
    id: 'iphone-13-mini-incell',
    category: 'iphone-incell',
    name: 'Pantalla para iPhone 13 mini',
    quality: 'INCELL FHD+ MOVE IC',
    prices: [],
    description: 'Pantalla para 13 mini con precio competitivo para talleres y distribuidores.',
  },
  {
    id: 'iphone-13-incell',
    category: 'iphone-incell',
    name: 'Pantalla para iPhone 13',
    quality: 'INCELL FHD+ MOVE IC',
    prices: [],
    description: 'Modelo de alta demanda con una tabla clara de compra por cantidad.',
  },
  {
    id: 'iphone-13-pro-incell',
    category: 'iphone-incell',
    name: 'Pantalla para iPhone 13 Pro',
    quality: 'INCELL FHD+ MOVE IC',
    prices: [],
    description: 'Pantalla INCELL para 13 Pro con enfoque en reventa y reparación profesional.',
  },
  {
    id: 'iphone-13-pro-max-incell',
    category: 'iphone-incell',
    name: 'Pantalla para iPhone 13 Pro Max',
    quality: 'INCELL FHD+ MOVE IC',
    prices: [],
    description: 'Una de las referencias más fuertes de mayoreo para clientes de CDMX.',
  },
  {
    id: 'iphone-14-incell',
    category: 'iphone-incell',
    name: 'Pantalla para iPhone 14',
    quality: 'INCELL FHD+ MOVE IC',
    prices: [],
    description: 'Pantalla estable para reparaciones rápidas con disponibilidad para mayoreo.',
  },
  {
    id: 'iphone-14-plus-incell',
    category: 'iphone-incell',
    name: 'Pantalla para iPhone 14 Plus',
    quality: 'INCELL FHD+ MOVE IC',
    prices: [],
    description: 'Opción para 14 Plus con precio escalonado por cantidad.',
  },
  {
    id: 'iphone-14-pro-incell',
    category: 'iphone-incell',
    name: 'Pantalla para iPhone 14 Pro',
    quality: 'INCELL FHD+ MOVE IC',
    prices: [],
    description: 'Pantalla para 14 Pro con precio por volumen disponible para mayoristas.',
  },
  {
    id: 'iphone-14-pro-max-incell',
    category: 'iphone-incell',
    name: 'Pantalla para iPhone 14 Pro Max',
    quality: 'INCELL FHD+ MOVE IC',
    prices: [],
    description: 'Modelo fuerte para talleres que requieren rotación constante.',
  },
  {
    id: 'iphone-15-incell',
    category: 'iphone-incell',
    name: 'Pantalla para iPhone 15',
    quality: 'INCELL FHD+ MOVE IC',
    prices: [],
    description: 'Referencia reciente para stock activo y cotización directa por WhatsApp.',
  },
  {
    id: 'iphone-xs-max-oled',
    category: 'iphone-oled',
    name: 'Pantalla para iPhone XS MAX',
    quality: 'OLED PREMIUM MOVE IC',
    prices: [],
    description: 'Pantalla OLED premium para clientes que buscan mejor calidad visual.',
  },
  {
    id: 'iphone-11-pro-max-oled',
    category: 'iphone-oled',
    name: 'Pantalla para iPhone 11 Pro Max',
    quality: 'OLED PREMIUM MOVE IC',
    prices: [],
    description: 'OLED premium con una tabla clara para venta por pieza o por volumen.',
  },
  {
    id: 'iphone-12-pro-max-oled',
    category: 'iphone-oled',
    name: 'Pantalla para iPhone 12 Pro Max',
    quality: 'OLED PREMIUM MOVE IC',
    prices: [],
    description: 'Una de las referencias OLED más consultadas en CDMX.',
  },
  {
    id: 'iphone-13-oled',
    category: 'iphone-oled',
    name: 'Pantalla para iPhone 13',
    quality: 'OLED PREMIUM MOVE IC',
    prices: [],
    description: 'Pantalla OLED con disponibilidad para técnicos y distribuidores.',
  },
  {
    id: 'iphone-13-pro-oled',
    category: 'iphone-oled',
    name: 'Pantalla para iPhone 13 Pro',
    quality: 'OLED PREMIUM MOVE IC',
    prices: [],
    description: 'Opción premium para reparación con mejor respuesta visual.',
  },
  {
    id: 'iphone-13-pro-max-oled',
    category: 'iphone-oled',
    name: 'Pantalla para iPhone 13 Pro Max',
    quality: 'OLED PREMIUM MOVE IC',
    prices: [],
    description: 'Alta rotación para compras por mayoreo en CDMX y envío nacional.',
  },
  {
    id: 'iphone-14-oled',
    category: 'iphone-oled',
    name: 'Pantalla para iPhone 14',
    quality: 'OLED PREMIUM MOVE IC',
    prices: [],
    description: 'Pantalla OLED pensada para clientes que piden mejor acabado.',
  },
  {
    id: 'iphone-14-plus-oled',
    category: 'iphone-oled',
    name: 'Pantalla para iPhone 14 Plus',
    quality: 'OLED PREMIUM MOVE IC',
    prices: [],
    description: 'Referencia premium para 14 Plus con compra por volumen.',
  },
  {
    id: 'iphone-14-pro-max-oled',
    category: 'iphone-oled',
    name: 'Pantalla para iPhone 14 Pro Max',
    quality: 'OLED PREMIUM MOVE IC',
    prices: [],
    description: 'Pantalla premium para 14 Pro Max con precios escalonados por cantidad.',
  },
  {
    id: 'samsung-s20-incell',
    category: 'samsung-incell',
    name: 'Pantalla para Samsung S20',
    quality: 'INCELL-HD+ CON MARCO',
    prices: [],
    description: 'Producto Samsung con marco para instalación rápida.',
  },
  {
    id: 'samsung-s21-incell',
    category: 'samsung-incell',
    name: 'Pantalla para Samsung S21',
    quality: 'INCELL-HD+ CON MARCO',
    prices: [],
    description: 'Pantalla con marco para talleres y reventa en CDMX.',
  },
  {
    id: 'samsung-s22-ultra-incell',
    category: 'samsung-incell',
    name: 'Pantalla para Samsung S22 Ultra',
    quality: 'INCELL-HD+ CON MARCO',
    prices: [],
    description: 'Opción INCELL para S22 Ultra con compra sencilla por WhatsApp.',
  },
  {
    id: 'samsung-s23-ultra-incell',
    category: 'samsung-incell',
    name: 'Pantalla para Samsung S23 Ultra',
    quality: 'INCELL-HD+ CON MARCO',
    prices: [],
    description: 'Pantalla Samsung con marco enfocada en mayoreo y stock local.',
  },
  {
    id: 'samsung-s24-ultra-incell',
    category: 'samsung-incell',
    name: 'Pantalla para Samsung S24 Ultra',
    quality: 'INCELL-HD+ CON MARCO',
    prices: [],
    description: 'Producto de gama alta para rotación en talleres y distribuidores.',
  },
  {
    id: 'samsung-note-20-ultra-incell',
    category: 'samsung-incell',
    name: 'Pantalla para Samsung Note 20 Ultra',
    quality: 'INCELL-HD+ CON MARCO',
    prices: [],
    description: 'Pantalla Note 20 Ultra con disponibilidad para cotización inmediata.',
  },
  {
    id: 'samsung-s20-plus-oled',
    category: 'samsung-oled',
    name: 'Pantalla para Samsung S20 Plus',
    quality: 'OLED PREMIUM C/M',
    prices: [],
    description: 'Pantalla OLED premium para S20 Plus con enfoque profesional.',
  },
  {
    id: 'samsung-s21-ultra-oled',
    category: 'samsung-oled',
    name: 'Pantalla para Samsung S21 Ultra',
    quality: 'OLED PREMIUM C/M',
    prices: [],
    description: 'Gama alta con tabla de precios por cantidad para distribuidores.',
  },
  {
    id: 'samsung-s22-ultra-oled',
    category: 'samsung-oled',
    name: 'Pantalla para Samsung S22 Ultra',
    quality: 'OLED PREMIUM C/M',
    prices: [],
    description: 'Una de las referencias premium más consultadas en Samsung.',
  },
  {
    id: 'samsung-s23-ultra-oled',
    category: 'samsung-oled',
    name: 'Pantalla para Samsung S23 Ultra',
    quality: 'OLED PREMIUM C/M',
    prices: [],
    description: 'Pantalla premium para un acabado cercano al original.',
  },
  {
    id: 'samsung-s24-ultra-oled',
    category: 'samsung-oled',
    name: 'Pantalla para Samsung S24 Ultra',
    quality: 'OLED PREMIUM C/M',
    prices: [],
    description: 'Producto premium con foco en mayoreo y atención a distribuidores.',
  },
  {
    id: 'samsung-s25-ultra-oled',
    category: 'samsung-oled',
    name: 'Pantalla para Samsung S25 Ultra',
    quality: 'OLED PREMIUM C/M',
    prices: [],
    description: 'Pantalla OLED premium para S25 Ultra con compra por cantidad.',
  },
];

function buildPriceTable(values) {
  const sourceRows = Array.isArray(values)
    && values.some((entry) => entry && typeof entry === 'object' && entry.quantity)
    ? values
    : QUANTITY_LABELS.map((quantity, index) => ({ quantity, price: values?.[index] }));
  return sourceRows.map((entry, index) => {
    const quantity = QUANTITY_LABELS[index] || `Cantidad ${index + 1}`;
    const rawPrice = entry && typeof entry === 'object' && 'price' in entry ? entry.price : entry;
    const rowQuantity = entry && typeof entry === 'object' && entry.quantity ? entry.quantity : quantity;
    return {
      quantity: rowQuantity,
      price: formatPrice(rawPrice),
    };
  });
}

const APPROVED_TIERED_PRICE_PRODUCT_IDS = new Set([
  'mica-hd',
  'mica-matte',
  'mica-privacidad-hd',
  'mica-privacidad-matte',
  'x200t-cortadora-micas',
]);

function buildProductPriceText(id, priceTable) {
  if (priceTable[0]?.quantity === 'Menudeo' && priceTable[0]?.price !== 'Consultar') {
    return `Menudeo: ${priceTable[0].price}`;
  }
  if (APPROVED_TIERED_PRICE_PRODUCT_IDS.has(id) && priceTable[0]?.price !== 'Consultar') {
    return `Precio público: ${priceTable[0].price}`;
  }
  return buildLowestPriceText(priceTable);
}

function formatPrice(value) {
  if (value === null || value === undefined || value === '' || Number.isNaN(Number(value))) {
    if (typeof value === 'string') {
      const text = value.trim();
      if (!text || /consultar/i.test(text)) return 'Consultar';
      if (/^\$/.test(text)) return /MXN/i.test(text) ? text : `${text} MXN`;
      return text;
    }
    return 'Consultar';
  }
  const numeric = Number(value);
  if (!Number.isFinite(numeric) || numeric <= 0) {
    return 'Consultar';
  }
  return `$${numeric.toLocaleString('es-MX')} MXN`;
}

function buildLowestPriceText(priceTable) {
  const numericValues = priceTable
    .map((row) => Number(String(row.price).replace(/[^\d.-]/g, '')))
    .filter((value) => Number.isFinite(value) && value > 0);
  if (!numericValues.length) {
    return 'Consultar';
  }
  return `Desde $${Math.min(...numericValues).toLocaleString('es-MX')} MXN`;
}

function buildWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}

function trafficSource() {
  if (window.HaodeCampaign) return window.HaodeCampaign.capture({ channel: 'haode_web' }).source;
  const params = new URLSearchParams(window.location.search);
  const source = params.get('utm_source') || sessionStorage.getItem('haode_traffic_source') || 'website';
  sessionStorage.setItem('haode_traffic_source', source);
  return source;
}

function trafficReference() {
  if (!window.HaodeCampaign) {
    const params = new URLSearchParams(window.location.search);
    return ['utm_source', 'utm_campaign', 'utm_content'].map(key => {
      const value = params.get(key) || '';
      if (/@/.test(value) || /\d{10,}/.test(value.replace(/[()+.\s_-]/g, ''))) return '';
      return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
        .replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 80);
    }).filter(Boolean).join('/') || 'website';
  }
  return window.HaodeCampaign.reference(window.HaodeCampaign.capture({ channel: 'haode_web' })) || 'haode_web';
}

function trackWebsiteEvent(eventName, params = {}) {
  return window.HaodeAnalytics?.event?.(eventName, params) === true;
}

function buildProductCotizacionText(name, reference = '') {
  return [
    'Hola HAODE México, quiero cotizar este producto:',
    `Producto: ${name || 'Producto HAODE'}`,
    `Referencia web: ${reference || 'N/A'}`,
    'Cantidad:',
    'Ciudad:',
    `Origen: ${trafficReference()}.`,
    '¿Me pueden confirmar stock en México, precio por cantidad, garantía local y envío?'
  ].join('\n');
}

function buildMissingModelCotizacionText() {
  return [
    'Hola HAODE México, no encontré el modelo en la web y quiero cotizar por WhatsApp.',
    'Modelo/SKU:',
    'Cantidad:',
    'Ciudad:',
    `Origen: ${trafficReference()}.`,
    '¿Me pueden confirmar stock en México, precio por cantidad, garantía local y envío?',
  ].join('\n');
}

function buildMissingSearchCotizacionText(query, label) {
  const cleanQuery = String(query || '').trim();
  const cleanLabel = String(label || 'catálogo').trim();
  if (cleanQuery) {
    return [
      `Hola HAODE México, busqué "${cleanQuery}" en el catálogo web y quiero cotizar por WhatsApp.`,
      `Modelo/SKU: ${cleanQuery}`,
      'Cantidad:',
      'Ciudad:',
      `Origen: ${trafficReference()}.`,
      '¿Me pueden confirmar stock en México, precio por cantidad, garantía local y envío?',
    ].join('\n');
  }
  return [
    `Hola HAODE México, quiero cotizar una lista de ${cleanLabel} por WhatsApp.`,
    'Modelos:',
    'Cantidades:',
    'Ciudad:',
    `Origen: ${trafficReference()}.`,
    '¿Me pueden confirmar stock en México, precio por cantidad, garantía local y envío?',
  ].join('\n');
}

const SITE_ORIGIN = 'https://haode.com.mx';
const SITE_BASE_PATH = '';
const ERP_PUBLIC_CATALOG_URL = 'https://erp.haode.com.mx/api/public/catalog';
const ERP_PUBLIC_STOCK_URL = 'https://erp.haode.com.mx/public-stock.json';

function buildSiteUrl(pathname = '') {
  const cleanPath = String(pathname || '').replace(/^\/+/, '');
  return `${SITE_BASE_PATH}/${cleanPath}`;
}

function buildAbsoluteSiteUrl(pathname = '') {
  const cleanPath = String(pathname || '').replace(/^\/+/, '');
  return `${SITE_ORIGIN}/${cleanPath}`;
}

function buildAssetUrl(pathname = '') {
  const rawPath = String(pathname || '').trim();
  if (!rawPath) return `${SITE_BASE_PATH}/assets/products/placeholder.svg`;
  if (/^(?:https?:)?\/\//.test(rawPath) || rawPath.startsWith('/')) return rawPath;
  return `${SITE_BASE_PATH}/${rawPath.replace(/^\/+/, '')}`;
}

function productDisplayImagePath(pathname = '') {
  const rawPath = String(pathname || '').trim();
  if (!rawPath || /^(?:https?:)?\/\//.test(rawPath) || rawPath.includes('/placeholder.svg')) return rawPath;
  return rawPath.replace(/\.(?:jpe?g|png)$/i, '.display.webp');
}

let deferredProductMediaObserver;
const DEFERRED_IMAGE_PLACEHOLDER = 'data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=';

function loadDeferredProductMedia(element) {
  const source = element.dataset.performanceSrc;
  if (!source) return;
  element.src = source;
  delete element.dataset.performanceSrc;
  if (element.tagName === 'VIDEO') element.load();
}

function deferProductMedia(element, source) {
  if (!source) return;
  if (element.tagName === 'IMG' && !element.getAttribute('src')) {
    element.src = DEFERRED_IMAGE_PLACEHOLDER;
  }
  element.dataset.performanceSrc = source;
  if (!('IntersectionObserver' in window)) {
    loadDeferredProductMedia(element);
    return;
  }
  if (!deferredProductMediaObserver) {
    deferredProductMediaObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        loadDeferredProductMedia(entry.target);
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px', threshold: 0.01 });
  }
  deferredProductMediaObserver.observe(element);
}

function productSeoName(product) {
  const quality = String(product?.quality || '').toUpperCase();
  const label = quality.includes('SOFT OLED')
    ? 'Soft OLED'
    : quality.includes('HARD OLED')
      ? 'Hard OLED'
      : quality.includes('TIPO ORIGINAL') || quality.includes('ORIGINAL')
        ? 'Tipo Original'
        : quality.includes('INCELL')
          ? 'INCELL'
          : quality.includes('AMOLED')
            ? 'AMOLED'
            : quality.includes('OLED')
              ? 'OLED'
              : '';
  const name = String(product?.name || '').trim().replace(/\s*\|\s*HAODE México.*$/i, '');
  if (!label || !/^pantalla\b/i.test(name) || name.toLowerCase().includes(label.toLowerCase())) return name;
  return `${name} ${label}`;
}

function stockClassName(value) {
  return String(value || 'ask_stock').trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'ask-stock';
}

function stockLookupKey(value) {
  return String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '');
}

function catalogQualityKey(product) {
  const text = `${product.quality || ''} ${product.model || ''} ${product.category || ''}`
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
  if (text.includes('diagn')) {
    if (text.includes('hard')) return 'diagnostico-hard';
    if (text.includes('soft')) return 'diagnostico-soft';
    return 'diagnostico';
  }
  if (text.includes('incell')) return 'incell';
  if (text.includes('original')) return 'original';
  if (text.includes('hard') && text.includes('oled')) return 'oled-hard';
  if (text.includes('soft') && text.includes('oled')) return 'oled-soft';
  if (text.includes('premium') && (text.includes('oled') || text.includes('amoled'))) return 'oled-premium';
  if (text.includes('amoled')) return 'amoled';
  if (text.includes('oled')) return 'oled';
  if (text.includes('lcd')) return 'lcd';
  return '';
}

function catalogScreenFamily(product) {
  const text = `${product.category || ''} ${product.name || product.public_name_es || ''}`
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
  if (!/(pantalla|display|incell|oled|amoled|diagnost|lcd)/.test(text)) return '';
  if (text.includes('iphone')) return 'iphone';
  if (text.includes('samsung')) return 'samsung';
  if (text.includes('motorola')) return 'motorola';
  return '';
}

function catalogModelKey(product) {
  return String(product.model || product.public_name_es || product.name || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/pro max/g, 'promax')
    .replace(/\+/g, 'plus')
    .replace(/\b(pantalla|display|para|modelo|haode|apple|iphone|samsung|motorola)\b/g, ' ')
    .replace(/\b(incell|fhd|oled|amoled|premium|diagnostico|diagnostica|hard|soft|tipo|original|con marco|lcd)\b/g, ' ')
    .replace(/[^a-z0-9]+/g, '');
}

function catalogIdentityKey(product) {
  const family = catalogScreenFamily(product);
  const model = catalogModelKey(product);
  const quality = catalogQualityKey(product);
  return family && model && quality ? `${family}|${model}|${quality}` : '';
}

function publicStockLabel(status, label) {
  if (label) return label;
  return {
    available: 'Disponible',
    low_stock: 'Bajo inventario',
    out_of_stock: 'Agotado temporalmente',
    ask_stock: 'Consultar inventario',
  }[status] || 'Consultar inventario';
}

async function loadErpPublicStock() {
  try {
    const response = await fetch(`${ERP_PUBLIC_STOCK_URL}?v=${Date.now()}`, {
      cache: 'no-store',
      mode: 'cors',
    });
    if (!response.ok) throw new Error(`ERP stock ${response.status}`);
    const rows = await response.json();
    return Array.isArray(rows) ? rows : [];
  } catch (error) {
    console.info('HAODE ERP public stock unavailable, using static catalog stock.', error);
    return [];
  }
}

async function loadErpPublicCatalog() {
  try {
    const response = await fetch(`${ERP_PUBLIC_CATALOG_URL}?v=${Date.now()}`, { cache: 'no-store', mode: 'cors' });
    if (!response.ok) throw new Error(`ERP catalog ${response.status}`);
    const payload = await response.json();
    return Array.isArray(payload) ? payload : Array.isArray(payload.products) ? payload.products : [];
  } catch (error) {
    console.info('HAODE ERP public catalog unavailable, using static catalog.', error);
    return [];
  }
}

function erpCatalogCategory(row) {
  const text = `${row.category || ''} ${row.quality || ''} ${row.public_name_es || ''}`
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase();
  if (text.includes('DIAGN')) return 'oled-diagnostica';
  if (text.includes('IPHONE') && text.includes('INCELL')) return 'iphone-incell';
  if (text.includes('IPHONE')) return 'iphone-oled';
  if (text.includes('SAMSUNG') && text.includes('INCELL')) return 'samsung-incell';
  if (text.includes('SAMSUNG')) return 'samsung-oled';
  if (text.includes('MOTOROLA')) return 'motorola-lcd';
  if (text.includes('MICA') && (text.includes('MAQUINA') || text.includes('HERRAMIENTA'))) return 'maquinas-de-mica';
  if (text.includes('MICA')) return 'micas';
  if (text.includes('FUNDA')) return 'fundas';
  if (text.includes('CAMARA')) return 'camaras-inteligentes';
  if (text.includes('AI') || text.includes('GAFAS') || text.includes('LENTES')) return 'gafas-ai';
  return '';
}

function erpTierPrices(row) {
  const tiers = new Map((row.public_price_tiers || []).map((tier) => [tier.code, tier.unit_price_mxn]));
  return [
    row.public_price_mxn || tiers.get('RETAIL'),
    tiers.get('WHOLESALE_5'),
    tiers.get('MIXED_100'),
    tiers.get('MODEL_100'),
    tiers.get('BOX_MODEL'),
  ];
}

function hasAuthoritativeCustomerPrices(product) {
  const source = String(product.priceSource || '');
  return source.includes('Lista_de_Precios_HAODE_2026_Clientesxlsx.xlsx')
    || source.includes('Lista_de_Precios_HAODE_20260721.pdf')
    || source.includes('HAODE_Lista_de_Precios_2026_Clientes_LIMPIA.xlsx')
    || source.includes('HAODE_Lista_de_Precios_CLIENTES_V3_IPHONE_OLED_25-23-16-13_2026-09-21.xlsx')
    || source.includes('HAODE_Lista_de_Precios_2026-09-24.xlsx')
    || source.includes('HAODE_Lista_de_Precios_CLIENTES_2026-11_Bolsas_Corregidas.pdf');
}

function applyErpPublicCatalog(rows) {
  if (!Array.isArray(rows) || !rows.length) return;
  const localProducts = PRODUCTS.slice();
  const usedLocalIndexes = new Set();
  const bySku = new Map();
  const byId = new Map();
  const byName = new Map();
  const identityCandidates = new Map();
  localProducts.forEach((product, index) => {
    if (product.id) byId.set(stockLookupKey(product.id), index);
    [product.sku, product.id].filter(Boolean).forEach((value) => bySku.set(stockLookupKey(value), index));
    if (product.name) {
      const key = stockLookupKey(product.name);
      byName.set(key, byName.has(key) ? null : index);
    }
    const identity = catalogIdentityKey(product);
    if (!identity) return;
    const matches = identityCandidates.get(identity) || [];
    matches.push(index);
    identityCandidates.set(identity, matches);
  });

  rows.forEach((row) => {
    const rowIdentity = catalogIdentityKey({
      category: erpCatalogCategory(row),
      name: row.public_name_es,
      model: row.model,
      quality: row.quality,
    });
    const identityMatches = identityCandidates.get(rowIdentity) || [];
    const identityIndex = identityMatches.length === 1 ? identityMatches[0] : undefined;
    const namedIndex = byName.get(stockLookupKey(row.public_name_es));
    const namedIdentity = namedIndex != null ? catalogIdentityKey(localProducts[namedIndex]) : '';
    const compatibleNameIndex = namedIndex != null && (!rowIdentity || !namedIdentity || rowIdentity === namedIdentity)
      ? namedIndex : undefined;
    const candidateIndex = bySku.get(stockLookupKey(row.sku))
      ?? byId.get(stockLookupKey(ERP_LOCAL_PRODUCT_ID_BY_SKU[row.sku]))
      ?? identityIndex
      ?? compatibleNameIndex;
    const existingIndex = candidateIndex !== undefined && !usedLocalIndexes.has(candidateIndex) ? candidateIndex : undefined;
    // The approved local price list is the public allowlist; ERP may only enrich exact matches.
    if (existingIndex === undefined) return;
    const prices = erpTierPrices(row);
    usedLocalIndexes.add(existingIndex);
    const product = localProducts[existingIndex];
    const hasConfirmedCustomerPrices = hasAuthoritativeCustomerPrices(product);
    const hasApprovedCommercialCopy = hasConfirmedCustomerPrices
      && (String(product.priceSource).includes('HAODE_Lista_de_Precios_CLIENTES_2026-11_Bolsas_Corregidas.pdf')
        || ['iphone-incell-xr', 'iphone-incell-xr-bolsa-protectora'].includes(product.id));
    product.sku = row.sku || product.sku;
    if (!hasApprovedCommercialCopy) {
      product.name = row.public_name_es || product.name;
      product.model = row.model || product.model;
    }
    // The confirmed catalogue quality stays authoritative when ERP refreshes stock.
    if (!hasApprovedCommercialCopy && (!hasConfirmedCustomerPrices || !product.quality)) {
      product.quality = row.quality || product.quality;
    }
    // ERP descriptions can embed superseded price tiers; keep approved copy
    // together with its confirmed prices and quality.
    if (!hasConfirmedCustomerPrices) {
      product.description = row.description_es || product.description;
    }
    if (!hasConfirmedCustomerPrices) {
      product.priceTable = buildPriceTable(prices);
    }
    product.lowestPriceText = buildProductPriceText(product.id, product.priceTable);
    product.stockStatus = row.stock_status || 'ask_stock';
    product.stockLabel = publicStockLabel(product.stockStatus, row.stock_label);
    product.salesAvailable = row.sales_available !== false;
    product.priceStatus = row.price_status || product.priceStatus;
    product.erpStockUpdatedAt = row.updated_at || '';
    product.whatsappText = buildProductCotizacionText(product.name, product.sku);
    if (row.image_url && !PENDING_PRODUCT_MEDIA_IDS.has(product.id)) product.mainImage = row.image_url;
  });
}

function applyErpPublicStock(rows) {
  if (!Array.isArray(rows) || !rows.length) return;
  const bySku = new Map();
  const byText = new Map();
  const localTextCounts = new Map();
  PRODUCTS.forEach(product => {
    for (const key of new Set([product.name, product.model].filter(Boolean).map(stockLookupKey))) {
      localTextCounts.set(key, (localTextCounts.get(key) || 0) + 1);
    }
  });
  rows.forEach((row) => {
    [row.sku, ERP_LOCAL_PRODUCT_ID_BY_SKU[row.sku]].filter(Boolean).forEach(value => bySku.set(stockLookupKey(value), row));
    for (const key of new Set([row.public_name_es, row.model].filter(Boolean).map(stockLookupKey))) {
      byText.set(key, byText.has(key) ? null : row);
    }
  });

  PRODUCTS.forEach((product) => {
    const textMatch = [product.name, product.model].filter(Boolean).map(stockLookupKey)
      .filter(key => localTextCounts.get(key) === 1).map(key => byText.get(key)).find(Boolean);
    const rowIdentity = textMatch ? catalogIdentityKey({...textMatch, category: erpCatalogCategory(textMatch), name: textMatch.public_name_es}) : '';
    const productIdentity = catalogIdentityKey(product);
    const compatibleTextMatch = !rowIdentity || !productIdentity || rowIdentity === productIdentity ? textMatch : null;
    const row = bySku.get(stockLookupKey(product.sku))
      || bySku.get(stockLookupKey(product.id))
      || compatibleTextMatch;
    if (!row) return;
    product.sku = row.sku || product.sku;
    product.stockStatus = row.stock_status || 'ask_stock';
    product.stockLabel = publicStockLabel(product.stockStatus, row.stock_label);
    product.erpStockUpdatedAt = row.updated_at || '';
  });
}

function compactPhoneRouteSegment(segment) {
  const normalized = String(segment || '').trim().toLowerCase();
  if (!normalized) return '';
  if (normalized === 'xs-max') return 'xsmax';
  return normalized
    .replace(/-pro-max/g, 'promax')
    .replace(/-pro/g, 'pro')
    .replace(/-plus/g, 'plus')
    .replace(/-mini/g, 'mini')
    .replace(/-/g, '');
}

function resolveProductIdFromRoute(routeSlug) {
  const normalized = String(routeSlug || '').trim().replace(/^\/+|\/+$/g, '').toLowerCase();
  if (!normalized) return null;
  if (PRODUCT_BY_ID.has(normalized)) return normalized;
  const routeAliases = {
    'iphone-incell-12': 'iphone-incell-12-12pro',
    'iphone-incell-12pro': 'iphone-incell-12-12pro',
    'iphone-incell-12-pro': 'iphone-incell-12-12pro',
  };
  if (routeAliases[normalized]) return routeAliases[normalized];

  const incellMatch = normalized.match(/^iphone-(.+)-incell$/);
  if (incellMatch) return `iphone-incell-${compactPhoneRouteSegment(incellMatch[1])}`;

  const oledMatch = normalized.match(/^iphone-(.+)-oled$/);
  if (oledMatch) return `iphone-oled-${compactPhoneRouteSegment(oledMatch[1])}`;

  return normalized;
}

function getPublicProductRouteSlug(productId) {
  return String(productId || '').trim();
}

function setMetaContent(selector, content) {
  const el = document.querySelector(selector);
  if (el) el.setAttribute('content', content);
}

function setCanonicalUrl(url) {
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    document.head.appendChild(link);
  }
  link.href = url;
}

function getProductUrl(productId) {
  const product = PRODUCT_BY_ID.get(String(productId || '').trim());
  if (product?.erpDynamic) return `/app/#producto/${encodeURIComponent(product.id)}`;
  return buildSiteUrl(`producto/${encodeURIComponent(getPublicProductRouteSlug(productId))}/`);
}

function productMetaKeywords(product) {
  if (product.category === 'oled-diagnostica') {
    return [
      `${product.brand} ${product.model}`,
      'OLED Diagnóstica HAODE',
      'pantallas OLED México',
      'refacciones celulares México',
      'pantallas para reparación profesional',
      'pantallas para técnicos',
      'pantallas para distribuidores',
    ].join(', ');
  }
  return [
    `${product.brand} ${product.model}`,
    product.category,
    'pantallas iPhone México',
    'pantallas Samsung OLED México',
    'pantallas INCELL México',
    'pantallas mayoreo CDMX',
    'refacciones celulares México',
    'pantallas para reparación celular',
    'pantallas para técnicos',
    'pantallas para distribuidores',
  ].join(', ');
}

function getCategoryHash(category) {
  const categorySlug = normalizeCategory(category);
  if (categorySlug === 'all') return '';
  return `#${categorySlug}`;
}

function getCategoryFromHash(hash) {
  const normalizedHash = String(hash || '').replace(/^#/, '').toLowerCase();
  if (!normalizedHash) return 'all';
  return CATEGORY_SLUGS.includes(normalizedHash) ? normalizedHash : 'all';
}

function normalizeCategory(category) {
  return CATEGORY_ALIASES[category] || CATEGORY_ALIASES[String(category || '').trim()] || 'all';
}

const PRODUCT_CARD_IMAGE_BY_ID = {
  'samsung-original-s22-plus': 'assets/products/samsung-original/s22-plus/main-card.webp',
  'samsung-original-s23-plus': 'assets/products/samsung-original/s23-plus/main-card.webp',
  'samsung-original-s24-ultra': 'assets/products/samsung-original/s24-ultra/main-card.webp',
  'samsung-original-s25-ultra': 'assets/products/samsung-original/s25-ultra/main-card.webp',
  'samsung-original-z-flip3': 'assets/products/samsung-original/z-flip3/main-card.webp',
  'samsung-original-z-flip4': 'assets/products/samsung-original/z-flip4/main-card.webp',
  'samsung-original-z-flip5': 'assets/products/samsung-original/z-flip5/main-card.webp',
  'samsung-original-z-flip6': 'assets/products/samsung-original/z-flip6/main-card.webp',
  'samsung-original-z-flip7': 'assets/products/samsung-original/z-flip7/main-card.webp',
  'samsung-original-z-fold3': 'assets/products/samsung-original/z-fold3/main-card.webp',
  'samsung-original-z-fold4': 'assets/products/samsung-original/z-fold4/main-card.webp',
  'samsung-original-z-fold5': 'assets/products/samsung-original/z-fold5/main-card.webp',
  'samsung-original-z-fold6': 'assets/products/samsung-original/z-fold6/main-card.webp',
};

// Product-specific media that already passed the strict model + version gate in
// the isolated Zay preview. Keep this override narrow so generated catalog data
// remains the source of truth for identity, price and availability.
const VERIFIED_PRODUCT_MEDIA_BY_ID = {
  'iphone-incell-11': {
    mainImage: 'assets/products/iphone-incell/11/fhd-main.jpg',
    galleryImages: [
      'assets/products/iphone-incell/11/gallery-02.jpg',
      'assets/products/iphone-incell/11/gallery-03.jpg',
    ],
    videos: [
      'assets/products/iphone-incell/11/video-02.mp4',
    ],
  },
};

function createProduct(definition) {
  const mediaPending = PENDING_PRODUCT_MEDIA_IDS.has(definition.id);
  const category = normalizeCategory(definition.category);
  const categoryMeta = CATEGORY_META[category];
  const categoryMedia = CATEGORY_MEDIA[category]?.[definition.id] || null;
  const verifiedMedia = VERIFIED_PRODUCT_MEDIA_BY_ID[definition.id] || null;
  const mediaImages = Array.isArray(definition.images) && definition.images.length ? definition.images.filter(Boolean) : null;
  const priceTable = buildPriceTable(definition.prices || definition.priceTable);
  const originalMainImage = mediaPending ? PLACEHOLDER_IMAGE : verifiedMedia?.mainImage || definition.mainImage || mediaImages?.[0] || categoryMedia?.mainImage || categoryMeta.mainImage || PLACEHOLDER_IMAGE;
  const mainImage = productDisplayImagePath(originalMainImage);
  const galleryImages = verifiedMedia?.galleryImages || definition.galleryImages || (mediaImages ? mediaImages.slice(1) : null) || categoryMedia?.galleryImages || categoryMeta.galleryImages || [];
  const name = definition.name || `Pantalla para ${definition.model || definition.title || definition.id}`;
  const officialSkuPending = definition.officialSkuPending === true;
  const reference = definition.sku || definition.SKU || definition.id;
  const usesPlaceholder = originalMainImage === PLACEHOLDER_IMAGE || String(originalMainImage).includes('/placeholder.svg');
  return {
    id: definition.id,
    sku: officialSkuPending ? '' : reference,
    reference,
    officialSkuPending,
    internalId: definition.internalId === true,
    brand: definition.brand || categoryMeta.brand,
    category,
    model: definition.model || name,
    name,
    quality: definition.quality,
    mainImage,
    originalMainImage,
    mediaPending,
    cardImage: mediaPending ? PLACEHOLDER_IMAGE : definition.cardImage || PRODUCT_CARD_IMAGE_BY_ID[definition.id] || mainImage,
    galleryImages: mediaPending ? [] : Array.from(new Set((galleryImages || []).filter(Boolean).filter((src) => src !== originalMainImage && src !== mainImage))),
    videos: mediaPending ? [] : verifiedMedia?.videos || definition.videos || categoryMedia?.videos || [],
    priceTable,
    priceSource: definition.priceSource || '',
    description: definition.description || `${name} para mayoreo y menudeo en México.`,
    whatsappText: buildProductCotizacionText(name, reference),
    lowestPriceText: buildProductPriceText(definition.id, priceTable),
    stockStatus: 'ask_stock',
    stockLabel: 'Consultar inventario',
    salesAvailable: definition.salesAvailable !== false,
    priceStatus: definition.priceStatus || 'CONFIRMED',
    localOnly: definition.localOnly === true,
    usesPlaceholder,
  };
}

const GENERATED_PRODUCT_DEFINITIONS = Array.isArray(window.HAODE_PRODUCTS_DATA) && window.HAODE_PRODUCTS_DATA.length
  ? window.HAODE_PRODUCTS_DATA
  : null;
const PRODUCT_SOURCE = GENERATED_PRODUCT_DEFINITIONS || PRODUCT_DEFINITIONS;
const PRODUCTS = PRODUCT_SOURCE.map(createProduct);
const PRODUCT_BY_ID = new Map(PRODUCTS.map((product) => [product.id, product]));

function createFilterButton(category, isActive = false) {
  const meta = CATEGORY_META[category];
  const button = document.createElement('button');
  button.type = 'button';
  button.className = `filter-chip${isActive ? ' is-active' : ''}`;
  button.textContent = category === 'all' ? 'Todos' : meta.title;
  button.dataset.category = category;
  return button;
}

function createProductCard(product, { deferMedia = false, compact = false } = {}) {
  const article = document.createElement('article');
  article.className = `shop-card${compact ? ' shop-card-compact' : ''}`;
  article.dataset.productId = product.id;
  article.dataset.productSku = product.sku || '';
  article.dataset.category = product.category;
  article.dataset.salesAvailable = String(product.salesAvailable !== false);

  const overlay = document.createElement('a');
  overlay.className = 'shop-card-link';
  overlay.href = getProductUrl(product.id);
  overlay.setAttribute('aria-label', `Ver detalles de ${product.name}`);

  const media = document.createElement('div');
  media.className = 'shop-media';

  const image = document.createElement('img');
  const imageSource = buildAssetUrl(product.cardImage || product.mainImage || PLACEHOLDER_IMAGE);
  image.alt = product.mediaPending ? PENDING_PRODUCT_MEDIA_TEXT : product.name;
  image.loading = 'lazy';
  image.decoding = 'async';
  image.onerror = () => {
    const fallback = buildAssetUrl(PLACEHOLDER_IMAGE);
    if (image.src !== fallback) image.src = fallback;
  };
  if (deferMedia) deferProductMedia(image, imageSource);
  else image.src = imageSource;

  const brand = document.createElement('span');
  brand.className = 'shop-brand';
  brand.textContent = product.brand;

  media.append(image, brand);
  if (product.usesPlaceholder) {
    const imageStatus = document.createElement('span');
    imageStatus.className = 'product-image-status';
    imageStatus.textContent = product.mediaPending ? PENDING_PRODUCT_MEDIA_TEXT : 'Imagen en actualización';
    media.appendChild(imageStatus);
  }

  const content = document.createElement('div');
  content.className = 'shop-content';

  const title = document.createElement('h3');
  title.textContent = product.name;

  const badgeRow = document.createElement('div');
  badgeRow.className = 'shop-badge-row';
  ['Stock México', 'Precio por cantidad', 'WhatsApp privado'].forEach((label) => {
    const badge = document.createElement('span');
    badge.textContent = label;
    badgeRow.appendChild(badge);
  });

  const quality = document.createElement('p');
  quality.className = 'shop-quality';
  quality.textContent = product.quality;

  const stock = document.createElement('span');
  stock.className = `stock-badge stock-${stockClassName(product.stockStatus)}`;
  stock.textContent = product.stockLabel || 'Consultar inventario';

  const bulkPrompt = document.createElement('div');
  bulkPrompt.className = 'shop-b2b-strip';
  const bulkTitle = document.createElement('strong');
  bulkTitle.textContent = 'Lista grande por WhatsApp';
  const bulkText = document.createElement('span');
  bulkText.textContent = 'Confirma stock, garantía local y mejor precio antes de preparar el pedido.';
  bulkPrompt.append(bulkTitle, bulkText);

  const priceWrap = document.createElement('div');
  priceWrap.className = 'shop-price-wrap';

  const priceTable = document.createElement('table');
  priceTable.className = 'price-table';
  priceTable.setAttribute('aria-label', `Precios por cantidad de ${product.name}`);

  const thead = document.createElement('thead');
  const headerRow = document.createElement('tr');
  const quantityHead = document.createElement('th');
  quantityHead.scope = 'col';
  quantityHead.textContent = 'Cantidad';
  const priceHead = document.createElement('th');
  priceHead.scope = 'col';
  priceHead.textContent = 'Precio';
  headerRow.append(quantityHead, priceHead);
  thead.appendChild(headerRow);

  const tbody = document.createElement('tbody');
  product.priceTable.forEach((row) => {
    const tr = document.createElement('tr');
    const quantity = document.createElement('th');
    quantity.scope = 'row';
    quantity.textContent = row.quantity;
    const price = document.createElement('td');
    price.textContent = row.price;
    tr.append(quantity, price);
    tbody.appendChild(tr);
  });
  priceTable.append(thead, tbody);

  const note = document.createElement('p');
  note.className = 'shop-note';
  note.textContent = product.salesAvailable === false
    ? 'Precio pendiente de confirmación. Consulta disponibilidad por WhatsApp.'
    : 'Precios por cantidad. Caja es el mejor precio publicado; más volumen se cotiza por WhatsApp.';

  priceWrap.append(priceTable, note);

  const actions = document.createElement('div');
  actions.className = 'shop-actions';

  const whatsapp = document.createElement('a');
  whatsapp.className = 'btn btn-primary shop-cta';
  whatsapp.setAttribute('data-product-whatsapp', product.id);
  whatsapp.href = buildWhatsAppUrl(product.whatsappText);
  whatsapp.target = '_blank';
  whatsapp.rel = 'noopener noreferrer';
  whatsapp.textContent = 'Cotizar por WhatsApp';

  const details = document.createElement('a');
  details.className = 'btn btn-secondary shop-details';
  details.href = getProductUrl(product.id);
  details.textContent = compact ? 'Ver producto y precios' : 'Ver producto';

  actions.append(details, whatsapp);
  content.append(title, badgeRow, quality, stock, bulkPrompt, priceWrap, actions);

  article.append(overlay, media, content);
  return article;
}

function refreshRenderedCatalogCards() {
  document.querySelectorAll('.shop-card[data-product-id]').forEach((card) => {
    const product = PRODUCT_BY_ID.get(card.dataset.productId);
    if (!product) return;

    card.dataset.category = product.category;
    card.dataset.salesAvailable = String(product.salesAvailable !== false);
    const previousSku = card.dataset.productSku || '';
    card.dataset.productSku = product.sku || '';

    const productUrl = getProductUrl(product.id);
    const overlay = card.querySelector('.shop-card-link');
    if (overlay) {
      overlay.href = productUrl;
      overlay.setAttribute('aria-label', `Ver detalles de ${product.name}`);
    }

    const image = card.querySelector('.shop-media img');
    if (image) {
      const imageSource = buildAssetUrl(product.cardImage || product.mainImage || PLACEHOLDER_IMAGE);
      image.alt = product.mediaPending ? PENDING_PRODUCT_MEDIA_TEXT : product.name;
      const currentSource = image.dataset.performanceSrc || image.getAttribute('src');
      if (currentSource !== imageSource) {
        if (image.dataset.performanceSrc) image.dataset.performanceSrc = imageSource;
        else image.src = imageSource;
      }
    }

    const title = card.querySelector('.shop-content h3');
    const productIdentityChanged = previousSku !== (product.sku || '')
      || title?.textContent !== product.name;
    if (title) title.textContent = product.name;
    const priceTable = card.querySelector('.price-table');
    if (priceTable) priceTable.setAttribute('aria-label', `Precios por cantidad de ${product.name}`);
    const quality = card.querySelector('.shop-quality');
    if (quality) quality.textContent = product.quality;
    const stock = card.querySelector('.stock-badge');
    if (stock) {
      stock.className = `stock-badge stock-${stockClassName(product.stockStatus)}`;
      stock.textContent = product.stockLabel || 'Consultar inventario';
    }

    const tableBody = card.querySelector('.price-table tbody');
    if (tableBody) {
      const currentRows = Array.from(tableBody.rows, (row) => (
        [row.cells[0]?.textContent || '', row.cells[1]?.textContent || '']
      ));
      const desiredRows = product.priceTable.map((row) => [row.quantity, row.price]);
      if (JSON.stringify(currentRows) !== JSON.stringify(desiredRows)) {
        tableBody.innerHTML = '';
        product.priceTable.forEach((row) => {
          const tr = document.createElement('tr');
          const quantity = document.createElement('th');
          quantity.scope = 'row';
          quantity.textContent = row.quantity;
          const price = document.createElement('td');
          price.textContent = row.price;
          tr.append(quantity, price);
          tableBody.appendChild(tr);
        });
      }
    }

    const note = card.querySelector('.shop-note');
    if (note) {
      note.textContent = product.salesAvailable === false
        ? 'Precio pendiente de confirmación. Consulta disponibilidad por WhatsApp.'
        : 'Precios por cantidad. Caja es el mejor precio publicado; más volumen se cotiza por WhatsApp.';
    }
    const details = card.querySelector('.shop-details');
    if (details) details.href = productUrl;
    const whatsapp = card.querySelector('.shop-cta');
    if (whatsapp && productIdentityChanged) whatsapp.href = buildWhatsAppUrl(product.whatsappText);
  });
}

function getRelatedProducts(product, limit = 3) {
  const sameCategory = PRODUCTS.filter((item) => item.category === product.category && item.id !== product.id);
  const fallback = PRODUCTS.filter((item) => item.id !== product.id && item.category !== product.category);
  return [...sameCategory, ...fallback].slice(0, limit);
}

function createZoomModal() {
  let modal = document.querySelector('[data-detail-zoom-modal]');
  if (modal) return modal;

  modal = document.createElement('div');
  modal.className = 'detail-zoom-modal';
  modal.hidden = true;
  modal.setAttribute('data-detail-zoom-modal', '');
  modal.innerHTML = `
    <div class="detail-zoom-frame" role="dialog" aria-modal="true" aria-label="Vista ampliada de imagen">
      <button type="button" class="detail-zoom-close" aria-label="Cerrar ampliación">×</button>
      <img alt="" />
    </div>
  `;

  const frame = modal.querySelector('img');
  const closeButton = modal.querySelector('.detail-zoom-close');

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = '';
    frame.src = '';
    frame.alt = '';
  };

  closeButton.addEventListener('click', closeModal);
  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeModal();
  });

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modal.hidden) {
      closeModal();
    }
  });

  modal._open = (src, alt) => {
    frame.src = src;
    frame.alt = alt || '';
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  };
  modal._close = closeModal;

  document.body.appendChild(modal);
  return modal;
}

function attachZoom(imageEl, src, alt) {
  if (!imageEl) return;
  imageEl.tabIndex = 0;
  imageEl.setAttribute('role', 'button');
  imageEl.setAttribute('aria-label', `Ampliar imagen de ${alt}`);
  imageEl.addEventListener('click', () => {
    createZoomModal()._open(src, alt);
  });
  imageEl.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      createZoomModal()._open(src, alt);
    }
  });
}

function normalizeCatalogSearchText(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[-_/]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function buildCatalogSearchIndex(parts) {
  const source = Array.isArray(parts) ? parts.filter(Boolean).join(' ') : String(parts || '');
  const normalized = normalizeCatalogSearchText(source);
  const compact = normalized.replace(/\s+/g, '');
  return `${normalized} ${compact}`.trim();
}

function buildCatalogSearchText(product, meta) {
  return buildCatalogSearchIndex([
    product.id,
    product.sku,
    product.name,
    product.model,
    product.brand,
    product.category,
    product.quality,
    product.description,
    meta?.title,
    meta?.subtitle,
  ].filter(Boolean).join(' '));
}

function renderCatalogPage() {
  const sectionsRoot = document.querySelector('[data-product-sections]');
  const priceNote = document.querySelector('[data-price-note]');
  if (!sectionsRoot) return;

  const siteQuery = String(new URLSearchParams(window.location.search).get('q') || '').trim().slice(0, 120);
  const siteSearchInput = document.querySelector('[data-site-catalog-search-input]');
  const siteSearchStatus = document.querySelector('[data-site-catalog-status]');
  const siteSearchEmpty = document.querySelector('[data-site-catalog-empty]');
  if (siteSearchInput) siteSearchInput.value = siteQuery;

  if (priceNote) {
    priceNote.textContent = 'Precios por cantidad en MXN. Consulta disponibilidad por WhatsApp para confirmar tu pedido.';
  }

  function createCatalogFeatureCard(card, group) {
    const article = document.createElement('article');
    article.className = 'shop-card catalog-feature-card';
    const searchIndex = buildCatalogSearchIndex([
      card.title,
      card.eyebrow,
      card.text,
      card.cta,
      card.searchText,
    ].filter(Boolean).join(' '));
    article.dataset.siteSearchItem = 'true';
    article.dataset.siteSearch = searchIndex;
    if (card.filterId || group.controls) {
      article.dataset.catalogFeature = 'true';
      article.dataset.catalogFilter = card.filterId || '';
      article.dataset.catalogSearch = searchIndex;
    }
    if (card.filterId) {
      article.dataset.pantallasFeature = 'true';
      article.dataset.pantallasFilter = card.filterId;
      article.dataset.pantallasSearch = searchIndex;
    }

    const link = document.createElement('a');
    link.className = 'shop-card-link';
    link.href = card.href;
    link.setAttribute('aria-label', card.cta || card.title);
    if (card.external) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }

    const media = document.createElement('div');
    media.className = 'shop-media';

    const image = document.createElement('img');
    image.src = buildAssetUrl(card.image || PLACEHOLDER_IMAGE);
    image.alt = card.title;
    image.loading = 'lazy';
    image.decoding = 'async';

    const brand = document.createElement('span');
    brand.className = 'shop-brand';
    brand.textContent = card.eyebrow || 'HAODE';

    media.append(image, brand);

    const content = document.createElement('div');
    content.className = 'shop-content';

    const title = document.createElement('h3');
    title.textContent = card.title;

    const text = document.createElement('p');
    text.className = 'shop-quality';
    text.textContent = card.text;

    const badgeRow = document.createElement('div');
    badgeRow.className = 'shop-badge-row';
    ['Fábrica directa', 'WhatsApp privado', 'Mayoreo'].forEach((label) => {
      const badge = document.createElement('span');
      badge.textContent = label;
      badgeRow.appendChild(badge);
    });

    const bulkPrompt = document.createElement('div');
    bulkPrompt.className = 'shop-b2b-strip';
    const bulkTitle = document.createElement('strong');
    bulkTitle.textContent = 'Cotización directa';
    const bulkText = document.createElement('span');
    bulkText.textContent = 'Envía modelo exacto y cantidad para confirmar precio final.';
    bulkPrompt.append(bulkTitle, bulkText);

    const actions = document.createElement('div');
    actions.className = 'shop-actions';

    const cta = document.createElement('a');
    cta.className = 'btn btn-secondary shop-details';
    cta.href = card.href;
    cta.textContent = card.cta || 'Ver productos';
    if (card.external) {
      cta.target = '_blank';
      cta.rel = 'noopener noreferrer';
    }

    actions.appendChild(cta);
    content.append(title, badgeRow, text, bulkPrompt, actions);
    article.append(link, media, content);
    return article;
  }

  function createCatalogControls(group) {
    const controls = document.createElement('div');
    controls.className = 'pantallas-tools';
    controls.dataset.catalogTools = group.id;

    const searchWrap = document.createElement('label');
    searchWrap.className = 'pantallas-search';

    const searchLabel = document.createElement('span');
    searchLabel.textContent = group.controls.label;

    const input = document.createElement('input');
    input.type = 'search';
    input.autocomplete = 'off';
    input.placeholder = group.controls.placeholder;
    input.dataset.catalogSearchInput = group.id;

    searchWrap.append(searchLabel, input);

    const chips = document.createElement('div');
    chips.className = 'pantallas-filter-chips';
    chips.setAttribute('aria-label', `Filtrar ${group.title}`);

    group.controls.filters.forEach((filter, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = `filter-chip${index === 0 ? ' is-active' : ''}`;
      button.textContent = filter.label;
      button.dataset.catalogFilterButton = filter.id;
      if (index === 0) button.setAttribute('aria-pressed', 'true');
      chips.appendChild(button);
    });

    const result = document.createElement('p');
    result.className = 'pantallas-result-count';
    result.dataset.catalogResultCount = group.id;
    result.textContent = group.title;

    controls.append(searchWrap, chips, result);
    return controls;
  }

  function createPantallasControls() {
    const controls = document.createElement('div');
    controls.className = 'pantallas-tools';
    controls.setAttribute('data-pantallas-tools', '');

    const searchWrap = document.createElement('label');
    searchWrap.className = 'pantallas-search';

    const searchLabel = document.createElement('span');
    searchLabel.textContent = 'Buscar pantalla';

    const input = document.createElement('input');
    input.type = 'search';
    input.autocomplete = 'off';
    input.placeholder = 'Buscar modelo: iPhone 11, 12 Pro, S22 Ultra, A54, Note 20, Fold, Flip...';
    input.setAttribute('data-pantallas-search-input', '');

    searchWrap.append(searchLabel, input);

    const chips = document.createElement('div');
    chips.className = 'pantallas-filter-chips';
    chips.setAttribute('aria-label', 'Filtrar por tipo de pantalla');

    PANTALLAS_FILTERS.forEach((filter, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = `filter-chip${index === 0 ? ' is-active' : ''}`;
      button.textContent = filter.label;
      button.dataset.pantallasFilterButton = filter.id;
      if (index === 0) button.setAttribute('aria-pressed', 'true');
      chips.appendChild(button);
    });

    const result = document.createElement('p');
    result.className = 'pantallas-result-count';
    result.setAttribute('data-pantallas-result-count', '');
    result.textContent = 'Todas las pantallas';

    controls.append(searchWrap, chips, result);
    return controls;
  }

  function createCatalogEmptyCard(empty) {
    const article = document.createElement('article');
    article.className = 'catalog-empty-card';

    const title = document.createElement('h3');
    title.dataset.catalogEmptyTitle = '';
    title.textContent = empty.title;

    const text = document.createElement('p');
    text.dataset.catalogEmptyText = '';
    text.textContent = empty.text;

    const link = document.createElement('a');
    link.className = 'btn btn-primary';
    link.dataset.catalogEmptyWhatsapp = '';
    link.href = empty.href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = empty.cta;

    article.append(title, text, link);
    return article;
  }

  function updateCatalogEmptyCard(article, query, label) {
    if (!article) return;
    const cleanQuery = String(query || '').trim();
    const title = article.querySelector('[data-catalog-empty-title]');
    const text = article.querySelector('[data-catalog-empty-text]');
    const link = article.querySelector('[data-catalog-empty-whatsapp]');
    if (title) {
      title.textContent = cleanQuery ? `No encontramos "${cleanQuery}".` : 'No encontramos resultados visibles.';
    }
    if (text) {
      text.textContent = 'Envía el modelo exacto o una lista grande por WhatsApp. Un asesor confirma stock en México, calidad y precio por cantidad.';
    }
    if (link) {
      link.href = buildWhatsAppUrl(buildMissingSearchCotizacionText(cleanQuery, label));
      link.textContent = cleanQuery ? 'Enviar búsqueda por WhatsApp' : 'Enviar lista por WhatsApp';
    }
  }

  function createPantallasEmptyCard() {
    const article = createCatalogEmptyCard({
      title: 'No encontramos ese modelo en Pantallas.',
      text: 'Escríbenos por WhatsApp y te confirmamos disponibilidad.',
      cta: 'Cotizar por WhatsApp',
      href: buildWhatsAppUrl(buildMissingModelCotizacionText()),
    });
    article.classList.add('pantallas-empty-state');
    article.hidden = true;
    article.setAttribute('data-pantallas-empty', '');
    return article;
  }

  function createCatalogSearchEmptyCard(group) {
    const article = createCatalogEmptyCard(group.controls.empty);
    article.classList.add('pantallas-empty-state');
    article.hidden = true;
    article.dataset.catalogEmpty = group.id;
    return article;
  }

  function getFundasMicasFilterTags(product) {
    const search = normalizeCatalogSearchText([
      product.name,
      product.model,
      product.category,
      product.quality,
      product.description,
    ].join(' '));
    const tags = new Set([product.category]);
    if (search.includes('aluminio')) tags.add('aluminio');
    if (search.includes('17 pro max')) tags.add('estilo-iphone-17-pro-max');
    if (search.includes('privacidad') || search.includes('privacy')) tags.add('privacy');
    if (search.includes('matte') || search.includes('mate')) tags.add('matte');
    if (search.includes('hd')) tags.add('hd');
    return Array.from(tags).join(' ');
  }

  function getProductosAiFilterTags(product) {
    const tags = new Set([product.category]);
    if (product.category === 'gafas-ai') tags.add('gafas-ai');
    if (product.category === 'camaras-inteligentes') tags.add('camaras-inteligentes');
    return Array.from(tags).join(' ');
  }

  function getCatalogFilterTags(product, groupId) {
    if (groupId === 'fundas-micas') return getFundasMicasFilterTags(product);
    if (groupId === 'productos-ai') return getProductosAiFilterTags(product);
    return product.category;
  }

  function getCatalogInitialVisibleLimit() {
    return window.matchMedia('(max-width: 720px)').matches ? 4 : 8;
  }

  function setCatalogElementVisible(element, isVisible) {
    if (!element) return;
    element.hidden = !isVisible;
    element.style.display = isVisible ? '' : 'none';
    element.setAttribute('aria-hidden', String(!isVisible));
  }

  function applyCategoryDisclosure(block, matchingCards, forceShowAll = false) {
    const reveal = block.querySelector('[data-catalog-reveal]');
    const limit = getCatalogInitialVisibleLimit();
    const isExpanded = block.dataset.catalogExpanded === 'true';
    const showAll = forceShowAll || isExpanded || matchingCards.length <= limit;

    matchingCards.forEach((card, index) => {
      setCatalogElementVisible(card, showAll || index < limit);
    });

    const hiddenCount = showAll ? 0 : Math.max(0, matchingCards.length - limit);
    if (reveal) {
      reveal.textContent = hiddenCount ? `Mostrar ${hiddenCount} modelos más` : 'Todos los modelos visibles';
      setCatalogElementVisible(reveal, hiddenCount > 0);
    }
  }

  function renderCategoryBlock(category, products, groupId = '') {
    const meta = CATEGORY_META[category];
    if (!meta || !products.length) return null;

    const block = document.createElement('section');
    block.className = 'catalog-category-block';
    block.id = category === groupId ? `${category}-productos` : category;
    block.dataset.category = category;

    const titleWrap = document.createElement('div');
    titleWrap.className = 'catalog-category-head';
    const kicker = document.createElement('p');
    kicker.className = 'section-kicker';
    kicker.textContent = meta.brand;
    const heading = document.createElement('h2');
    heading.textContent = meta.title;
    const subtitle = document.createElement('p');
    subtitle.className = 'catalog-section-subtitle';
    subtitle.textContent = meta.subtitle;
    titleWrap.append(kicker, heading, subtitle);

    const count = document.createElement('p');
    count.className = 'catalog-count';
    count.textContent = `${products.length} modelos`;

    const grid = document.createElement('div');
    grid.className = 'product-page-grid shop-grid';
    grid.id = `catalog-grid-${groupId || 'general'}-${category}`;

    const initialLimit = getCatalogInitialVisibleLimit();

    products.forEach((product, index) => {
      const productCard = createProductCard(product, { deferMedia: index >= initialLimit, compact: true });
      const filterTags = getCatalogFilterTags(product, groupId);
      const searchIndex = buildCatalogSearchIndex([
        buildCatalogSearchText(product, meta),
        filterTags,
      ]);
      productCard.dataset.siteSearchItem = 'true';
      productCard.dataset.siteSearch = searchIndex;
      productCard.dataset.catalogCard = 'true';
      productCard.dataset.catalogFilter = category;
      productCard.dataset.catalogTags = filterTags;
      productCard.dataset.catalogSearch = searchIndex;
      productCard.dataset.pantallasCard = 'true';
      productCard.dataset.pantallasFilter = category;
      productCard.dataset.pantallasSearch = buildCatalogSearchText(product, meta);
      grid.appendChild(productCard);
    });

    const reveal = document.createElement('button');
    reveal.type = 'button';
    reveal.className = 'catalog-reveal';
    reveal.dataset.catalogReveal = category;
    reveal.setAttribute('aria-controls', grid.id);
    reveal.addEventListener('click', () => {
      block.dataset.catalogExpanded = 'true';
      const matchingCards = Array.from(block.querySelectorAll('[data-catalog-card]'))
        .filter((card) => card.dataset.catalogMatches !== 'false');
      applyCategoryDisclosure(block, matchingCards, true);
    });

    block.append(titleWrap, count, grid, reveal);
    applyCategoryDisclosure(block, Array.from(grid.querySelectorAll('[data-catalog-card]')));
    return block;
  }

  function renderCatalogGroup(group) {
    const section = document.createElement('section');
    section.className = 'catalog-section';
    section.id = group.id;
    section.dataset.catalogGroup = group.id;

    const head = document.createElement('div');
    head.className = 'catalog-section-head';

    const titleWrap = document.createElement('div');
    const kicker = document.createElement('p');
    kicker.className = 'section-kicker';
    kicker.textContent = group.kicker;
    const heading = document.createElement('h2');
    heading.textContent = group.title;
    const subtitle = document.createElement('p');
    subtitle.className = 'catalog-section-subtitle';
    subtitle.textContent = group.subtitle;
    titleWrap.append(kicker, heading, subtitle);

    const count = document.createElement('p');
    count.className = 'catalog-count';
    const productCount = group.categories.reduce((sum, category) => sum + PRODUCTS.filter((product) => product.category === category).length, 0);
    count.textContent = productCount ? `${productCount} modelos` : 'Cotización directa';

    head.append(titleWrap, count);
    section.appendChild(head);

    if (group.id === 'pantallas') {
      section.appendChild(createPantallasControls());
    } else if (group.controls) {
      section.appendChild(createCatalogControls(group));
    }

    group.categories.forEach((categorySlug) => {
      const block = renderCategoryBlock(categorySlug, PRODUCTS.filter((product) => product.category === categorySlug), group.id);
      if (block) section.appendChild(block);
    });

    if (Array.isArray(group.featureCards) && group.featureCards.length) {
      const featureGrid = document.createElement('div');
      featureGrid.className = 'product-page-grid shop-grid catalog-feature-grid';
      if (group.id === 'pantallas') {
        featureGrid.dataset.pantallasFeatureGrid = 'true';
      }
      if (group.controls) {
        featureGrid.dataset.catalogFeatureGrid = group.id;
      }
      group.featureCards.forEach((card) => featureGrid.appendChild(createCatalogFeatureCard(card, group)));
      section.appendChild(featureGrid);
    }

    if (group.empty) {
      section.appendChild(createCatalogEmptyCard(group.empty));
    }

    if (group.id === 'pantallas') {
      section.appendChild(createPantallasEmptyCard());
      attachPantallasFilters(section);
    } else if (group.controls) {
      section.appendChild(createCatalogSearchEmptyCard(group));
      attachCatalogFilters(section, group);
    }

    sectionsRoot.appendChild(section);
  }

  function attachCatalogFilters(section, group) {
    const searchInput = section.querySelector('[data-catalog-search-input]');
    const buttons = Array.from(section.querySelectorAll('[data-catalog-filter-button]'));
    const resultCount = section.querySelector('[data-catalog-result-count]');
    const sectionCount = section.querySelector('.catalog-section-head .catalog-count');
    const emptyState = section.querySelector('[data-catalog-empty]');
    const state = {
      activeType: 'all',
      query: '',
    };

    const matchesActiveFilter = (element) => {
      if (state.activeType === 'all') return true;
      const tags = `${element.dataset.catalogFilter || ''} ${element.dataset.catalogTags || ''}`.split(/\s+/).filter(Boolean);
      return tags.includes(state.activeType);
    };

    const matchesSearch = (element) => {
      if (!state.query) return true;
      const compactQuery = state.query.replace(/\s+/g, '');
      const searchText = element.dataset.catalogSearch || '';
      return searchText.includes(state.query) || searchText.includes(compactQuery);
    };

    const applyFilter = () => {
      state.query = normalizeCatalogSearchText(searchInput?.value || '');
      let visibleResults = 0;

      section.querySelectorAll('.catalog-category-block').forEach((block) => {
        let visibleInBlock = 0;
        const matchingCards = [];
        block.querySelectorAll('[data-catalog-card]').forEach((card) => {
          const isVisible = matchesActiveFilter(card) && matchesSearch(card);
          card.dataset.catalogMatches = String(isVisible);
          if (isVisible) {
            matchingCards.push(card);
            visibleInBlock += 1;
            visibleResults += 1;
          } else {
            setCatalogElementVisible(card, false);
          }
        });
        applyCategoryDisclosure(block, matchingCards, state.activeType !== 'all' || Boolean(state.query));
        setCatalogElementVisible(block, visibleInBlock > 0);
        const blockCount = block.querySelector('.catalog-count');
        if (blockCount) blockCount.textContent = visibleInBlock ? `${visibleInBlock} modelos` : 'Sin resultados';
      });

      let visibleFeatures = 0;
      section.querySelectorAll('[data-catalog-feature]').forEach((card) => {
        const isVisible = matchesActiveFilter(card) && matchesSearch(card);
        setCatalogElementVisible(card, isVisible);
        if (isVisible) {
          visibleFeatures += 1;
          visibleResults += 1;
        }
      });

      setCatalogElementVisible(section.querySelector('[data-catalog-feature-grid]'), visibleFeatures > 0);
      const showEmpty = visibleResults === 0 && (Boolean(state.query) || state.activeType !== 'all');
      if (showEmpty) updateCatalogEmptyCard(emptyState, searchInput?.value || '', group.title);
      setCatalogElementVisible(emptyState, showEmpty);
      if (resultCount) {
        const filterLabel = group.controls.filters.find((filter) => filter.id === state.activeType)?.label || group.title;
        const suffix = state.query ? ` para "${searchInput.value.trim()}"` : '';
        resultCount.textContent = `${visibleResults} resultados en ${filterLabel}${suffix}`;
      }
      if (sectionCount) {
        sectionCount.textContent = visibleResults ? `${visibleResults} resultados` : 'Cotización directa';
      }
      section.dataset.catalogVisibleResults = String(visibleResults);
    };

    buttons.forEach((button) => {
      button.addEventListener('click', () => {
        state.activeType = button.dataset.catalogFilterButton || 'all';
        buttons.forEach((item) => {
          const isActive = item === button;
          item.classList.toggle('is-active', isActive);
          item.setAttribute('aria-pressed', String(isActive));
        });
        applyFilter();
      });
    });

    searchInput?.addEventListener('input', applyFilter);
    if (searchInput && siteQuery) searchInput.value = siteQuery;
    applyFilter();
  }

  function attachPantallasFilters(section) {
    const searchInput = section.querySelector('[data-pantallas-search-input]');
    const buttons = Array.from(section.querySelectorAll('[data-pantallas-filter-button]'));
    const resultCount = section.querySelector('[data-pantallas-result-count]');
    const sectionCount = section.querySelector('.catalog-section-head .catalog-count');
    const emptyState = section.querySelector('[data-pantallas-empty]');
    const pantallasState = {
      activeType: 'all',
      query: '',
    };

    const applyFilter = () => {
      pantallasState.query = normalizeCatalogSearchText(searchInput?.value || '');
      const compactQuery = pantallasState.query.replace(/\s+/g, '');
      let visibleResults = 0;
      let visibleProducts = 0;

      section.querySelectorAll('.catalog-category-block').forEach((block) => {
        let visibleInBlock = 0;
        const matchingCards = [];
        block.querySelectorAll('[data-pantallas-card]').forEach((card) => {
          const matchesFilter = pantallasState.activeType === 'all' || card.dataset.pantallasFilter === pantallasState.activeType;
          const searchText = card.dataset.pantallasSearch || '';
          const matchesQuery = !pantallasState.query || searchText.includes(pantallasState.query) || searchText.includes(compactQuery);
          const isVisible = matchesFilter && matchesQuery;
          card.dataset.catalogMatches = String(isVisible);
          if (isVisible) {
            matchingCards.push(card);
            visibleInBlock += 1;
            visibleResults += 1;
            visibleProducts += 1;
          } else {
            setCatalogElementVisible(card, false);
          }
        });
        applyCategoryDisclosure(
          block,
          matchingCards,
          pantallasState.activeType !== 'all' || Boolean(pantallasState.query),
        );
        setCatalogElementVisible(block, visibleInBlock > 0);
        const blockCount = block.querySelector('.catalog-count');
        if (blockCount) blockCount.textContent = visibleInBlock ? `${visibleInBlock} modelos` : 'Sin resultados';
      });

      let visibleFeatures = 0;
      section.querySelectorAll('[data-pantallas-feature]').forEach((card) => {
        const matchesFilter = pantallasState.activeType === 'all' || card.dataset.pantallasFilter === pantallasState.activeType;
        const searchText = card.dataset.pantallasSearch || '';
        const matchesQuery = !pantallasState.query || searchText.includes(pantallasState.query) || searchText.includes(compactQuery);
        const isVisible = matchesFilter && matchesQuery;
        setCatalogElementVisible(card, isVisible);
        if (isVisible) {
          visibleFeatures += 1;
          visibleResults += 1;
          visibleProducts += 1;
        }
      });

      setCatalogElementVisible(section.querySelector('[data-pantallas-feature-grid]'), visibleFeatures > 0);
      const showEmpty = visibleResults === 0 && (Boolean(pantallasState.query) || pantallasState.activeType !== 'all');
      if (showEmpty) updateCatalogEmptyCard(emptyState, searchInput?.value || '', 'Pantallas');
      setCatalogElementVisible(emptyState, showEmpty);
      if (resultCount) {
        const filterLabel = PANTALLAS_FILTERS.find((filter) => filter.id === pantallasState.activeType)?.label || 'Pantallas';
        const suffix = pantallasState.query ? ` para "${searchInput.value.trim()}"` : '';
        resultCount.textContent = `${visibleResults} resultados en ${filterLabel}${suffix}`;
      }
      if (sectionCount) {
        sectionCount.textContent = visibleProducts ? `${visibleProducts} modelos` : 'Cotización directa';
      }
      section.dataset.catalogVisibleResults = String(visibleResults);
    };

    buttons.forEach((button) => {
      button.addEventListener('click', () => {
        pantallasState.activeType = button.dataset.pantallasFilterButton || 'all';
        buttons.forEach((item) => {
          const isActive = item === button;
          item.classList.toggle('is-active', isActive);
          item.setAttribute('aria-pressed', String(isActive));
        });
        applyFilter();
      });
    });

    searchInput?.addEventListener('input', applyFilter);
    if (searchInput && siteQuery) searchInput.value = siteQuery;
    applyFilter();
  }

  sectionsRoot.innerHTML = '';
  CATALOG_GROUPS.forEach(renderCatalogGroup);

  let siteResultCount = 0;
  sectionsRoot.querySelectorAll('[data-catalog-group]').forEach((section) => {
    const visibleResults = Number(section.dataset.catalogVisibleResults || 0);
    siteResultCount += visibleResults;
    section.hidden = Boolean(siteQuery) && visibleResults === 0;
    section.style.display = section.hidden ? 'none' : '';
    section.setAttribute('aria-hidden', String(section.hidden));
  });

  if (siteSearchStatus) {
    siteSearchStatus.textContent = siteQuery
      ? `${siteResultCount} resultados para "${siteQuery}" en el catálogo oficial.`
      : 'Busca en el catálogo oficial sin salir del sitio web.';
  }
  if (siteSearchEmpty) {
    siteSearchEmpty.hidden = !siteQuery || siteResultCount > 0;
    siteSearchEmpty.style.display = siteSearchEmpty.hidden ? 'none' : '';
    const title = siteSearchEmpty.querySelector('[data-site-catalog-empty-title]');
    const whatsapp = siteSearchEmpty.querySelector('[data-site-catalog-empty-whatsapp]');
    if (title && siteQuery) title.textContent = `No encontramos "${siteQuery}".`;
    if (whatsapp && siteQuery) whatsapp.href = buildWhatsAppUrl(buildMissingSearchCotizacionText(siteQuery, 'Catálogo web'));
  }

  document.querySelectorAll('[data-catalog-group-count]').forEach((el) => {
    const group = CATALOG_GROUPS.find((item) => item.id === el.dataset.catalogGroupCount);
    if (!group) return;
    const count = group.categories.reduce((sum, category) => sum + PRODUCTS.filter((product) => product.category === category).length, 0);
    el.textContent = count ? `${count} modelos` : 'Cotización';
  });
}

function syncDetailMobilePreview(page, { imageSrc, title, mediaPending = false }) {
  const topCopy = page.querySelector('.detail-top > div');
  if (!topCopy) return;

  let preview = page.querySelector('[data-detail-mobile-preview]');
  if (!preview) {
    preview = document.createElement('div');
    preview.className = 'detail-mobile-product-preview';
    preview.setAttribute('data-detail-mobile-preview', '');

    const image = document.createElement('img');
    image.loading = 'eager';
    image.decoding = 'async';

    const copy = document.createElement('div');
    const strong = document.createElement('strong');
    const small = document.createElement('small');
    small.textContent = 'Confirma stock en México y precio por cantidad por WhatsApp.';
    copy.append(strong, small);
    preview.append(image, copy);

    const subtitle = topCopy.querySelector('[data-detail-subtitle]');
    if (subtitle) subtitle.insertAdjacentElement('afterend', preview);
    else topCopy.prepend(preview);
  }

  const image = preview.querySelector('img');
  if (image && imageSrc) {
    image.alt = mediaPending ? PENDING_PRODUCT_MEDIA_TEXT : title ? `Imagen de ${title}` : 'Imagen del producto HAODE';
    const currentSrc = image.currentSrc || image.getAttribute('src') || '';
    const hasLoadedLocalImage = currentSrc && !isErpHostedAsset(currentSrc) && image.complete && image.naturalWidth > 0;
    if (!(hasLoadedLocalImage && isErpHostedAsset(imageSrc))) {
      image.src = imageSrc;
    }
    image.onerror = () => {
      const fallback = buildAssetUrl(PLACEHOLDER_IMAGE);
      if (image.src !== fallback) image.src = fallback;
    };
  }

  const strong = preview.querySelector('strong');
  if (strong) strong.textContent = mediaPending ? PENDING_PRODUCT_MEDIA_TEXT : 'Foto del producto';
}

function isErpHostedAsset(src) {
  try {
    return new URL(src, window.location.origin).hostname === 'erp.haode.com.mx';
  } catch {
    return false;
  }
}

function productMediaDirectory(src) {
  const value = String(src || '').trim();
  if (!value || isErpHostedAsset(value) || value.includes('/placeholder.svg')) return '';
  try {
    const pathname = new URL(value, window.location.origin).pathname
      .replace(/^\/+/, '')
      .replace(/\/+$/, '');
    return pathname.slice(0, pathname.lastIndexOf('/'));
  } catch {
    return '';
  }
}

function hasExactProductMediaDirectory(src) {
  const value = String(src || '').trim();
  if (!productMediaDirectory(value)) return false;
  try {
    const filename = new URL(value, window.location.origin).pathname.split('/').pop() || '';
    return /^(?:fhd-)?main(?:\.display)?\.[a-z0-9]+$/i.test(filename);
  } catch {
    return false;
  }
}

class ProductMediaGallery {
  constructor(page, product) {
    this.page = page;
    this.product = product;
    this.visual = page.querySelector('.detail-visual');
    this.mainImage = page.querySelector('[data-detail-main-image]');
    this.gallery = page.querySelector('[data-detail-gallery]');
    this.videos = page.querySelector('[data-detail-videos]');
    this.galleryWrap = this.gallery?.closest('.detail-gallery-wrap');
    this.videoWrap = this.videos?.closest('.detail-video-wrap');
    this.identity = {
      sku: product.sku || product.id || '',
      model: product.model || product.name || '',
      quality: product.quality || '',
    };
    this.productDirectory = productMediaDirectory(product.originalMainImage || product.mainImage);
    this.hasExactProductDirectory = hasExactProductMediaDirectory(product.originalMainImage || product.mainImage);
    this.primaryImage = product.originalMainImage || product.mainImage || PLACEHOLDER_IMAGE;
    this.posterImage = product.mainImage || this.primaryImage;
  }

  matchesProduct(src) {
    const directory = productMediaDirectory(src);
    return Boolean(this.hasExactProductDirectory && this.productDirectory && directory === this.productDirectory);
  }

  stampIdentity(element, kind) {
    element.dataset.productMediaKind = kind;
    element.dataset.mediaSku = this.identity.sku;
    element.dataset.mediaModel = this.identity.model;
    element.dataset.mediaQuality = this.identity.quality;
  }

  setSectionVisibility(wrapper, visible) {
    if (!wrapper) return;
    wrapper.hidden = !visible;
    wrapper.setAttribute('aria-hidden', String(!visible));
  }

  mediaTitle(kind) {
    if (this.product.mediaPending) return PENDING_PRODUCT_MEDIA_TEXT;
    const model = String(this.product.model || this.product.name || '').trim();
    const quality = String(this.product.quality || '').trim();
    if (kind === 'video') return `Prueba real — ${[model, quality].filter(Boolean).join(' ')}`;
    return `Foto real — ${model}`;
  }

  ensureUnifiedStage() {
    if (!this.visual || !this.mainImage) return;
    let stage = this.visual.querySelector('[data-detail-media-stage]');
    if (!stage) {
      stage = document.createElement('div');
      stage.className = 'detail-media-stage';
      stage.dataset.detailMediaStage = '';
      this.mainImage.before(stage);
      stage.appendChild(this.mainImage);
    }
    this.stage = stage;

    let stageVideo = stage.querySelector('[data-detail-stage-video]');
    if (!stageVideo) {
      stageVideo = document.createElement('video');
      stageVideo.className = 'detail-stage-video';
      stageVideo.dataset.detailStageVideo = '';
      stageVideo.controls = true;
      stageVideo.playsInline = true;
      stageVideo.preload = 'metadata';
      stageVideo.hidden = true;
      stage.appendChild(stageVideo);
    }
    this.stageVideo = stageVideo;
    this.stageVideo.pause();
    this.stageVideo.hidden = true;
    this.stageVideo.removeAttribute('src');
    this.mainImage.hidden = false;
    this.stage.classList.remove('is-video-active');

    stage.querySelector('[data-detail-media-title]')?.remove();
    this.mainImage.classList.add('is-active');
  }

  setActiveThumbnail(active) {
    if (!this.gallery) return;
    this.gallery.querySelectorAll('[data-detail-media-thumb]').forEach((item) => {
      const selected = item === active;
      item.classList.toggle('is-active', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
  }

  showImage(src, alt, thumbnail) {
    if (!this.mainImage || !this.stageVideo) return;
    this.stageVideo.pause();
    this.stageVideo.hidden = true;
    this.stageVideo.removeAttribute('src');
    this.stageVideo.load();
    this.mainImage.hidden = false;
    this.mainImage.classList.add('is-active');
    this.stage?.classList.remove('is-video-active');
    this.mainImage.src = buildAssetUrl(src);
    this.mainImage.alt = alt;
    attachZoom(this.mainImage, new URL(buildAssetUrl(src), `${SITE_ORIGIN}/`).href, alt);
    this.setActiveThumbnail(thumbnail);
  }

  showVideo(src, thumbnail) {
    if (!this.mainImage || !this.stageVideo) return;
    const title = this.mediaTitle('video');
    this.mainImage.hidden = true;
    this.mainImage.classList.remove('is-active');
    this.stage?.classList.add('is-video-active');
    this.stageVideo.hidden = false;
    this.stageVideo.poster = buildAssetUrl(this.posterImage);
    this.stageVideo.setAttribute('aria-label', title);
    this.stageVideo.title = title;
    this.stampIdentity(this.stageVideo, 'video');
    this.stageVideo.src = buildAssetUrl(src);
    this.stageVideo.load();
    this.setActiveThumbnail(thumbnail);
  }

  createImageThumbnail(src, index) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'detail-media-thumb detail-media-thumb--image';
    button.dataset.detailMediaThumb = '';
    button.setAttribute('aria-pressed', 'false');
    this.stampIdentity(button, 'image');

    const image = document.createElement('img');
    const alt = `${this.product.name} foto ${index + 1}`;
    image.alt = alt;
    image.loading = 'lazy';
    image.decoding = 'async';
    const stageSource = index === 0 ? this.posterImage : src;
    // Only use derivatives that are shipped. Zoom and the stage keep the approved full-size asset.
    const hasPreview = /^assets\/products\/iphone-incell\/(?:11\/gallery-0[23]|xr\/gallery-0[123])\.jpg$/.test(stageSource);
    let displaySource = hasPreview ? stageSource.replace(/\.jpg$/, '.thumb.webp') : stageSource;
    image.onerror = () => {
      if (displaySource !== stageSource) {
        displaySource = stageSource;
        image.src = buildAssetUrl(stageSource);
        return;
      }
      button.remove();
      this.updateLayoutState();
    };
    deferProductMedia(image, buildAssetUrl(displaySource));
    button.setAttribute('aria-label', `Mostrar ${alt}`);
    button.addEventListener('click', () => this.showImage(stageSource, alt, button));
    button.appendChild(image);
    return button;
  }

  createVideoThumbnail(src, index, count) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'detail-media-thumb detail-media-thumb--video';
    button.dataset.detailMediaThumb = '';
    button.dataset.mediaSrc = src;
    button.setAttribute('aria-pressed', 'false');
    this.stampIdentity(button, 'video');

    const poster = document.createElement('img');
    poster.alt = '';
    poster.loading = 'lazy';
    poster.decoding = 'async';
    deferProductMedia(poster, buildAssetUrl(this.posterImage));
    const badge = document.createElement('span');
    badge.className = 'detail-media-play';
    badge.setAttribute('aria-hidden', 'true');
    badge.textContent = '▶';
    const label = document.createElement('span');
    label.className = 'detail-media-thumb-label';
    label.textContent = count > 1 ? `Video ${index + 1}` : 'Video';
    button.setAttribute('aria-label', `${this.mediaTitle('video')}${count > 1 ? `, video ${index + 1}` : ''}`);
    button.addEventListener('click', () => this.showVideo(src, button));
    button.append(poster, badge, label);
    return button;
  }

  renderGallery() {
    if (!this.gallery) return 0;
    this.gallery.replaceChildren();
    this.ensureUnifiedStage();
    const images = [...new Set([this.primaryImage, ...(this.product.galleryImages || [])]
      .filter((src) => this.matchesProduct(src)))].slice(0, 5);
    images.forEach((src, index) => this.gallery.appendChild(this.createImageThumbnail(src, index)));
    const heading = this.galleryWrap?.querySelector('h2');
    if (heading) heading.textContent = this.product.mediaPending ? PENDING_PRODUCT_MEDIA_TEXT : 'Fotos y pruebas reales';
    this.setSectionVisibility(this.galleryWrap, !this.product.mediaPending && images.length > 0);
    const first = this.gallery.querySelector('[data-detail-media-thumb]');
    if (first) {
      first.classList.add('is-active');
      first.setAttribute('aria-pressed', 'true');
    }
    return images.length;
  }

  renderVideos() {
    if (!this.videos) return 0;
    this.videos.replaceChildren();
    const videos = [...new Set((this.product.videos || []).filter((src) => this.matchesProduct(src)))];
    videos.forEach((src, index) => this.gallery?.appendChild(this.createVideoThumbnail(src, index, videos.length)));
    this.setSectionVisibility(this.videoWrap, false);
    const imageCount = this.gallery?.querySelectorAll('[data-product-media-kind="image"]').length || 0;
    this.setSectionVisibility(this.galleryWrap, imageCount > 1 || videos.length > 0);
    this.visual?.querySelector('[data-video-jump]')?.remove();
    return videos.length;
  }

  updateLayoutState() {
    if (!this.visual) return;
    const imageCount = this.gallery?.querySelectorAll('[data-product-media-kind="image"]').length || 0;
    const galleryCount = Math.max(0, imageCount - 1);
    const videoCount = this.gallery?.querySelectorAll('[data-product-media-kind="video"]').length || 0;
    this.visual.classList.toggle('has-product-gallery', galleryCount > 0);
    this.visual.classList.toggle('has-product-video', videoCount > 0);
    this.visual.classList.toggle('is-main-media-only', galleryCount === 0 && videoCount === 0);
    this.visual.dataset.mediaSku = this.identity.sku;
    this.visual.dataset.mediaModel = this.identity.model;
    this.visual.dataset.mediaQuality = this.identity.quality;
    this.visual.dataset.galleryCount = String(galleryCount);
    this.visual.dataset.videoCount = String(videoCount);
  }

  render() {
    this.renderGallery();
    this.renderVideos();
    this.updateLayoutState();
  }
}

function renderProductMediaGallery(page, product) {
  const gallery = new ProductMediaGallery(page, product);
  gallery.render();
  return gallery;
}

function buildV3DetailCotizacionText(product, quantity) {
  return [
    'Hola HAODE México, quiero cotizar este producto:',
    `Producto: ${product.name || 'Producto HAODE'}`,
    `Modelo/SKU: ${product.sku || product.id || 'N/A'}`,
    `Calidad / versión: ${product.quality || 'Por confirmar'}`,
    `Página del producto: https://haode.com.mx/producto/${product.id}/`,
    `Cantidad: ${quantity}`,
    'Ciudad:',
    `Origen: ${trafficReference()}.`,
    '¿Me pueden confirmar stock en México, precio por cantidad, garantía local y envío?'
  ].join('\n');
}

function enhanceV3ProductDetail(page, product) {
  if (document.body.dataset.v3Detail !== 'true') return;

  const grid = page.querySelector('.detail-grid');
  const info = grid?.querySelector('.detail-info');
  const top = page.querySelector(':scope > .detail-top');
  const card = info?.querySelector('.detail-card');
  if (!grid || !info || !card) return;

  grid.classList.add('v3-detail-atlas');
  info.classList.add('v3-detail-configurator');
  if (top && top.parentElement === page) info.prepend(top);
  if (page.firstElementChild !== grid) page.prepend(grid);

  let controls = card.querySelector('[data-v3-detail-controls]');
  if (!controls) {
    controls = document.createElement('div');
    controls.className = 'v3-detail-controls';
    controls.setAttribute('data-v3-detail-controls', '');
    controls.innerHTML = `
      <div class="v3-detail-row">
        <span class="v3-num">01</span>
        <div><small>Modelo</small><strong data-v3-detail-model></strong></div>
        <a href="/productos/">Cambiar modelo →</a>
      </div>
      <div class="v3-detail-row v3-detail-row--stack">
        <span class="v3-num">02</span>
        <div><small>Calidad / versión publicada</small><button type="button" class="v3-quality-option" aria-pressed="true" data-v3-detail-quality></button></div>
      </div>
      <div class="v3-detail-row v3-detail-row--stack">
        <span class="v3-num">03</span>
        <div><small>Cantidad</small><div class="v3-quantity" role="group" aria-label="Seleccionar cantidad"><button type="button" data-v3-qty-minus aria-label="Reducir cantidad">−</button><output data-v3-qty>1</output><button type="button" data-v3-qty-plus aria-label="Aumentar cantidad">+</button><button type="button" data-v3-qty-preset="5">5</button><button type="button" data-v3-qty-preset="10">10</button></div></div>
      </div>
      <div class="v3-detail-row v3-detail-row--confirm">
        <span class="v3-num">04</span>
        <div><small>Confirmación</small><p>Disponibilidad, precio y condiciones se revisan antes del pedido.</p></div>
      </div>
      <a class="v3-detail-app" href="/app/">Continuar en APP</a>
      <p class="v3-detail-selection"><span>Tu selección</span><strong data-v3-detail-summary></strong></p>
    `;
    const description = card.querySelector('[data-detail-description]');
    if (description) description.insertAdjacentElement('afterend', controls);
    else card.prepend(controls);
  }

  const model = product.model || product.name;
  const quality = product.quality || 'Por confirmar';
  controls.querySelector('[data-v3-detail-model]').textContent = model;
  controls.querySelector('[data-v3-detail-quality]').textContent = quality;

  let quantity = Math.max(1, Number(controls.dataset.quantity || 1));
  const quantityOutput = controls.querySelector('[data-v3-qty]');
  const summary = controls.querySelector('[data-v3-detail-summary]');
  const update = (nextQuantity) => {
    quantity = Math.max(1, Math.min(999, Number(nextQuantity) || 1));
    controls.dataset.quantity = String(quantity);
    quantityOutput.textContent = String(quantity);
    summary.textContent = `${model} · ${quality} · ${quantity} ${quantity === 1 ? 'pieza' : 'piezas'}`;
    const href = buildWhatsAppUrl(buildV3DetailCotizacionText(product, quantity));
    page.querySelectorAll('[data-detail-whatsapp], [data-detail-panel-whatsapp]').forEach((link) => { link.href = href; });
    const floating = document.querySelector('.floating-cta');
    if (floating) floating.href = href;
  };

  if (controls.dataset.bound !== 'true') {
    controls.dataset.bound = 'true';
    controls.querySelector('[data-v3-qty-minus]').addEventListener('click', () => update(quantity - 1));
    controls.querySelector('[data-v3-qty-plus]').addEventListener('click', () => update(quantity + 1));
    controls.querySelectorAll('[data-v3-qty-preset]').forEach((button) => {
      button.addEventListener('click', () => update(Number(button.dataset.v3QtyPreset)));
    });
  }
  update(quantity);
}


function syncRuntimeProductJsonLd(product) {
  if (!product || !Array.isArray(product.priceTable)) return;
  const pageUrl = buildAbsoluteSiteUrl(`producto/${encodeURIComponent(getPublicProductRouteSlug(product.id))}/`);
  const description = document.querySelector('[data-product-detail] [data-detail-description]')?.textContent?.trim();
  document.querySelectorAll('script[type="application/ld+json"]').forEach((script) => {
    let data;
    try {
      data = JSON.parse(script.textContent || '');
    } catch {
      return;
    }
    const nodes = Array.isArray(data?.['@graph']) ? data['@graph'] : [data];
    const productNode = nodes.find((node) => node?.['@type'] === 'Product');
    if (!productNode) return;
    // M08's UI placeholder is not an approved product photograph.
    if (product.mediaPending || product.id === 'gafas-ai-gafas-ai-m08') delete productNode.image;
    if (description) productNode.description = description;
    productNode.offers = product.priceTable
      .filter((row) => row.price && row.price !== 'Consultar')
      .map((row) => ({
        '@type': 'Offer',
        name: row.quantity,
        url: pageUrl,
        priceCurrency: 'MXN',
        price: String(row.price).replace(/[^0-9.]/g, ''),
      }));
    script.textContent = JSON.stringify(data, null, 2);
  });
}

function refreshV3ProductDetailData() {
  const page = document.querySelector('[data-product-detail]');
  if (!page || document.body.dataset.v3Detail !== 'true') return;

  const params = new URLSearchParams(window.location.search);
  const pathMatch = window.location.pathname.match(/\/producto\/([^/]+)\/?$/);
  const routeSlug = params.get('id') || (pathMatch ? decodeURIComponent(pathMatch[1]) : null);
  const id = routeSlug ? resolveProductIdFromRoute(routeSlug) : null;
  const product = PRODUCT_BY_ID.get(id);
  if (!product) return;

  const setText = (selector, value) => {
    const element = page.querySelector(selector);
    if (element) element.textContent = value;
  };
  if (!document.body.hasAttribute('data-curated-seo')) setText('[data-detail-title]', product.name);
  setText('[data-detail-subtitle]', `${CATEGORY_META[product.category].title} · ${product.stockLabel || 'Consultar inventario'}`);
  setText('[data-detail-brand]', product.brand);
  setText('[data-detail-quality]', product.quality);
  setText('[data-detail-description]', product.description);
  setText('[data-detail-price]', product.lowestPriceText || 'Consultar');

  const tableBody = page.querySelector('[data-detail-price-body]');
  if (tableBody) {
    tableBody.replaceChildren(...product.priceTable.map((row) => {
      const tr = document.createElement('tr');
      const quantity = document.createElement('th');
      quantity.scope = 'row';
      quantity.textContent = row.quantity;
      const price = document.createElement('td');
      price.textContent = row.price;
      tr.append(quantity, price);
      return tr;
    }));
  }
  syncRuntimeProductJsonLd(product);
  renderProductMediaGallery(page, product);
  enhanceV3ProductDetail(page, product);
}

function renderProductDetailPage() {
  const page = document.querySelector('[data-product-detail]');
  if (!page) return;

  const params = new URLSearchParams(window.location.search);
  const pathMatch = window.location.pathname.match(/\/producto\/([^/]+)\/?$/);
  const routeSlug = params.get('id') || (pathMatch ? decodeURIComponent(pathMatch[1]) : null);
  const id = routeSlug ? resolveProductIdFromRoute(routeSlug) : null;
  const product = PRODUCT_BY_ID.get(id);

  const titleEl = page.querySelector('[data-detail-title]');
  const subtitleEl = page.querySelector('[data-detail-subtitle]');
  const brandEl = page.querySelector('[data-detail-brand]');
  const highlightsEl = page.querySelector('[data-detail-highlights]');
  const qualityEl = page.querySelector('[data-detail-quality]');
  const descriptionEl = page.querySelector('[data-detail-description]');
  const mainImageEl = page.querySelector('[data-detail-main-image]');
  const galleryEl = page.querySelector('[data-detail-gallery]');
  const videosEl = page.querySelector('[data-detail-videos]');
  const priceEl = page.querySelector('[data-detail-price]');
  const tableBody = page.querySelector('[data-detail-price-body]');
  const whatsappLink = page.querySelector('[data-detail-whatsapp]');
  const backLink = page.querySelector('[data-detail-back]');
  const warningEl = page.querySelector('.detail-top .catalog-warning');

  if (!product) {
    const existingTitle = titleEl?.textContent?.trim();
    const documentProductTitle = document.title.replace(/\s*\|\s*HAODE México.*$/i, '').trim();
    const existingWhatsapp = whatsappLink?.getAttribute('href') || '';
    if ((existingTitle || documentProductTitle) && /wa\.me/.test(existingWhatsapp)) {
      const fallbackTitle = existingTitle && existingTitle !== 'Producto HAODE México' ? existingTitle : documentProductTitle;
      document.body.classList.add('detail-static-fallback');
      if (titleEl && (!existingTitle || existingTitle === 'Producto HAODE México') && documentProductTitle) {
        titleEl.textContent = documentProductTitle;
      }
      if (warningEl) {
        warningEl.textContent = 'No manejamos pago en línea. Confirma stock en México, precio por cantidad, garantía local y envío por WhatsApp.';
      }
      if (warningEl && !page.querySelector('[data-static-top-whatsapp]')) {
        const topAction = document.createElement('a');
        topAction.className = 'reference-btn reference-btn-whatsapp detail-static-top-whatsapp';
        topAction.setAttribute('data-static-top-whatsapp', '');
        topAction.href = existingWhatsapp;
        topAction.target = '_blank';
        topAction.rel = 'noopener noreferrer';
        topAction.textContent = 'Cotizar modelo por WhatsApp';
        warningEl.insertAdjacentElement('afterend', topAction);
      }
      if (highlightsEl && !highlightsEl.querySelector('strong')) {
        highlightsEl.innerHTML = '';
        [
          ['Stock en México', 'Confirmación por WhatsApp'],
          ['Calidad revisada', 'Para talleres'],
          ['Precio por cantidad', 'Mayoreo privado'],
          ['WhatsApp privado', 'Cotiza modelo exacto'],
        ].forEach(([title, detail]) => {
          const item = document.createElement('span');
          const strong = document.createElement('strong');
          strong.textContent = title;
          const small = document.createElement('small');
          small.textContent = detail;
          item.append(strong, small);
          highlightsEl.appendChild(item);
        });
      }
      syncDetailMobilePreview(page, {
        imageSrc: mainImageEl?.getAttribute('src') || buildAssetUrl(PLACEHOLDER_IMAGE),
        title: fallbackTitle || 'Producto HAODE México',
        mediaPending: PENDING_PRODUCT_MEDIA_IDS.has(id),
      });
      if (!page.querySelector('[data-detail-conversion]')) {
        const conversion = document.createElement('aside');
        conversion.className = 'reference-conversion-panel detail-conversion-panel detail-static-conversion';
        conversion.setAttribute('data-detail-conversion', '');
        conversion.setAttribute('data-reference-conversion', 'product-detail');
        conversion.setAttribute('aria-label', 'Cotización del producto por WhatsApp');

        const visual = document.createElement('div');
        visual.className = 'detail-static-visual';
        const image = document.createElement('img');
        image.src = mainImageEl?.getAttribute('src') || buildAssetUrl(PLACEHOLDER_IMAGE);
        image.alt = fallbackTitle || 'Producto HAODE México';
        image.loading = 'eager';
        image.decoding = 'async';
        const visualBadge = document.createElement('span');
        visualBadge.textContent = 'Stock MX';
        visual.append(image, visualBadge);

        const copy = document.createElement('div');
        const kicker = document.createElement('p');
        kicker.className = 'reference-panel-kicker';
        kicker.textContent = 'Cotización directa';
        const heading = document.createElement('h2');
        heading.textContent = 'Cotiza este modelo por WhatsApp privado';
        const text = document.createElement('p');
        text.textContent = 'Envía modelo exacto, cantidad y ciudad. HAODE confirma stock en México, precio por cantidad, garantía local y envío antes de preparar el pedido.';
        const proof = document.createElement('div');
        proof.className = 'reference-panel-proof';
        ['Fábrica directa', 'Stock en México', 'Precio por cantidad'].forEach((label) => {
          const span = document.createElement('span');
          span.textContent = label;
          proof.appendChild(span);
        });
        copy.append(kicker, heading, text, proof);

        const action = document.createElement('a');
        action.className = 'reference-btn reference-btn-whatsapp';
        action.setAttribute('data-detail-panel-whatsapp', '');
        action.href = existingWhatsapp;
        action.target = '_blank';
        action.rel = 'noopener noreferrer';
        action.textContent = 'Cotizar modelo por WhatsApp';

        conversion.append(visual, copy, action);
        const gridAnchor = page.querySelector('.detail-grid');
        if (gridAnchor) gridAnchor.insertAdjacentElement('beforebegin', conversion);
      }
      return;
    }
    page.innerHTML = `
      <div class="detail-empty">
        <p class="section-kicker">Producto no encontrado</p>
        <h1>No pudimos abrir este producto</h1>
        <p>Regresa al catálogo para elegir otra pantalla HAODE.</p>
        <a class="btn btn-primary" href="${buildSiteUrl('productos/')}">Volver al catálogo</a>
      </div>
    `;
    return;
  }

  const seoName = productSeoName(product);
  const detailUrl = buildAbsoluteSiteUrl(`producto/${encodeURIComponent(getPublicProductRouteSlug(product.id))}/`);
  const metaDescription = `${product.name} en HAODE México. ${product.description}`;
  const metaKeywords = productMetaKeywords(product);
  const preservesCuratedSeo = document.body.hasAttribute('data-curated-seo');

  if (!preservesCuratedSeo) {
    document.title = `${seoName} | HAODE México`;
    setCanonicalUrl(detailUrl);
    setMetaContent('meta[name="description"]', metaDescription);
    setMetaContent('meta[name="keywords"]', metaKeywords);
    setMetaContent('meta[property="og:title"]', `${seoName} | HAODE México`);
    setMetaContent('meta[property="og:description"]', metaDescription);
    if (!product.mediaPending) setMetaContent('meta[property="og:image"]', new URL(buildAssetUrl(product.originalMainImage || product.mainImage || PLACEHOLDER_IMAGE), `${SITE_ORIGIN}/`).href);
    setMetaContent('meta[property="og:url"]', detailUrl);
    setMetaContent('meta[name="twitter:card"]', product.mediaPending ? 'summary' : 'summary_large_image');
  }

  if (product.mediaPending) {
    document.querySelectorAll('meta[property^="og:image"], meta[name^="twitter:image"]').forEach(node => node.remove());
    setMetaContent('meta[name="twitter:card"]', 'summary');
  }
  window.HaodeConversionProductId = product.id;
  window.HaodeConversionProductSku = product.sku || product.reference || '';
  window.HaodeConversions?.viewProduct(product.id, window.HaodeConversionProductSku);

  if (titleEl) titleEl.textContent = preservesCuratedSeo && titleEl.dataset.detailSeoTitle
    ? titleEl.dataset.detailSeoTitle : product.name;
  if (subtitleEl) subtitleEl.textContent = `${CATEGORY_META[product.category].title} · ${product.stockLabel || 'Consultar inventario'}`;
  if (brandEl) brandEl.textContent = product.brand;
  if (warningEl) {
    warningEl.textContent = 'No manejamos pago en línea. Confirma stock en México, precio por cantidad, garantía local y envío por WhatsApp.';
  }
  if (highlightsEl) {
    highlightsEl.innerHTML = '';
    [
      ['Stock en México', 'Confirmación por WhatsApp'],
      ['Calidad revisada', product.quality || 'Para talleres'],
      ['Precio por cantidad', 'Mayoreo privado'],
      ['WhatsApp privado', 'Cotiza modelo exacto'],
    ].forEach(([title, detail]) => {
      const item = document.createElement('span');
      const strong = document.createElement('strong');
      strong.textContent = title;
      const small = document.createElement('small');
      small.textContent = detail;
      item.append(strong, small);
      highlightsEl.appendChild(item);
    });
  }
  if (qualityEl) qualityEl.textContent = product.quality;
  if (descriptionEl) descriptionEl.textContent = product.description;
  if (descriptionEl) {
    const detailCard = descriptionEl.closest('.detail-card');
    let factoryCallout = page.querySelector('[data-detail-factory-callout]');
    if (detailCard && !factoryCallout) {
      factoryCallout = document.createElement('div');
      factoryCallout.className = 'detail-factory-callout';
      factoryCallout.setAttribute('data-detail-factory-callout', '');
      descriptionEl.insertAdjacentElement('afterend', factoryCallout);
    }
    if (factoryCallout) {
      factoryCallout.innerHTML = '';
      [
        ['Fábrica directa', 'Sin intermediarios'],
        ['Lista grande', 'Cotización privada'],
        ['Garantía local', 'Soporte en México'],
      ].forEach(([title, detail]) => {
        const item = document.createElement('span');
        const strong = document.createElement('strong');
        strong.textContent = title;
        const small = document.createElement('small');
        small.textContent = detail;
        item.append(strong, small);
        factoryCallout.appendChild(item);
      });
    }
  }

  if (!page.querySelector('[data-detail-purchase-guide]')) {
    const category = CATEGORY_META[product.category];
    const guide = document.createElement('section');
    guide.className = 'detail-purchase-guide';
    guide.setAttribute('data-detail-purchase-guide', '');
    guide.setAttribute('aria-labelledby', 'detail-purchase-guide-title');

    const heading = document.createElement('h2');
    heading.id = 'detail-purchase-guide-title';
    heading.textContent = `Cómo cotizar ${product.name} para mayoreo`;

    const intro = document.createElement('p');
    intro.textContent = `Esta página sirve como referencia para ${product.name}. Antes de preparar un pedido, comparte por WhatsApp el modelo exacto, la calidad publicada (${product.quality || 'por confirmar'}) y la cantidad que necesitas.`;

    const steps = document.createElement('ol');
    [
      'Confirma el modelo y la versión del equipo antes de solicitar una cotización.',
      'Indica la cantidad y la ciudad para recibir una atención comercial adecuada.',
      'Verifica disponibilidad, precio vigente y compatibilidad antes de cerrar el pedido.'
    ].forEach((text) => {
      const item = document.createElement('li');
      item.textContent = text;
      steps.appendChild(item);
    });

    const categoryLink = document.createElement('a');
    categoryLink.className = 'detail-purchase-guide-link';
    categoryLink.href = buildSiteUrl(`categoria/${encodeURIComponent(product.category)}/`);
    categoryLink.textContent = `Ver más opciones de ${category?.title || 'esta categoría'}`;

    guide.append(heading, intro, steps, categoryLink);
    const relatedSection = page.querySelector('.detail-related-section');
    if (relatedSection) relatedSection.insertAdjacentElement('beforebegin', guide);
    else page.appendChild(guide);
  }

  if (!page.querySelector('[data-detail-conversion]')) {
    const conversion = document.createElement('aside');
    conversion.className = 'reference-conversion-panel detail-conversion-panel';
    conversion.setAttribute('data-detail-conversion', '');
    conversion.setAttribute('data-reference-conversion', 'product-detail');
    conversion.setAttribute('aria-label', 'Cotización del producto por WhatsApp');
    conversion.innerHTML = `
      <span class="reference-whatsapp-mark" aria-hidden="true">W</span>
      <div>
        <p class="reference-panel-kicker">Cotización por modelo</p>
        <h2>Cotiza este modelo por WhatsApp privado</h2>
        <p>Confirma modelo exacto, referencia, cantidad y ciudad. HAODE valida stock en México, precio por cantidad, garantía local y entrega antes de cerrar.</p>
        <div class="reference-panel-proof">
          <span>Fábrica directa</span>
          <span>Stock en México</span>
          <span>Precio por cantidad</span>
        </div>
      </div>
      <a class="reference-btn reference-btn-whatsapp" data-detail-panel-whatsapp href="${buildWhatsAppUrl(product.whatsappText)}" target="_blank" rel="noopener noreferrer">Cotizar modelo por WhatsApp</a>
    `;
    const gridAnchor = page.querySelector('.detail-grid');
    if (gridAnchor) gridAnchor.insertAdjacentElement('beforebegin', conversion);
    else page.prepend(conversion);
  }
  const detailPanelWhatsapp = page.querySelector('[data-detail-panel-whatsapp]');
  if (detailPanelWhatsapp) {
    detailPanelWhatsapp.href = buildWhatsAppUrl(product.whatsappText);
  }

  const floatingCta = document.querySelector('.floating-cta');
  if (floatingCta) {
    floatingCta.href = buildWhatsAppUrl(product.whatsappText);
    floatingCta.textContent = 'Cotizar modelo por WhatsApp';
    const warning = page.querySelector('.detail-top .catalog-warning');
    if (warning && floatingCta.parentElement !== warning.parentElement) {
      warning.insertAdjacentElement('afterend', floatingCta);
    }
  }
  if (mainImageEl) {
    const renderedLocalImage = mainImageEl.getAttribute('src') || '';
    const preferredMainImage = isErpHostedAsset(product.mainImage)
      && renderedLocalImage
      && !isErpHostedAsset(renderedLocalImage)
      && !renderedLocalImage.includes('/placeholder.svg')
      ? renderedLocalImage
      : buildAssetUrl(product.mainImage || PLACEHOLDER_IMAGE);
    mainImageEl.src = preferredMainImage;
    mainImageEl.alt = product.mediaPending ? PENDING_PRODUCT_MEDIA_TEXT : product.name;
    mainImageEl.loading = 'eager';
    mainImageEl.fetchPriority = 'high';
    mainImageEl.decoding = 'async';
    mainImageEl.onerror = () => {
      const fallback = buildAssetUrl(PLACEHOLDER_IMAGE);
      if (mainImageEl.src !== fallback) mainImageEl.src = fallback;
    };
    const zoomMainImage = buildAssetUrl(product.originalMainImage || product.mainImage || PLACEHOLDER_IMAGE);
    attachZoom(mainImageEl, new URL(zoomMainImage, `${SITE_ORIGIN}/`).href, product.mediaPending ? PENDING_PRODUCT_MEDIA_TEXT : product.name);
    const visual = mainImageEl.closest('.detail-visual');
    let imageStatus = visual?.querySelector('[data-product-image-status]');
    if (product.usesPlaceholder && visual && !imageStatus) {
      imageStatus = document.createElement('p');
      imageStatus.className = 'product-image-status';
      imageStatus.setAttribute('data-product-image-status', '');
      mainImageEl.insertAdjacentElement('afterend', imageStatus);
    }
    if (imageStatus) {
      imageStatus.textContent = product.mediaPending ? PENDING_PRODUCT_MEDIA_TEXT : 'REAL ASSET REQUIRED';
      imageStatus.hidden = !product.usesPlaceholder;
    }
  }
  syncDetailMobilePreview(page, {
    imageSrc: mainImageEl?.getAttribute('src') || buildAssetUrl(product.mainImage || PLACEHOLDER_IMAGE),
    title: product.name,
    mediaPending: product.mediaPending,
  });

  if (priceEl) priceEl.textContent = product.lowestPriceText || 'Consultar';

  if (whatsappLink) {
    whatsappLink.href = buildWhatsAppUrl(product.whatsappText);
  }

  if (backLink) {
    backLink.href = buildSiteUrl('productos/');
  }

  syncRuntimeProductJsonLd(product);
  renderProductMediaGallery(page, product);

  if (tableBody) {
    tableBody.innerHTML = '';
    product.priceTable.forEach((row) => {
      const tr = document.createElement('tr');
      const qty = document.createElement('th');
      qty.scope = 'row';
      qty.textContent = row.quantity;
      const price = document.createElement('td');
      price.textContent = row.price;
      tr.append(qty, price);
      tableBody.appendChild(tr);
    });
  }

  const relatedRoot = page.querySelector('[data-related-products]');
  if (relatedRoot) {
    relatedRoot.innerHTML = '';
    getRelatedProducts(product).forEach((item) => {
      relatedRoot.appendChild(createProductCard(item, { deferMedia: true }));
    });
  }

  enhanceV3ProductDetail(page, product);
}

function renderInitialProductViews() {
  renderCatalogPage();
  renderProductDetailPage();
}

document.addEventListener('haode:v3-detail-ready', () => {
  const page = document.querySelector('[data-product-detail]');
  const params = new URLSearchParams(window.location.search);
  const pathMatch = window.location.pathname.match(/\/producto\/([^/]+)\/?$/);
  const routeSlug = params.get('id') || (pathMatch ? decodeURIComponent(pathMatch[1]) : null);
  const id = routeSlug ? resolveProductIdFromRoute(routeSlug) : null;
  const product = PRODUCT_BY_ID.get(id);
  if (page && product) enhanceV3ProductDetail(page, product);
});

async function hydrateProductViews() {
  const catalogAlreadyRendered = Boolean(document.querySelector('[data-product-sections]'));
  const catalogRows = await loadErpPublicCatalog();
  if (catalogRows.length) {
    applyErpPublicCatalog(catalogRows);
  } else {
    applyErpPublicStock(await loadErpPublicStock());
  }
  // Keep the initial catalog structure stable for LCP while applying approved
  // ERP data to the existing cards. Product count and grouping remain governed
  // by the verified local allowlist.
  if (catalogAlreadyRendered) refreshRenderedCatalogCards();
  else renderCatalogPage();
  if (IS_V3_DETAIL_ROUTE) refreshV3ProductDetailData();
  else renderProductDetailPage();
  document.dispatchEvent(new CustomEvent('haode:catalog-hydrated'));
}

// This script is loaded at the end of the document. Render the static product
// view before first paint so enhancement panels do not push visible content
// after DOMContentLoaded; ERP data remains a non-blocking enrichment.
renderInitialProductViews();
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', hydrateProductViews, { once: true });
} else {
  hydrateProductViews();
}

document.addEventListener('click', (event) => {
  const whatsappLink = event.target.closest('a[href*="wa.me"]');
  if (!whatsappLink) return;
  if (window.HaodeCampaign?.wasContactTracked?.(event)) return;
  trackWebsiteEvent('contact', { method: 'whatsapp', source: trafficSource() });
});

window.HAODE_PRODUCTS = PRODUCTS;
window.HAODE_GET_PRODUCT = (id) => PRODUCT_BY_ID.get(id);
window.HAODE_PRODUCT_MEDIA_GALLERY = ProductMediaGallery;
