'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawn } = require('node:child_process');

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'tpt-project-test-'));
process.env.DB_PATH = path.join(tmpDir, 'unit.db');

const schema = require('../config/project-schema');
const promoEngine = require('../config/promo-engine');
const motion = require('../config/motion-presets');
const db = require('../db');

function baseProject(overrides = {}) {
  return {
    ...JSON.parse(JSON.stringify(schema.DEFAULT_PROJECT)),
    ...overrides
  };
}

test('schema: default project valid and complete', () => {
  const result = schema.sanitizeProject(baseProject());
  assert.equal(result.ok, true, JSON.stringify(result.errors));
  assert.equal(result.project.slug, 'the-park-sukoharjo');
  assert.equal(result.project.sections.length, schema.SECTION_DEFS.length);
  assert.equal(result.project.pricing.basePrice, 645000000);
  assert.equal(result.project.preset, 'subtle');
  assert.equal(result.project.siteplan.mode, 'app');
});

test('schema: rejects invalid slug, price, coordinates, dates, and promo values', () => {
  const project = baseProject({
    slug: 'Bad Slug!',
    pricing: { ...schema.DEFAULT_PROJECT.pricing, basePrice: -1, downPaymentPct: 150, tenorYears: 0 },
    siteplan: {
      ...schema.DEFAULT_PROJECT.siteplan,
      points: [{ code: 'A1', x: 120, y: -5, w: 10, h: 10 }]
    },
    map: {
      ...schema.DEFAULT_PROJECT.map,
      center: { lat: 95, lng: 200 },
      pins: [{ name: 'Pin', lat: -91, lng: 181 }]
    },
    promos: [
      { code: 'x', label: '', type: 'percent', value: 130, quota: 2, used: 5, startsAt: '2026-12-31', endsAt: '2026-01-01' },
      { code: 'OK', label: 'Fixed', type: 'fixed', value: -5000, priority: 500 }
    ],
    faq: [{ question: 'Q', answer: '<p>ok</p>' }]
  });
  const result = schema.sanitizeProject(project);
  assert.equal(result.ok, false);
  for (const key of [
    'slug', 'pricing.basePrice', 'pricing.downPaymentPct', 'pricing.tenorYears',
    'siteplan.points.0.x', 'siteplan.points.0.y', 'map.center.lat', 'map.center.lng',
    'map.pins.0.lat', 'map.pins.0.lng', 'promos.0.code', 'promos.0.label', 'promos.0.value',
    'promos.0.used', 'promos.0.endsAt', 'promos.1.priority'
  ]) {
    assert.ok(result.errors[key], `expected error for ${key}`);
  }
});

test('schema: scheduled status requires publishAt', () => {
  const missing = schema.sanitizeProject(baseProject({ status: 'scheduled', publishAt: null }));
  assert.equal(missing.ok, false);
  assert.ok(missing.errors.publishAt);
  const valid = schema.sanitizeProject(baseProject({ status: 'scheduled', publishAt: '2026-12-31T10:00:00Z' }));
  assert.equal(valid.ok, true);
  assert.equal(valid.project.publishAt, '2026-12-31T10:00:00Z');
});

test('schema: rich text sanitizer strips scripts, events, and javascript URLs', () => {
  const dirty = '<p onclick="alert(1)">Halo <strong>calon penghuni</strong></p><script>alert(1)</script>'
    + '<img src=x onerror=alert(1)><a href="javascript:alert(1)">klik</a>'
    + '<a href="https://example.com" target="_blank">aman</a><iframe src="https://evil.test"></iframe>';
  const clean = schema.sanitizeRichText(dirty);
  assert.ok(!/script|onclick|onerror|javascript:|<img|<iframe/i.test(clean), clean);
  assert.ok(clean.includes('<strong>calon penghuni</strong>'));
  assert.ok(clean.includes('href="https://example.com"'));
  assert.ok(clean.includes('rel="noopener noreferrer"'));
});

test('schema: URL and tracking validators reject unsafe values', () => {
  assert.equal(schema.safeUrl('javascript:alert(1)', 200), null);
  assert.equal(schema.safeUrl('/assets/uploads/a.png', 200), '/assets/uploads/a.png');
  assert.equal(schema.safeUrl('https://example.com/peta', 200), 'https://example.com/peta');
  const project = baseProject({
    map: { ...schema.DEFAULT_PROJECT.map, embedUrl: 'javascript:alert(1)' },
    seo: { ...schema.DEFAULT_PROJECT.seo, trackingPixel: '<script>' }
  });
  const result = schema.sanitizeProject(project);
  assert.equal(result.project.map.embedUrl, '');
  assert.ok(result.errors['seo.trackingPixel']);
  assert.equal(result.project.brand.logo, 'assets/drive/logo-tpt.png');
});

test('promo engine: normalizeCode and parseBoundary', () => {
  assert.equal(promoEngine.normalizeCode(' cash-80 '), 'CASH-80');
  assert.equal(promoEngine.parseBoundary('2026-12-31', true), Date.parse('2026-12-31T23:59:59.999Z'));
  assert.equal(promoEngine.parseBoundary('2026-12-31', false), Date.parse('2026-12-31T00:00:00.000Z'));
  assert.equal(promoEngine.parseBoundary('2026-12-31T10:00:00Z', true), Date.parse('2026-12-31T10:00:00Z'));
  assert.equal(promoEngine.parseBoundary('not-a-date', true), null);
});

test('promo engine: effectiveStatus handles active, scheduled, expired, exhausted, inactive', () => {
  const now = Date.parse('2026-12-30T12:00:00Z');
  assert.equal(promoEngine.effectiveStatus({ active: false }, now), 'inactive');
  assert.equal(promoEngine.effectiveStatus({ active: true, startsAt: '2026-12-31T00:00:00Z' }, now), 'scheduled');
  assert.equal(promoEngine.effectiveStatus({ active: true, endsAt: '2026-12-29' }, now), 'expired');
  assert.equal(promoEngine.effectiveStatus({ active: true, quota: 5, used: 5 }, now), 'exhausted');
  assert.equal(promoEngine.effectiveStatus({ active: true, quota: 5, used: 4, endsAt: '2026-12-30' }, now), 'active');
  assert.equal(promoEngine.effectiveStatus({ active: true }, now), 'active');
});

test('promo engine: discount, unit targeting, and stacking plans', () => {
  const percent = { code: 'P10', type: 'percent', value: 10, active: true, priority: 2 };
  const fixed = { code: 'F50', type: 'fixed', value: 50000000, active: true, priority: 1 };
  assert.equal(promoEngine.discountFor(1000000000, percent), 100000000);
  assert.equal(promoEngine.discountFor(1000000000, fixed), 50000000);
  assert.equal(promoEngine.discountFor(30000000, fixed), 30000000);
  assert.equal(promoEngine.promoAppliesToUnit({ unitCodes: ['A.01'] }, 'a.01'), true);
  assert.equal(promoEngine.promoAppliesToUnit({ unitCodes: ['A.01'] }, 'B.02'), false);
  assert.equal(promoEngine.promoAppliesToUnit({ unitCodes: [] }, 'B.02'), true);

  const nonStackable = [
    { ...percent, stackable: false, value: 5 },
    { ...fixed, stackable: false, value: 20000000 }
  ];
  const single = promoEngine.bestPromoPlan(100000000, nonStackable, 'A.01');
  assert.equal(single.applied.length, 1);
  assert.equal(single.discount, 20000000);

  const stackable = [
    { code: 'A', type: 'percent', value: 10, active: true, stackable: true, priority: 2 },
    { code: 'B', type: 'fixed', value: 20000000, active: true, stackable: true, priority: 1 }
  ];
  const stacked = promoEngine.bestPromoPlan(100000000, stackable, 'A.01');
  assert.deepEqual(stacked.applied.map((item) => item.promo.code), ['A', 'B']);
  assert.equal(stacked.discount, 30000000);
  assert.equal(stacked.finalPrice, 70000000);

  const skipped = promoEngine.bestPromoPlan(100000000, [
    { code: 'X', type: 'fixed', value: 1000, active: true, startsAt: '2027-01-01' }
  ], 'A.01');
  assert.equal(skipped.applied.length, 0);
  assert.equal(skipped.finalPrice, 100000000);
});

test('schema: brochure seed validates with brochure template and structured data', () => {
  const seed = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'config', 'projects', 'andara-property-klaten.json'), 'utf8'));
  const result = schema.sanitizeProject(seed);
  assert.equal(result.ok, true, JSON.stringify(result.errors));
  const project = result.project;
  assert.equal(project.template, 'brochure');
  assert.equal(project.slug, 'andara-property-klaten');
  assert.equal(project.brochure.startPrice, 166000000);
  assert.equal(project.brochure.locations.length, 5);
  assert.equal(project.brochure.locations.reduce((total, loc) => total + loc.units.length, 0), 14);
  assert.equal(project.brochure.locations[0].amenities[0].name, 'RSIA Aisyiyah Klaten');
  assert.equal(project.brochure.whyNow.socialValue, '19/22');

  const invalid = JSON.parse(JSON.stringify(seed));
  invalid.template = 'unknown';
  invalid.brochure.periodStart = '2026-12-31';
  invalid.brochure.periodEnd = '2026-12-01';
  invalid.brochure.locations[0].units[0].cash = -1;
  const bad = schema.sanitizeProject(invalid);
  assert.equal(bad.ok, false);
  assert.equal(bad.project.template, 'estate');
  assert.ok(bad.errors['brochure.periodEnd']);
  assert.ok(bad.errors['brochure.locations.0.units.0.cash']);
});

test('motion presets: normalize and apply tokens to fake element', () => {
  assert.equal(motion.normalizePreset('expressive'), 'expressive');
  assert.equal(motion.normalizePreset('unknown'), 'subtle');
  const attrs = {};
  const props = {};
  const fake = {
    setAttribute: (key, value) => { attrs[key] = value; },
    style: { setProperty: (key, value) => { props[key] = value; } }
  };
  const result = motion.applyToElement(fake, 'expressive');
  assert.equal(attrs['data-motion'], 'expressive');
  assert.equal(result.tokens.timeScale, 1);
  assert.equal(props['--motion-fast'], '180ms');
  assert.equal(motion.PRESETS.off.base, '1ms');
});

test('db: seed, migration, clone with units, snapshot/restore, and promo/media rows', () => {
  db.openDatabase();
  try {
    const projects = db.listProjects();
    assert.equal(projects.length, 2);
    const source = db.getProjectBySlug('the-park-sukoharjo');
    assert.equal(source.id, 1);
    assert.equal(source.slug, 'the-park-sukoharjo');
    assert.equal(source.status, 'published');
    assert.equal(db.getPublicLots(1).length, 31);
    assert.equal(source.promos.length, 1);
    assert.equal(source.promos[0].active, false);

    const cloned = db.cloneProject(1, { slug: 'clone-benchmark', name: 'Clone Benchmark', copyUnits: true });
    assert.equal(cloned.slug, 'clone-benchmark');
    assert.equal(cloned.status, 'draft');
    assert.equal(db.getPublicProject('clone-benchmark'), null);
    assert.equal(db.getPublicLots(cloned.id).length, 31);

    const updated = db.updateLot('nagoya', 'B.02', { status: 'Booking' }, cloned.id);
    assert.equal(updated.status, 'Booking');
    assert.equal(db.getLot('nagoya', 'B.02', 1).status, 'Tersedia');

    const snapshot = db.createProjectSnapshot(cloned.id, 'Awal');
    assert.ok(snapshot.id > 0);
    const edited = { ...cloned, name: 'Clone Edited', promos: [], media: [] };
    db.updateProject(cloned.id, edited);
    assert.equal(db.getProjectById(cloned.id).name, 'Clone Edited');
    const restored = db.restoreProjectSnapshot(cloned.id, snapshot.id);
    assert.equal(restored.name, 'Clone Benchmark');
    assert.equal(restored.promos.length, 1);

    const promo = db.createProjectPromo(cloned.id, {
      code: 'HEMAT50', label: 'Hemat 50 juta', type: 'fixed', value: 50000000,
      quota: 3, used: 0, startsAt: null, endsAt: '2027-01-31', priority: 2,
      stackable: true, active: true, unitCodes: ['A.01'], badge: 'Hemat'
    });
    assert.equal(promo.code, 'HEMAT50');
    assert.ok(db.getProjectPromo(promo.id));
    const second = db.createProjectPromo(cloned.id, {
      code: 'HEMAT10', label: 'Hemat 10 persen', type: 'percent', value: 10,
      quota: 0, used: 0, startsAt: null, endsAt: null, priority: 1,
      stackable: false, active: true, unitCodes: [], badge: ''
    });
    assert.equal(db.getProjectById(cloned.id).promos.length, 3);
    db.deleteProjectPromo(promo.id);
    db.deleteProjectPromo(second.id);
    assert.equal(db.getProjectById(cloned.id).promos.length, 1);

    const media = db.createProjectMedia(cloned.id, {
      url: '/assets/uploads/clone/test.png', alt: 'Test', category: 'fasilitas', sortOrder: 1, active: true
    });
    assert.equal(media.category, 'fasilitas');
    assert.equal(db.listProjectMedia(cloned.id).length, 1);
    db.deleteProjectMedia(media.id);
    assert.equal(db.listProjectMedia(cloned.id).length, 0);
  } finally {
    db.closeDatabase();
  }
});

function startServer(port, dbPath) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, ['--no-warnings', 'server.js'], {
      cwd: path.join(__dirname, '..'),
      env: {
        ...process.env,
        PORT: String(port),
        HOST: '127.0.0.1',
        DB_PATH: dbPath,
        ADMIN_USERNAME: 'admin',
        ADMIN_PASSWORD: 'admin123'
      },
      stdio: ['ignore', 'pipe', 'pipe']
    });
    let stdout = '';
    let stderr = '';
    const timer = setTimeout(() => {
      child.kill();
      reject(new Error(`server start timeout: ${stdout} ${stderr}`));
    }, 15000);
    child.stdout.on('data', (chunk) => {
      stdout += chunk.toString();
      if (stdout.includes('berjalan di')) {
        clearTimeout(timer);
        resolve(child);
      }
    });
    child.stderr.on('data', (chunk) => { stderr += chunk.toString(); });
    child.on('exit', (code) => {
      if (code !== null && code !== 0) {
        clearTimeout(timer);
        reject(new Error(`server exited ${code}: ${stderr}`));
      }
    });
  });
}

test('http: public project bootstrap and admin project flow', async () => {
  const port = 42000 + Math.floor(Math.random() * 1500);
  const httpDb = path.join(tmpDir, 'http.db');
  const child = await startServer(port, httpDb);
  const base = `http://127.0.0.1:${port}`;
  const origin = base;
  let cookie = '';

  async function request(pathname, options = {}) {
    const headers = { Accept: 'application/json', ...(options.headers || {}) };
    if (options.body !== undefined) headers['Content-Type'] = 'application/json';
    if (options.method && options.method !== 'GET') headers.Origin = origin;
    if (cookie) headers.Cookie = cookie;
    const response = await fetch(base + pathname, {
      method: options.method || 'GET',
      headers,
      body: options.body !== undefined ? JSON.stringify(options.body) : undefined
    });
    const setCookie = response.headers.get('set-cookie');
    if (setCookie) cookie = setCookie.split(';')[0];
    const text = await response.text();
    let json = null;
    try { json = JSON.parse(text); } catch (_) { /* script or html */ }
    return { status: response.status, json, text };
  }

  try {
    const bootstrap = await request('/api/project.js');
    assert.equal(bootstrap.status, 200);
    assert.match(bootstrap.text, /window\.TPT_BOOTSTRAP_PROJECT = \{/);
    assert.match(bootstrap.text, /andara-property-klaten/);
    assert.match(bootstrap.text, /"template":"brochure"/);

    const publicProject = await request('/api/project?slug=the-park-sukoharjo');
    assert.equal(publicProject.status, 200);
    assert.equal(publicProject.json.project.slug, 'the-park-sukoharjo');
    assert.equal(publicProject.json.project.promos.length, 0, 'inactive promo is hidden publicly');

    const brochureProject = await request('/api/project?slug=andara-property-klaten');
    assert.equal(brochureProject.status, 200);
    assert.equal(brochureProject.json.project.template, 'brochure');
    assert.equal(brochureProject.json.project.brochure.locations.length, 5);

    const home = await fetch(`${base}/`);
    assert.equal(home.status, 200);
    const html = await home.text();
    assert.ok(html.includes('brochure.js'));

    const legacy = await fetch(`${base}/index.html`);
    assert.equal(legacy.status, 200);
    const legacyHtml = await legacy.text();
    assert.ok(legacyHtml.includes('/api/project.js'));
    assert.ok(legacyHtml.includes('project-runtime.js?v=20261230_project_layer'));
    assert.ok(legacyHtml.includes('motion.css?v=20261230_project_layer'));

    const brochure = await fetch(`${base}/brochure.html`);
    assert.equal(brochure.status, 200);
    const brochureHtml = await brochure.text();
    assert.ok(brochureHtml.includes('/api/project.js'));
    assert.ok(brochureHtml.includes('brochure.js'));

    const unauth = await request('/api/admin/projects');
    assert.equal(unauth.status, 401);

    const badLogin = await request('/api/admin/login', { method: 'POST', body: { username: 'admin', password: 'salah' } });
    assert.equal(badLogin.status, 401);

    const login = await request('/api/admin/login', { method: 'POST', body: { username: 'admin', password: 'admin123' } });
    assert.equal(login.status, 200);
    assert.match(cookie, /^tpt_admin=/);

    const list = await request('/api/admin/projects');
    assert.equal(list.status, 200);
    assert.equal(list.json.projects.length, 2);

    const detail = await request('/api/admin/projects/1');
    assert.equal(detail.status, 200);
    const project = detail.json.project;

    const invalid = JSON.parse(JSON.stringify(project));
    invalid.pricing.basePrice = -5;
    invalid.promos = [{ code: 'X', label: 'Bad', type: 'percent', value: 150 }];
    const badSave = await request('/api/admin/projects/1', { method: 'PUT', body: { project: invalid } });
    assert.equal(badSave.status, 400);
    assert.equal(badSave.json.error.code, 'validation_failed');
    assert.ok(badSave.json.error.fields['pricing.basePrice']);
    assert.ok(badSave.json.error.fields['promos.0.value']);

    const edited = JSON.parse(JSON.stringify(project));
    edited.name = 'The Park Townhouse Updated';
    edited.promos = [{
      code: 'CASH80', label: 'Diskon Cash Keras s.d Rp 80 Jt', type: 'fixed', value: 80000000,
      quota: 10, used: 0, startsAt: null, endsAt: '2027-12-31', priority: 3,
      stackable: false, active: true, unitCodes: [], badge: 'Promo Cash'
    }];
    edited.faq = [{ category: 'umum', question: 'Apakah ada KPR?', answer: '<p>Ada, <strong>simulasi</strong> tersedia.</p><script>x</script>' }];
    const saved = await request('/api/admin/projects/1', { method: 'PUT', body: { project: edited } });
    assert.equal(saved.status, 200, saved.text);
    assert.equal(saved.json.project.name, 'The Park Townhouse Updated');
    assert.equal(saved.json.project.promos.length, 1);
    assert.ok(!/script/i.test(saved.json.project.faq[0].answer));

    const afterSave = await request('/api/project?slug=the-park-sukoharjo');
    assert.equal(afterSave.status, 200);
    assert.equal(afterSave.json.project.promos.length, 1);
    assert.equal(afterSave.json.project.promos[0].status, 'active');

    const draftClone = await request('/api/admin/projects/1/clone', {
      method: 'POST', body: { slug: 'clone-http', name: 'Clone HTTP', copyUnits: false }
    });
    assert.equal(draftClone.status, 201);
    const cloneId = draftClone.json.project.id;
    assert.equal(draftClone.json.project.status, 'draft');

    const draftPublic = await request('/api/project?slug=clone-http');
    assert.equal(draftPublic.status, 404);

    const published = await request(`/api/admin/projects/${cloneId}/publish`, { method: 'POST', body: {} });
    assert.equal(published.status, 200);
    assert.equal(published.json.project.status, 'published');
    const clonePublic = await request('/api/project?slug=clone-http');
    assert.equal(clonePublic.status, 200);

    const exportData = await request(`/api/admin/projects/${cloneId}/export`);
    assert.equal(exportData.status, 200);
    assert.equal(exportData.json.project.slug, 'clone-http');
    assert.equal(exportData.json.schemaVersion, 1);

    const importData = await request('/api/admin/projects/import', {
      method: 'POST', body: { project: { ...exportData.json.project, slug: 'import-http', name: 'Import HTTP' } }
    });
    assert.equal(importData.status, 201);
    assert.equal(importData.json.project.slug, 'import-http');

    const importConflict = await request('/api/admin/projects/import', {
      method: 'POST', body: { project: { ...exportData.json.project, slug: 'import-http' } }
    });
    assert.equal(importConflict.status, 409);

    const snapshots = await request(`/api/admin/projects/${cloneId}/snapshots`);
    assert.equal(snapshots.status, 200);
    assert.ok(snapshots.json.snapshots.length >= 1);
    const manualSnapshot = await request(`/api/admin/projects/${cloneId}/snapshots`, {
      method: 'POST', body: { label: 'Manual test' }
    });
    assert.equal(manualSnapshot.status, 201);

    const promoBad = await request('/api/admin/projects/1/promos', {
      method: 'POST', body: { code: 'BAD', label: 'Bad', type: 'percent', value: 150 }
    });
    assert.equal(promoBad.status, 400);

    const promoGood = await request('/api/admin/projects/1/promos', {
      method: 'POST', body: {
        code: 'HEMAT50', label: 'Hemat 50 juta', type: 'fixed', value: 50000000,
        quota: 5, used: 0, startsAt: null, endsAt: '2027-01-31', priority: 1,
        stackable: true, active: true, unitCodes: [], badge: 'Hemat'
      }
    });
    assert.equal(promoGood.status, 201, promoGood.text);
    const promoId = promoGood.json.promo.id;
    const promoPatch = await request(`/api/admin/promos/${promoId}`, {
      method: 'PATCH', body: { used: 5 }
    });
    assert.equal(promoPatch.status, 200);
    assert.equal(promoPatch.json.promo.status, 'exhausted');
    const promoDelete = await request(`/api/admin/promos/${promoId}`, { method: 'DELETE' });
    assert.equal(promoDelete.status, 200);

    const uploadBad = await fetch(`${base}/api/admin/projects/1/media/upload?filename=x.png`, {
      method: 'POST',
      headers: { 'Content-Type': 'image/png', Origin: origin, Cookie: cookie },
      body: Buffer.from('not really a png')
    });
    assert.equal(uploadBad.status, 400);

    const pngBytes = Buffer.from('89504e470d0a1a0a0000000d49484452000000010000000108060000001f15c489', 'hex');
    const uploadGood = await fetch(`${base}/api/admin/projects/1/media/upload?filename=test.png&alt=Test&category=fasilitas`, {
      method: 'POST',
      headers: { 'Content-Type': 'image/png', Origin: origin, Cookie: cookie },
      body: pngBytes
    });
    const uploadJson = await uploadGood.json();
    assert.equal(uploadGood.status, 201, JSON.stringify(uploadJson));
    assert.match(uploadJson.media.url, /^\/assets\/uploads\/the-park-sukoharjo\/test-/);
    const uploadedPath = path.join(__dirname, '..', uploadJson.media.url.replace(/^\//, ''));
    assert.ok(fs.existsSync(uploadedPath));
    fs.rmSync(path.dirname(uploadedPath), { recursive: true, force: true });
  } finally {
    if (cookie) {
      await fetch(`${base}/api/admin/logout`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Origin: origin, Cookie: cookie },
        body: '{}'
      }).catch(() => {});
    }
    child.kill();
    await new Promise((resolve) => {
      child.once('exit', resolve);
      setTimeout(resolve, 1500);
    });
  }
});
