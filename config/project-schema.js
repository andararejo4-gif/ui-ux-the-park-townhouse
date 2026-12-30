'use strict';

const PRICE_MAX = 50000000000;
const SLUG_RE = /^[a-z0-9][a-z0-9-]{1,58}[a-z0-9]$/;
const PROMO_CODE_RE = /^[A-Z0-9][A-Z0-9_-]{1,31}$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}(:\d{2}(\.\d{1,3})?)?(Z|[+-]\d{2}:\d{2})?)?$/;

const SECTION_DEFS = [
  { id: 'Beranda', label: 'Beranda', description: 'Halaman utama dan seluruh section editorialnya.' },
  { id: 'Unit', label: 'Katalog Unit', description: 'Daftar unit, detail unit, dan simulasi KPR.' },
  { id: 'Fasilitas', label: 'Fasilitas', description: 'Clubhouse, superapp, dan hospitality.' },
  { id: 'SuratCinta', label: 'Surat Cinta', description: 'Editorial storytelling dan CTA.' },
  { id: 'SitePlan', label: 'Site Plan', description: 'Peta kavling interaktif dan fallback gambar statis.' },
  { id: 'Mitra', label: 'Mitra', description: 'Halaman kemitraan sales partner.' },
  { id: 'Promo', label: 'Promo', description: 'Bar promo aktif dan badge diskon.' },
  { id: 'Faq', label: 'FAQ', description: 'Modul tanya jawab tambahan dari konfigurasi proyek.' },
  { id: 'Testimoni', label: 'Testimoni', description: 'Modul testimoni dari konfigurasi proyek.' },
  { id: 'Legal', label: 'Legalitas', description: 'Modul dokumen legalitas dari konfigurasi proyek.' }
];

const SECTION_IDS = SECTION_DEFS.map((item) => item.id);
const MEDIA_CATEGORIES = ['fasilitas', 'interior', 'progres', 'legalitas', 'siteplan', 'lainnya'];
const PROMO_TYPES = ['percent', 'fixed'];
const SITE_STATUSES = ['Tersedia', 'Booking', 'Terjual', 'Promo'];
const STATUS_VALUES = ['draft', 'published', 'scheduled'];
const PRESETS = ['subtle', 'expressive', 'off'];
const TEMPLATES = ['estate', 'brochure'];

const DEFAULT_SECTIONS = SECTION_DEFS.map((item, index) => ({
  id: item.id,
  label: item.label,
  enabled: true,
  order: index + 1
}));

const DEFAULT_PROJECT = {
  slug: 'the-park-sukoharjo',
  name: 'The Park Townhouse',
  status: 'published',
  publishAt: null,
  preset: 'subtle',
  template: 'estate',
  brand: {
    name: 'The Park Townhouse',
    tagline: 'Ada Rumah, Ada Rasa Pulang',
    location: 'Avenue Grand Gate, Sukoharjo',
    logo: 'assets/drive/logo-tpt.png',
    whatsapp: '628174983251',
    email: '',
    address: 'Sukoharjo, Jawa Tengah'
  },
  pricing: {
    currency: 'IDR',
    locale: 'id-ID',
    basePrice: 645000000,
    priceRange: { min: 645000000, max: 1421000000 },
    downPaymentPct: 30,
    tenorYears: 15,
    notes: 'Harga dapat berubah sewaktu-waktu. Simulasi cicilan adalah estimasi, hasil akhir mengikuti kebijakan bank.',
    termsUrl: '',
    schemes: [
      { id: 'cash_keras', label: 'Cash Keras', description: 'Pembayaran penuh dengan harga cash.', enabled: true },
      { id: 'cash_tempo', label: 'Bayar Tempo', description: 'Cicilan langsung ke pengembang 12 atau 24 bulan.', enabled: true },
      { id: 'kpr', label: 'KPR Bank', description: 'Pembiayaan bank dengan skema fix atau berjenjang.', enabled: true }
    ]
  },
  siteplan: {
    mode: 'app',
    image: '',
    fallbackImage: 'assets/drive/siteplan-nagoya.jpg',
    aspectRatio: '4 / 3',
    clusters: ['nagoya', 'osaka', 'tokyo'],
    points: []
  },
  media: [],
  brochure: {
    kicker: '',
    headline: '',
    subheadline: '',
    startPrice: 0,
    periodLabel: '',
    periodStart: null,
    periodEnd: null,
    heroImage: '',
    houseImage: '',
    investmentImage: '',
    heroLocations: [],
    heroBadges: [],
    why: { title: '', subtitle: '', items: [] },
    typeSpec: { kicker: '', title: '', subtitle: '', description: '', customTitle: '', customText: '', features: [], rooms: [] },
    pricing: { kicker: '', title: '', subtitle: '', cards: [], extras: [], periodLabel: '', examples: [], verifiedText: '', disclaimer: '' },
    locations: [],
    whyNow: { kicker: '', title: '', subtitle: '', socialLabel: '', socialValue: '', socialText: '', investmentTitle: '', investmentPoints: [], investmentNote: '', trendTitle: '', trendValues: [], urgencyTitle: '', urgencyText: '', urgencyNote: '' },
    steps: { kicker: '', title: '', subtitle: '', items: [] },
    contact: { ctaTitle: '', ctaText: '', whatsappLabel: '', phone: '', gallery: '', instagram: '', facebook: '', linktree: '', footerNote: '' }
  },
  loveLetter: {
    title: 'Masih ada yang ingin Anda tanyakan?',
    kicker: 'Satu Langkah Tenang',
    opening: '',
    body: '',
    quote: '',
    closing: '',
    ctaLabel: 'Tanya Mr. Andara via WhatsApp',
    ctaUrl: '',
    tone: 'tenang',
    variants: []
  },
  map: {
    provider: 'leaflet',
    center: { lat: -7.6715895814403015, lng: 110.84084957114858 },
    zoom: 13,
    embedUrl: '',
    staticImage: '',
    navigationUrl: '',
    pins: []
  },
  promo: {
    enabled: true,
    showBadge: true,
    showBanner: true
  },
  promos: [],
  sections: DEFAULT_SECTIONS,
  seo: {
    title: 'The Park Townhouse | Hunian Japandi Modern di Sukoharjo',
    description: 'Townhouse dua lantai bernuansa Japandi di Avenue Grand Gate Sukoharjo.',
    ogImage: 'assets/drive/house.jpeg',
    canonical: '',
    trackingPixel: ''
  },
  faq: [],
  legal: [],
  testimonials: []
};

function isObject(value) {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function str(value, max, fallback = '') {
  if (typeof value !== 'string') return fallback;
  const cleaned = value.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '').trim();
  return cleaned.slice(0, max);
}

function bool(value, fallback) {
  return typeof value === 'boolean' ? value : fallback;
}

function safeUrl(value, max = 500, allowEmpty = true) {
  const text = str(value, max);
  if (!text) return allowEmpty ? '' : null;
  if (/[\s<>"']/.test(text)) return null;
  if (/^(javascript|data|vbscript|file):/i.test(text)) return null;
  if (/^(https?:\/\/|\/|\.\/|assets\/|[a-zA-Z0-9._-]+\/)/i.test(text)) return text;
  return null;
}

function safeEmbedUrl(value) {
  const url = safeUrl(value, 600);
  if (!url) return '';
  if (/^https?:\/\//i.test(url)) return url;
  return '';
}

function isoOrNull(value, field, errors, label) {
  if (value === null || value === undefined || value === '') return null;
  if (typeof value !== 'string') {
    errors[field] = `${label} harus berupa tanggal ISO.`;
    return null;
  }
  const text = value.trim();
  if (!DATE_RE.test(text) || !Number.isFinite(Date.parse(text))) {
    errors[field] = `${label} harus berupa tanggal ISO yang valid.`;
    return null;
  }
  return text;
}

const RICH_TAGS = new Set(['b', 'strong', 'i', 'em', 'u', 'p', 'br', 'ul', 'ol', 'li', 'blockquote', 'h3', 'h4', 'a']);

function sanitizeRichText(value, max = 20000) {
  let html = typeof value === 'string' ? value : '';
  html = html.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '');
  html = html.replace(/<!--[\s\S]*?-->/g, '');
  html = html.replace(/<(script|style|iframe|object|embed|svg|math|template|noscript|link|meta|form|input|button|textarea|select)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, '');
  html = html.replace(/<\/?(script|style|iframe|object|embed|svg|math|template|noscript|link|meta|form|input|button|textarea|select)\b[^>]*>/gi, '');
  html = html.replace(/<\/?([a-zA-Z0-9]+)([^>]*)>/g, (match, rawTag, rawAttrs) => {
    const tag = rawTag.toLowerCase();
    if (!RICH_TAGS.has(tag)) return '';
    const closing = match.startsWith('</');
    if (closing) return `</${tag}>`;
    if (tag === 'br') return '<br>';
    if (tag !== 'a') return `<${tag}>`;
    const attrs = [];
    const hrefMatch = rawAttrs.match(/\bhref\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
    if (hrefMatch) {
      const rawHref = (hrefMatch[1] || hrefMatch[2] || hrefMatch[3] || '').trim();
      if (/^(https?:\/\/|mailto:|tel:|\/)/i.test(rawHref) && !/[\s<>"']/.test(rawHref) && !/^(javascript|data|vbscript):/i.test(rawHref)) {
        attrs.push(`href="${rawHref.replace(/"/g, '&quot;')}"`);
      }
    }
    if (/\btarget\s*=\s*["']?_blank/i.test(rawAttrs)) {
      attrs.push('target="_blank"');
      attrs.push('rel="noopener noreferrer"');
    }
    return `<a${attrs.length ? ` ${attrs.join(' ')}` : ''}>`;
  });
  html = html.replace(/</g, (ch, offset, full) => {
    const rest = full.slice(offset);
    return /^<\/?(b|strong|i|em|u|p|br|ul|ol|li|blockquote|h3|h4|a)(\s[^>]*)?>/i.test(rest) ? ch : '&lt;';
  });
  return html.trim().slice(0, max);
}

function sanitizeSlug(value) {
  const slug = String(value || '').trim().toLowerCase();
  return SLUG_RE.test(slug) ? slug : null;
}

function integerInRange(value, min, max) {
  return Number.isSafeInteger(value) && value >= min && value <= max;
}

function sanitizePromo(raw, index, errors, prefix = 'promos') {
  const base = isObject(raw) ? raw : {};
  const key = `${prefix}.${index}`;
  const code = String(base.code || '').trim().toUpperCase();
  const label = str(base.label, 120);
  const type = PROMO_TYPES.includes(base.type) ? base.type : null;
  const value = Number(base.value);
  const quota = base.quota === undefined || base.quota === '' ? 0 : Number(base.quota);
  const used = base.used === undefined || base.used === '' ? 0 : Number(base.used);
  const priority = base.priority === undefined || base.priority === '' ? 0 : Number(base.priority);
  const startsAt = isoOrNull(base.startsAt, `${key}.startsAt`, errors, 'Tanggal mulai');
  const endsAt = isoOrNull(base.endsAt, `${key}.endsAt`, errors, 'Tanggal selesai');
  if (!PROMO_CODE_RE.test(code)) errors[`${key}.code`] = 'Kode promo 2 sampai 32 karakter huruf, angka, strip, atau garis bawah.';
  if (!label) errors[`${key}.label`] = 'Label promo wajib diisi.';
  if (!type) errors[`${key}.type`] = 'Tipe promo harus percent atau fixed.';
  if (!Number.isFinite(value)) {
    errors[`${key}.value`] = 'Nilai promo harus berupa angka.';
  } else if (type === 'percent' && (value <= 0 || value > 100)) {
    errors[`${key}.value`] = 'Promo persen harus lebih dari 0 dan maksimal 100.';
  } else if (type === 'fixed' && (value <= 0 || value > PRICE_MAX || !Number.isSafeInteger(value))) {
    errors[`${key}.value`] = 'Promo nominal harus bilangan bulat 1 sampai 50 miliar.';
  }
  if (!integerInRange(quota, 0, 1000000)) errors[`${key}.quota`] = 'Kuota harus bilangan bulat 0 sampai 1.000.000.';
  if (!integerInRange(used, 0, 1000000)) errors[`${key}.used`] = 'Pemakaian harus bilangan bulat 0 sampai 1.000.000.';
  if (integerInRange(quota, 1, 1000000) && integerInRange(used, 0, 1000000) && used > quota) {
    errors[`${key}.used`] = 'Pemakaian tidak boleh melebihi kuota.';
  }
  if (!integerInRange(priority, -100, 100)) errors[`${key}.priority`] = 'Prioritas harus bilangan bulat -100 sampai 100.';
  if (startsAt && endsAt) {
    const startMs = Date.parse(startsAt);
    const endMs = Date.parse(/^\d{4}-\d{2}-\d{2}$/.test(endsAt) ? `${endsAt}T23:59:59.999Z` : endsAt);
    if (Number.isFinite(startMs) && Number.isFinite(endMs) && startMs > endMs) {
      errors[`${key}.endsAt`] = 'Tanggal selesai harus setelah tanggal mulai.';
    }
  }
  const unitCodes = Array.isArray(base.unitCodes)
    ? base.unitCodes.map((item) => String(item || '').trim().toUpperCase().slice(0, 16)).filter(Boolean).slice(0, 200)
    : [];
  const promo = {
    code,
    label,
    type: type || 'fixed',
    value: Number.isFinite(value) ? Math.round(value) : 0,
    quota: integerInRange(quota, 0, 1000000) ? quota : 0,
    used: integerInRange(used, 0, 1000000) ? used : 0,
    startsAt,
    endsAt,
    priority: integerInRange(priority, -100, 100) ? priority : 0,
    stackable: Boolean(base.stackable),
    active: base.active === undefined ? true : Boolean(base.active),
    unitCodes,
    badge: str(base.badge, 40)
  };
  if (Number.isInteger(base.id) && base.id > 0) promo.id = base.id;
  return promo;
}

function sanitizeMedia(raw, index, errors) {
  const base = isObject(raw) ? raw : {};
  const key = `media.${index}`;
  const url = safeUrl(base.url, 500, false);
  const category = MEDIA_CATEGORIES.includes(base.category) ? base.category : 'lainnya';
  if (!url) errors[`${key}.url`] = 'URL media harus berupa path lokal atau URL http(s) yang valid.';
  const sortOrder = Number.isFinite(Number(base.sortOrder)) ? Math.round(Number(base.sortOrder)) : index;
  const media = {
    url: url || '',
    alt: str(base.alt, 200),
    category,
    sortOrder,
    active: base.active === undefined ? true : Boolean(base.active)
  };
  if (Number.isInteger(base.id) && base.id > 0) media.id = base.id;
  return media;
}

function validatePoint(raw, index, errors) {
  const base = isObject(raw) ? raw : {};
  const key = `siteplan.points.${index}`;
  const code = str(base.code, 24);
  if (!code) errors[`${key}.code`] = 'Kode kavling wajib diisi.';
  const nums = ['x', 'y', 'w', 'h'];
  for (const field of nums) {
    const value = Number(base[field]);
    if (!Number.isFinite(value) || value < 0 || value > 100) {
      errors[`${key}.${field}`] = `${field.toUpperCase()} harus angka 0 sampai 100 (persen).`;
    }
  }
  const status = SITE_STATUSES.includes(base.status) ? base.status : 'Tersedia';
  return {
    id: str(base.id, 40) || `pt-${index + 1}`,
    code,
    cluster: str(base.cluster, 32).toLowerCase(),
    x: Number(base.x) || 0,
    y: Number(base.y) || 0,
    w: Number(base.w) || 0,
    h: Number(base.h) || 0,
    shape: base.shape === 'polygon' ? 'polygon' : 'rect',
    polygon: Array.isArray(base.polygon)
      ? base.polygon.slice(0, 40).map((p) => ({
        x: Math.min(100, Math.max(0, Number(p && p.x) || 0)),
        y: Math.min(100, Math.max(0, Number(p && p.y) || 0))
      }))
      : [],
    label: str(base.label, 40),
    status,
    detail: str(base.detail, 240)
  };
}

function validateMapPin(raw, index, errors) {
  const base = isObject(raw) ? raw : {};
  const key = `map.pins.${index}`;
  const lat = Number(base.lat);
  const lng = Number(base.lng);
  if (!Number.isFinite(lat) || lat < -90 || lat > 90) errors[`${key}.lat`] = 'Latitude harus -90 sampai 90.';
  if (!Number.isFinite(lng) || lng < -180 || lng > 180) errors[`${key}.lng`] = 'Longitude harus -180 sampai 180.';
  const name = str(base.name, 120);
  if (!name) errors[`${key}.name`] = 'Nama pin wajib diisi.';
  return {
    id: str(base.id, 40) || `pin-${index + 1}`,
    name,
    category: str(base.category, 40) || 'fasilitas',
    lat: Number.isFinite(lat) ? lat : 0,
    lng: Number.isFinite(lng) ? lng : 0,
    distanceKm: Math.max(0, Number(base.distanceKm) || 0),
    travelMinutes: Math.max(0, Math.round(Number(base.travelMinutes) || 0)),
    address: str(base.address, 200),
    description: str(base.description, 300)
  };
}

function stringList(value, maxItems = 40, maxLen = 200) {
  if (!Array.isArray(value)) return [];
  return value.map((item) => str(item, maxLen)).filter(Boolean).slice(0, maxItems);
}

function nonNegativeInt(value, field, errors, label, max = PRICE_MAX, fallback = 0) {
  if (value === undefined || value === null || value === '') return fallback;
  const num = Number(value);
  if (!Number.isSafeInteger(num) || num < 0 || num > max) {
    errors[field] = `${label} harus bilangan bulat 0 sampai ${max}.`;
    return fallback;
  }
  return num;
}

function sanitizeBrochureUnit(raw, index, locKey, errors) {
  const base = isObject(raw) ? raw : {};
  const key = `${locKey}.units.${index}`;
  const code = str(base.code, 24);
  if (!code) errors[`${key}.code`] = 'Kode unit wajib diisi.';
  const fields = ['lb', 'lt', 'excess', 'cash', 'cb6', 'cb12', 'landPrice', 'housePrice'];
  const nums = {};
  for (const field of fields) {
    nums[field] = nonNegativeInt(base[field], `${key}.${field}`, errors, field, PRICE_MAX, 0);
  }
  return {
    code,
    typeLabel: str(base.typeLabel, 24),
    ...nums,
    status: str(base.status, 24) || 'Tersedia',
    note: str(base.note, 240)
  };
}

function sanitizeBrochure(raw, errors) {
  const input = isObject(raw) ? raw : {};
  const img = (value, key, label) => {
    const url = safeUrl(value, 500);
    if (value && !url) errors[key] = `URL ${label} tidak valid.`;
    return url || '';
  };
  const whyIn = isObject(input.why) ? input.why : {};
  const why = {
    title: str(whyIn.title, 300),
    subtitle: str(whyIn.subtitle, 300),
    items: (Array.isArray(whyIn.items) ? whyIn.items : []).slice(0, 12).map((item, index) => {
      const entry = isObject(item) ? item : {};
      return {
        number: str(entry.number, 8),
        title: str(entry.title, 120),
        text: str(entry.text, 400)
      };
    }).filter((item) => item.title || item.text)
  };

  const typeIn = isObject(input.typeSpec) ? input.typeSpec : {};
  const typeSpec = {
    kicker: str(typeIn.kicker, 120),
    title: str(typeIn.title, 120),
    subtitle: str(typeIn.subtitle, 160),
    description: str(typeIn.description, 400),
    customTitle: str(typeIn.customTitle, 160),
    customText: str(typeIn.customText, 800),
    features: stringList(typeIn.features, 16, 200),
    rooms: stringList(typeIn.rooms, 24, 60)
  };

  const pricingIn = isObject(input.pricing) ? input.pricing : {};
  const pricing = {
    kicker: str(pricingIn.kicker, 120),
    title: str(pricingIn.title, 160),
    subtitle: str(pricingIn.subtitle, 400),
    cards: (Array.isArray(pricingIn.cards) ? pricingIn.cards : []).slice(0, 8).map((item, index) => {
      const entry = isObject(item) ? item : {};
      const price = nonNegativeInt(entry.price, `brochure.pricing.cards.${index}.price`, errors, 'Harga kartu', PRICE_MAX, 0);
      return { title: str(entry.title, 80), price, note: str(entry.note, 300) };
    }).filter((item) => item.title),
    extras: stringList(pricingIn.extras, 12, 120),
    periodLabel: str(pricingIn.periodLabel, 80),
    examples: stringList(pricingIn.examples, 12, 200),
    verifiedText: str(pricingIn.verifiedText, 600),
    disclaimer: str(pricingIn.disclaimer, 600)
  };

  const locations = (Array.isArray(input.locations) ? input.locations : []).slice(0, 12).map((item, index) => {
    const entry = isObject(item) ? item : {};
    const locKey = `brochure.locations.${index}`;
    const id = sanitizeSlug(entry.id) || `lokasi-${index + 1}`;
    const units = (Array.isArray(entry.units) ? entry.units : []).slice(0, 120)
      .map((unit, unitIndex) => sanitizeBrochureUnit(unit, unitIndex, locKey, errors));
    const gridIn = isObject(entry.grid) ? entry.grid : {};
    const amenities = (Array.isArray(entry.amenities) ? entry.amenities : []).slice(0, 16).map((amenity, amenityIndex) => {
      const a = isObject(amenity) ? amenity : {};
      const minutes = nonNegativeInt(a.minutes, `${locKey}.amenities.${amenityIndex}.minutes`, errors, 'Menit tempuh', 600, 0);
      return { name: str(a.name, 120), minutes };
    }).filter((item) => item.name);
    return {
      id,
      order: Number.isFinite(Number(entry.order)) ? Math.round(Number(entry.order)) : index + 1,
      number: str(entry.number, 8),
      area: str(entry.area, 80),
      name: str(entry.name, 120),
      address: str(entry.address, 240),
      description: str(entry.description, 1200),
      availableBadge: str(entry.availableBadge, 120),
      landSummary: str(entry.landSummary, 200),
      pricingMode: entry.pricingMode === 'split' ? 'split' : 'schemes',
      image: img(entry.image, `${locKey}.image`, 'gambar lokasi'),
      amenities,
      grid: {
        left: stringList(gridIn.left, 20, 24),
        right: stringList(gridIn.right, 20, 24)
      },
      units
    };
  }).filter((item) => item.name);

  const nowIn = isObject(input.whyNow) ? input.whyNow : {};
  const whyNow = {
    kicker: str(nowIn.kicker, 120),
    title: str(nowIn.title, 160),
    subtitle: str(nowIn.subtitle, 400),
    socialLabel: str(nowIn.socialLabel, 80),
    socialValue: str(nowIn.socialValue, 40),
    socialText: str(nowIn.socialText, 400),
    investmentTitle: str(nowIn.investmentTitle, 120),
    investmentPoints: stringList(nowIn.investmentPoints, 10, 300),
    investmentNote: str(nowIn.investmentNote, 160),
    trendTitle: str(nowIn.trendTitle, 300),
    trendValues: stringList(nowIn.trendValues, 20, 80),
    urgencyTitle: str(nowIn.urgencyTitle, 80),
    urgencyText: str(nowIn.urgencyText, 200),
    urgencyNote: str(nowIn.urgencyNote, 300)
  };

  const stepsIn = isObject(input.steps) ? input.steps : {};
  const steps = {
    kicker: str(stepsIn.kicker, 200),
    title: str(stepsIn.title, 160),
    subtitle: str(stepsIn.subtitle, 300),
    items: (Array.isArray(stepsIn.items) ? stepsIn.items : []).slice(0, 12).map((item) => {
      const entry = isObject(item) ? item : {};
      return { number: str(entry.number, 8), title: str(entry.title, 120), text: str(entry.text, 400) };
    }).filter((item) => item.title)
  };

  const contactIn = isObject(input.contact) ? input.contact : {};
  const contact = {
    ctaTitle: str(contactIn.ctaTitle, 200),
    ctaText: str(contactIn.ctaText, 1000),
    whatsappLabel: str(contactIn.whatsappLabel, 120),
    phone: str(contactIn.phone, 80),
    gallery: str(contactIn.gallery, 300),
    instagram: str(contactIn.instagram, 80),
    facebook: str(contactIn.facebook, 120),
    linktree: str(contactIn.linktree, 160),
    footerNote: str(contactIn.footerNote, 200)
  };

  const periodStart = isoOrNull(input.periodStart, 'brochure.periodStart', errors, 'Tanggal mulai promo');
  const periodEnd = isoOrNull(input.periodEnd, 'brochure.periodEnd', errors, 'Tanggal selesai promo');
  if (periodStart && periodEnd && Date.parse(periodStart) > Date.parse(periodEnd)) {
    errors['brochure.periodEnd'] = 'Tanggal selesai harus setelah tanggal mulai.';
  }

  return {
    kicker: str(input.kicker, 120),
    headline: str(input.headline, 300),
    subheadline: str(input.subheadline, 300),
    startPrice: nonNegativeInt(input.startPrice, 'brochure.startPrice', errors, 'Harga mulai', PRICE_MAX, 0),
    periodLabel: str(input.periodLabel, 80),
    periodStart,
    periodEnd,
    heroImage: img(input.heroImage, 'brochure.heroImage', 'gambar hero'),
    houseImage: img(input.houseImage, 'brochure.houseImage', 'gambar rumah'),
    investmentImage: img(input.investmentImage, 'brochure.investmentImage', 'gambar investasi'),
    heroLocations: (Array.isArray(input.heroLocations) ? input.heroLocations : []).slice(0, 6).map((item) => {
      const entry = isObject(item) ? item : {};
      return { name: str(entry.name, 80), text: str(entry.text, 200) };
    }).filter((item) => item.name),
    heroBadges: (Array.isArray(input.heroBadges) ? input.heroBadges : []).slice(0, 6).map((item) => {
      const entry = isObject(item) ? item : {};
      return { title: str(entry.title, 60), text: str(entry.text, 120) };
    }).filter((item) => item.title),
    why,
    typeSpec,
    pricing,
    locations,
    whyNow,
    steps,
    contact
  };
}

function sanitizeProject(raw) {
  const input = isObject(raw) ? raw : {};
  const errors = {};
  const base = clone(DEFAULT_PROJECT);

  const slug = sanitizeSlug(input.slug ?? base.slug);
  if (!slug) errors.slug = 'Slug 3 sampai 60 karakter huruf kecil, angka, atau strip.';
  const name = str(input.name, 120) || base.name;
  const status = STATUS_VALUES.includes(input.status) ? input.status : 'draft';
  const preset = PRESETS.includes(input.preset) ? input.preset : 'subtle';
  const template = TEMPLATES.includes(input.template) ? input.template : base.template;
  const publishAt = isoOrNull(input.publishAt, 'publishAt', errors, 'Waktu publish');
  if (status === 'scheduled' && !publishAt) errors.publishAt = 'Status scheduled wajib memiliki waktu publish.';

  const brandIn = isObject(input.brand) ? input.brand : {};
  const whatsappDigits = String(brandIn.whatsapp ?? base.brand.whatsapp).replace(/[^\d]/g, '');
  if (whatsappDigits && (whatsappDigits.length < 8 || whatsappDigits.length > 15)) {
    errors['brand.whatsapp'] = 'Nomor WhatsApp harus 8 sampai 15 digit.';
  }
  const email = str(brandIn.email, 160);
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors['brand.email'] = 'Format email belum benar.';
  const brand = {
    name: str(brandIn.name, 120) || base.brand.name,
    tagline: str(brandIn.tagline, 160) || base.brand.tagline,
    location: str(brandIn.location, 160) || base.brand.location,
    logo: safeUrl(brandIn.logo ?? base.brand.logo, 300) || base.brand.logo,
    whatsapp: whatsappDigits,
    email,
    address: str(brandIn.address, 240)
  };

  const pricingIn = isObject(input.pricing) ? input.pricing : {};
  const currency = /^[A-Z]{3}$/.test(String(pricingIn.currency || '')) ? pricingIn.currency : base.pricing.currency;
  const locale = /^[a-z]{2}-[A-Z]{2}$/.test(String(pricingIn.locale || '')) ? pricingIn.locale : base.pricing.locale;
  const basePrice = Number(pricingIn.basePrice ?? base.pricing.basePrice);
  if (!integerInRange(basePrice, 0, PRICE_MAX)) errors['pricing.basePrice'] = 'Harga dasar harus 0 sampai 50 miliar.';
  const rangeIn = isObject(pricingIn.priceRange) ? pricingIn.priceRange : base.pricing.priceRange;
  const rangeMin = Number(rangeIn.min ?? basePrice);
  const rangeMax = Number(rangeIn.max ?? basePrice);
  if (!integerInRange(rangeMin, 0, PRICE_MAX)) errors['pricing.priceRange.min'] = 'Harga minimum tidak valid.';
  if (!integerInRange(rangeMax, 0, PRICE_MAX)) errors['pricing.priceRange.max'] = 'Harga maksimum tidak valid.';
  if (Number.isFinite(rangeMin) && Number.isFinite(rangeMax) && rangeMin > rangeMax) {
    errors['pricing.priceRange.max'] = 'Harga maksimum harus lebih besar atau sama dengan minimum.';
  }
  const dp = Number(pricingIn.downPaymentPct ?? base.pricing.downPaymentPct);
  if (!Number.isFinite(dp) || dp < 0 || dp > 100) errors['pricing.downPaymentPct'] = 'DP harus 0 sampai 100 persen.';
  const tenor = Number(pricingIn.tenorYears ?? base.pricing.tenorYears);
  if (!Number.isFinite(tenor) || tenor < 1 || tenor > 40) errors['pricing.tenorYears'] = 'Tenor harus 1 sampai 40 tahun.';
  const schemes = (Array.isArray(pricingIn.schemes) ? pricingIn.schemes : base.pricing.schemes)
    .slice(0, 12)
    .map((item, index) => {
      const entry = isObject(item) ? item : {};
      const id = String(entry.id || '').trim().toLowerCase().replace(/[^a-z0-9_]/g, '_').slice(0, 32);
      if (!id || !/^[a-z]/.test(id)) errors[`pricing.schemes.${index}.id`] = 'ID skema harus diawali huruf.';
      return {
        id: id || `scheme_${index + 1}`,
        label: str(entry.label, 60) || id,
        description: str(entry.description, 240),
        enabled: entry.enabled === undefined ? true : Boolean(entry.enabled)
      };
    });
  const termsUrl = safeUrl(pricingIn.termsUrl, 500);
  const pricing = {
    currency,
    locale,
    basePrice: Number.isFinite(basePrice) ? Math.round(basePrice) : 0,
    priceRange: {
      min: Number.isFinite(rangeMin) ? Math.round(rangeMin) : 0,
      max: Number.isFinite(rangeMax) ? Math.round(rangeMax) : 0
    },
    downPaymentPct: Number.isFinite(dp) ? dp : 0,
    tenorYears: Number.isFinite(tenor) ? tenor : 15,
    notes: str(pricingIn.notes ?? base.pricing.notes, 1000),
    termsUrl: termsUrl || '',
    schemes
  };

  const siteIn = isObject(input.siteplan) ? input.siteplan : {};
  const siteMode = siteIn.mode === 'config' ? 'config' : 'app';
  const aspectRatio = /^\d{1,2}(\.\d{1,2})?\s*\/\s*\d{1,2}(\.\d{1,2})?$/.test(String(siteIn.aspectRatio || '').trim())
    ? String(siteIn.aspectRatio).trim()
    : base.siteplan.aspectRatio;
  const clusters = (Array.isArray(siteIn.clusters) ? siteIn.clusters : base.siteplan.clusters)
    .map((item) => String(item || '').trim().toLowerCase().slice(0, 24))
    .filter(Boolean)
    .slice(0, 12);
  const points = (Array.isArray(siteIn.points) ? siteIn.points : [])
    .slice(0, 500)
    .map((point, index) => validatePoint(point, index, errors));
  const siteplan = {
    mode: siteMode,
    image: safeUrl(siteIn.image, 500) || '',
    fallbackImage: safeUrl(siteIn.fallbackImage ?? base.siteplan.fallbackImage, 500) || '',
    aspectRatio,
    clusters: clusters.length ? clusters : base.siteplan.clusters,
    points
  };

  const loveIn = isObject(input.loveLetter) ? input.loveLetter : {};
  const loveLetter = {
    title: str(loveIn.title, 180) || base.loveLetter.title,
    kicker: str(loveIn.kicker, 80) || base.loveLetter.kicker,
    opening: sanitizeRichText(loveIn.opening, 6000),
    body: sanitizeRichText(loveIn.body, 12000),
    quote: sanitizeRichText(loveIn.quote, 2000),
    closing: sanitizeRichText(loveIn.closing, 6000),
    ctaLabel: str(loveIn.ctaLabel, 100) || base.loveLetter.ctaLabel,
    ctaUrl: safeUrl(loveIn.ctaUrl, 600) || '',
    tone: str(loveIn.tone, 40) || base.loveLetter.tone,
    variants: (Array.isArray(loveIn.variants) ? loveIn.variants : [])
      .slice(0, 6)
      .map((variant) => {
        const item = isObject(variant) ? variant : {};
        return {
          id: str(item.id, 40) || 'varian',
          name: str(item.name, 80) || 'Varian',
          tone: str(item.tone, 40),
          title: str(item.title, 180),
          opening: sanitizeRichText(item.opening, 4000),
          body: sanitizeRichText(item.body, 8000),
          quote: sanitizeRichText(item.quote, 2000),
          closing: sanitizeRichText(item.closing, 4000)
        };
      })
  };

  const mapIn = isObject(input.map) ? input.map : {};
  const centerIn = isObject(mapIn.center) ? mapIn.center : base.map.center;
  const lat = Number(centerIn.lat);
  const lng = Number(centerIn.lng);
  if (!Number.isFinite(lat) || lat < -90 || lat > 90) errors['map.center.lat'] = 'Latitude pusat peta harus -90 sampai 90.';
  if (!Number.isFinite(lng) || lng < -180 || lng > 180) errors['map.center.lng'] = 'Longitude pusat peta harus -180 sampai 180.';
  const zoom = Number(mapIn.zoom ?? base.map.zoom);
  if (!Number.isFinite(zoom) || zoom < 1 || zoom > 22) errors['map.zoom'] = 'Zoom peta harus 1 sampai 22.';
  const provider = ['leaflet', 'embed', 'static'].includes(mapIn.provider) ? mapIn.provider : 'leaflet';
  const pins = (Array.isArray(mapIn.pins) ? mapIn.pins : [])
    .slice(0, 200)
    .map((pin, index) => validateMapPin(pin, index, errors));
  const map = {
    provider,
    center: { lat: Number.isFinite(lat) ? lat : base.map.center.lat, lng: Number.isFinite(lng) ? lng : base.map.center.lng },
    zoom: Number.isFinite(zoom) ? zoom : base.map.zoom,
    embedUrl: safeEmbedUrl(mapIn.embedUrl),
    staticImage: safeUrl(mapIn.staticImage, 500) || '',
    navigationUrl: safeUrl(mapIn.navigationUrl, 600) || '',
    pins
  };

  const promoIn = isObject(input.promo) ? input.promo : {};
  const promo = {
    enabled: bool(promoIn.enabled, true),
    showBadge: bool(promoIn.showBadge, true),
    showBanner: bool(promoIn.showBanner, true)
  };

  const rawSections = Array.isArray(input.sections) && input.sections.length ? input.sections : DEFAULT_SECTIONS;
  const seenSections = new Set();
  const sections = [];
  rawSections.forEach((item) => {
    const entry = isObject(item) ? item : {};
    const id = SECTION_IDS.includes(entry.id) ? entry.id : null;
    if (!id || seenSections.has(id)) return;
    seenSections.add(id);
    const def = SECTION_DEFS.find((section) => section.id === id);
    sections.push({
      id,
      label: str(entry.label, 60) || def.label,
      enabled: entry.enabled === undefined ? true : Boolean(entry.enabled),
      order: Number.isFinite(Number(entry.order)) ? Number(entry.order) : sections.length + 1
    });
  });
  for (const def of SECTION_DEFS) {
    if (!seenSections.has(def.id)) {
      sections.push({ id: def.id, label: def.label, enabled: true, order: sections.length + 1 });
    }
  }
  sections.sort((a, b) => a.order - b.order);

  const seoIn = isObject(input.seo) ? input.seo : {};
  const trackingPixel = str(seoIn.trackingPixel, 120);
  if (trackingPixel && !/^[A-Za-z0-9_\-./:=?&%]*$/.test(trackingPixel)) {
    errors['seo.trackingPixel'] = 'ID pixel hanya boleh huruf, angka, strip, garis bawah, titik, dan garis miring.';
  }
  const seo = {
    title: str(seoIn.title, 120) || base.seo.title,
    description: str(seoIn.description, 320) || base.seo.description,
    ogImage: safeUrl(seoIn.ogImage ?? base.seo.ogImage, 500) || base.seo.ogImage,
    canonical: safeUrl(seoIn.canonical, 500) || '',
    trackingPixel
  };

  const faq = (Array.isArray(input.faq) ? input.faq : [])
    .slice(0, 60)
    .map((item) => {
      const entry = isObject(item) ? item : {};
      return {
        category: str(entry.category, 40) || 'umum',
        question: str(entry.question, 240),
        answer: sanitizeRichText(entry.answer, 3000)
      };
    })
    .filter((item) => item.question && item.answer);

  const legal = (Array.isArray(input.legal) ? input.legal : [])
    .slice(0, 30)
    .map((item) => {
      const entry = isObject(item) ? item : {};
      return {
        title: str(entry.title, 120),
        description: sanitizeRichText(entry.description, 2000),
        image: safeUrl(entry.image, 500) || '',
        fileUrl: safeUrl(entry.fileUrl, 500) || ''
      };
    })
    .filter((item) => item.title);

  const testimonials = (Array.isArray(input.testimonials) ? input.testimonials : [])
    .slice(0, 30)
    .map((item) => {
      const entry = isObject(item) ? item : {};
      return {
        name: str(entry.name, 100),
        role: str(entry.role, 100),
        quote: sanitizeRichText(entry.quote, 2000),
        source: safeUrl(entry.source, 500) || '',
        verified: Boolean(entry.verified)
      };
    })
    .filter((item) => item.name && item.quote);

  const promos = (Array.isArray(input.promos) ? input.promos : [])
    .slice(0, 100)
    .map((item, index) => sanitizePromo(item, index, errors));
  const promoSeen = new Set();
  promos.forEach((item, index) => {
    if (!item.code) return;
    if (promoSeen.has(item.code)) errors[`promos.${index}.code`] = 'Kode promo tidak boleh duplikat.';
    promoSeen.add(item.code);
  });

  const media = (Array.isArray(input.media) ? input.media : [])
    .slice(0, 200)
    .map((item, index) => sanitizeMedia(item, index, errors));
  const brochure = sanitizeBrochure(input.brochure, errors);

  const project = {
    slug: slug || base.slug,
    name,
    status,
    publishAt,
    preset,
    template,
    brand,
    pricing,
    siteplan,
    media,
    brochure,
    loveLetter,
    map,
    promo,
    promos,
    sections,
    seo,
    faq,
    legal,
    testimonials
  };

  return {
    ok: Object.keys(errors).length === 0,
    errors,
    project
  };
}

module.exports = {
  PRICE_MAX,
  SLUG_RE,
  PROMO_CODE_RE,
  SECTION_DEFS,
  SECTION_IDS,
  MEDIA_CATEGORIES,
  PRESETS,
  TEMPLATES,
  DEFAULT_PROJECT,
  DEFAULT_SECTIONS,
  sanitizeRichText,
  sanitizeSlug,
  sanitizeProject,
  sanitizePromo,
  sanitizeMedia,
  safeUrl
};
