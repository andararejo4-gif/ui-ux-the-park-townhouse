const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { DatabaseSync } = require('node:sqlite');

const DB_PATH = process.env.DB_PATH || path.join(__dirname, 'data', 'app.db');
const PROJECT_SEED_DIR = path.join(__dirname, 'config', 'projects');
const DEFAULT_PROJECT_ID = 1;
const SEED_VERSION = '2';
const PRICELIST_VERSION = '2026-12-desember-r2';
const ADMIN_USERNAME = process.env.ADMIN_USERNAME || 'admin';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';

// Base price = Pricelist Konsumen Desember 2026 (PDF), eco_* = Opsi Downgrade (Excel Miss Fika).
const SEED_LOTS = [
  { cluster: 'nagoya', code: 'A.02', lt: 88, lb: 95, ck: 990000000, ct12: 1040000000, ct24: 1139000000, kpr: 1040000000, eco_ck: 895000000, eco_ct12: 940000000, eco_ct24: 1030000000, eco_kpr: 940000000 },
  { cluster: 'nagoya', code: 'A.03', lt: 88, lb: 95, ck: 975000000, ct12: 1024000000, ct24: 1122000000, kpr: 1024000000, eco_ck: 880000000, eco_ct12: 924000000, eco_ct24: 1012000000, eco_kpr: 924000000 },
  { cluster: 'nagoya', code: 'A.04', lt: 88, lb: 95, ck: 955000000, ct12: 1003000000, ct24: 1099000000, kpr: 1003000000, eco_ck: 860000000, eco_ct12: 903000000, eco_ct24: 989000000, eco_kpr: 903000000 },
  { cluster: 'nagoya', code: 'A.05', lt: 88, lb: 95, ck: 860000000, ct12: 903000000, ct24: 989000000, kpr: 903000000, eco_ck: 860000000, eco_ct12: 903000000, eco_ct24: 989000000, eco_kpr: 903000000 },
  { cluster: 'nagoya', code: 'A.06', lt: 88, lb: 95, ck: 860000000, ct12: 903000000, ct24: 989000000, kpr: 903000000, eco_ck: 860000000, eco_ct12: 903000000, eco_ct24: 989000000, eco_kpr: 903000000 },
  { cluster: 'nagoya', code: 'A.07', lt: 88, lb: 95, ck: 955000000, ct12: 1003000000, ct24: 1099000000, kpr: 1003000000, eco_ck: 860000000, eco_ct12: 903000000, eco_ct24: 989000000, eco_kpr: 903000000 },
  { cluster: 'nagoya', code: 'A.08', lt: 88, lb: 95, ck: 985000000, ct12: 1035000000, ct24: 1133000000, kpr: 1035000000, eco_ck: 890000000, eco_ct12: 935000000, eco_ct24: 1024000000, eco_kpr: 935000000 },
  { cluster: 'nagoya', code: 'A.09', lt: 88, lb: 95, ck: 1005000000, ct12: 1056000000, ct24: 1156000000, kpr: 1056000000, eco_ck: 905000000, eco_ct12: 951000000, eco_ct24: 1041000000, eco_kpr: 951000000 },
  { cluster: 'nagoya', code: 'B.02', lt: 63, lb: 75, ck: 698000000, ct12: 733000000, ct24: 803000000, kpr: 733000000, eco_ck: 645000000, eco_ct12: 678000000, eco_ct24: 742000000, eco_kpr: 678000000 },
  { cluster: 'nagoya', code: 'B.03', lt: 63, lb: 75, ck: 698000000, ct12: 733000000, ct24: 803000000, kpr: 733000000, eco_ck: 645000000, eco_ct12: 678000000, eco_ct24: 742000000, eco_kpr: 678000000 },
  { cluster: 'nagoya', code: 'B.04', lt: 63, lb: 75, ck: 698000000, ct12: 733000000, ct24: 803000000, kpr: 733000000, eco_ck: 645000000, eco_ct12: 678000000, eco_ct24: 742000000, eco_kpr: 678000000 },
  { cluster: 'nagoya', code: 'B.05', lt: 99, lb: 110, ck: 990000000, ct12: 1040000000, ct24: 1139000000, kpr: 1040000000, eco_ck: 990000000, eco_ct12: 1040000000, eco_ct24: 1139000000, eco_kpr: 1040000000 },
  { cluster: 'nagoya', code: 'B.06', lt: 99, lb: 110, ck: 1120000000, ct12: 1176000000, ct24: 1288000000, kpr: 1176000000, eco_ck: 1005000000, eco_ct12: 1056000000, eco_ct24: 1156000000, eco_kpr: 1056000000 },
  { cluster: 'nagoya', code: 'B.07', lt: 99, lb: 110, ck: 1175000000, ct12: 1234000000, ct24: 1352000000, kpr: 1234000000, eco_ck: 1055000000, eco_ct12: 1108000000, eco_ct24: 1214000000, eco_kpr: 1108000000 },
  { cluster: 'osaka', code: 'A.01', lt: 90, lb: 95, ck: 1030000000, ct12: 1082000000, ct24: 1185000000, kpr: 1082000000, eco_ck: 935000000, eco_ct12: 982000000, eco_ct24: 1076000000, eco_kpr: 982000000 },
  { cluster: 'osaka', code: 'A.02', lt: 90, lb: 95, ck: 1000000000, ct12: 1050000000, ct24: 1150000000, kpr: 1050000000, eco_ck: 900000000, eco_ct12: 945000000, eco_ct24: 1035000000, eco_kpr: 945000000 },
  { cluster: 'osaka', code: 'A.03', lt: 90, lb: 95, ck: 900000000, ct12: 945000000, ct24: 1035000000, kpr: 945000000, eco_ck: 900000000, eco_ct12: 945000000, eco_ct24: 1035000000, eco_kpr: 945000000 },
  { cluster: 'osaka', code: 'A.04', lt: 90, lb: 95, ck: 1000000000, ct12: 1050000000, ct24: 1150000000, kpr: 1050000000, eco_ck: 900000000, eco_ct12: 945000000, eco_ct24: 1035000000, eco_kpr: 945000000 },
  { cluster: 'osaka', code: 'A.05', lt: 90, lb: 95, ck: 1030000000, ct12: 1082000000, ct24: 1185000000, kpr: 1082000000, eco_ck: 935000000, eco_ct12: 982000000, eco_ct24: 1076000000, eco_kpr: 982000000 },
  { cluster: 'osaka', code: 'A.06', lt: 100, lb: 95, ck: 1100000000, ct12: 1155000000, ct24: 1265000000, kpr: 1155000000, eco_ck: 1005000000, eco_ct12: 1056000000, eco_ct24: 1156000000, eco_kpr: 1056000000 },
  { cluster: 'osaka', code: 'A.07', lt: 100, lb: 95, ck: 970000000, ct12: 1019000000, ct24: 1116000000, kpr: 1019000000, eco_ck: 970000000, eco_ct12: 1019000000, eco_ct24: 1116000000, eco_kpr: 1019000000 },
  { cluster: 'osaka', code: 'A.08', lt: 110, lb: 110, ck: 1080000000, ct12: 1134000000, ct24: 1242000000, kpr: 1134000000, eco_ck: 1080000000, eco_ct12: 1134000000, eco_ct24: 1242000000, eco_kpr: 1134000000 },
  { cluster: 'osaka', code: 'A.09', lt: 110, lb: 110, ck: 1235000000, ct12: 1297000000, ct24: 1421000000, kpr: 1297000000, eco_ck: 1115000000, eco_ct12: 1171000000, eco_ct24: 1283000000, eco_kpr: 1171000000 },
  { cluster: 'tokyo', code: 'B.01', lt: 90, lb: 95, ck: 1030000000, ct12: 1082000000, ct24: 1185000000, kpr: 1082000000, eco_ck: 935000000, eco_ct12: 982000000, eco_ct24: 1076000000, eco_kpr: 982000000 },
  { cluster: 'tokyo', code: 'B.02', lt: 90, lb: 95, ck: 1010000000, ct12: 1061000000, ct24: 1162000000, kpr: 1061000000, eco_ck: 910000000, eco_ct12: 956000000, eco_ct24: 1047000000, eco_kpr: 956000000 },
  { cluster: 'tokyo', code: 'B.03', lt: 93, lb: 75, ck: 830000000, ct12: 872000000, ct24: 955000000, kpr: 872000000, eco_ck: 835000000, eco_ct12: 877000000, eco_ct24: 961000000, eco_kpr: 877000000 },
  { cluster: 'tokyo', code: 'B.04', lt: 90, lb: 95, ck: 1030000000, ct12: 1082000000, ct24: 1185000000, kpr: 1082000000, eco_ck: 935000000, eco_ct12: 982000000, eco_ct24: 1076000000, eco_kpr: 982000000 },
  { cluster: 'tokyo', code: 'B.05', lt: 90, lb: 95, ck: 1010000000, ct12: 1061000000, ct24: 1162000000, kpr: 1061000000, eco_ck: 910000000, eco_ct12: 956000000, eco_ct24: 1047000000, eco_kpr: 956000000 },
  { cluster: 'tokyo', code: 'B.06', lt: 90, lb: 95, ck: 910000000, ct12: 956000000, ct24: 1047000000, kpr: 956000000, eco_ck: 910000000, eco_ct12: 956000000, eco_ct24: 1047000000, eco_kpr: 956000000 },
  { cluster: 'tokyo', code: 'B.07', lt: 125, lb: 95, ck: 1170000000, ct12: 1229000000, ct24: 1346000000, kpr: 1229000000, eco_ck: 1070000000, eco_ct12: 1124000000, eco_ct24: 1231000000, eco_kpr: 1124000000 },
  // Unit lama yang sudah terjual, hanya ada di katalog/siteplan.
  { cluster: 'nagoya', code: 'A.01', lt: 88, lb: 60, ck: 0, ct12: 0, ct24: 0, kpr: 0, eco_ck: 0, eco_ct12: 0, eco_ct24: 0, eco_kpr: 0, status: 'Terjual' }
];

let db = null;

function nowIso() {
  return new Date().toISOString();
}

function hashPassword(password, salt) {
  return crypto.scryptSync(password, salt, 64).toString('hex');
}

function makeSalt() {
  return crypto.randomBytes(16).toString('hex');
}

function openDatabase() {
  if (db) return db;
  fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
  db = new DatabaseSync(DB_PATH);
  db.exec('PRAGMA journal_mode = WAL');
  db.exec('PRAGMA foreign_keys = ON');
  db.exec('PRAGMA busy_timeout = 5000');
  db.exec(`
    CREATE TABLE IF NOT EXISTS lots (
      id INTEGER PRIMARY KEY,
      project_id INTEGER NOT NULL DEFAULT 1,
      cluster TEXT NOT NULL CHECK (cluster IN ('nagoya','osaka','tokyo')),
      code TEXT NOT NULL,
      lt INTEGER NOT NULL,
      lb INTEGER NOT NULL,
      ck INTEGER NOT NULL,
      ct12 INTEGER NOT NULL,
      ct24 INTEGER NOT NULL,
      kpr INTEGER NOT NULL,
      eco_ck INTEGER NOT NULL DEFAULT 0,
      eco_ct12 INTEGER NOT NULL DEFAULT 0,
      eco_ct24 INTEGER NOT NULL DEFAULT 0,
      eco_kpr INTEGER NOT NULL DEFAULT 0,
      price_million INTEGER NOT NULL,
      status TEXT NOT NULL DEFAULT 'Tersedia' CHECK (status IN ('Tersedia','Booking','Terjual')),
      note TEXT NOT NULL DEFAULT '',
      updated_at TEXT NOT NULL,
      UNIQUE (project_id, cluster, code)
    );
    CREATE TABLE IF NOT EXISTS projects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','published','scheduled')),
      preset TEXT NOT NULL DEFAULT 'subtle' CHECK (preset IN ('subtle','expressive','off')),
      config_json TEXT NOT NULL,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS project_promos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      project_id INTEGER NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
      code TEXT NOT NULL,
      label TEXT NOT NULL,
      type TEXT NOT NULL CHECK (type IN ('percent','fixed')),
      value INTEGER NOT NULL,
      quota INTEGER NOT NULL DEFAULT 0,
      used INTEGER NOT NULL DEFAULT 0,
      starts_at TEXT,
      ends_at TEXT,
      priority INTEGER NOT NULL DEFAULT 0,
      stackable INTEGER NOT NULL DEFAULT 0,
      active INTEGER NOT NULL DEFAULT 1,
      unit_codes TEXT NOT NULL DEFAULT '[]',
      badge TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      UNIQUE (project_id, code)
    );
    CREATE TABLE IF NOT EXISTS project_media (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      project_id INTEGER NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
      url TEXT NOT NULL,
      alt TEXT NOT NULL DEFAULT '',
      category TEXT NOT NULL DEFAULT 'fasilitas',
      sort_order INTEGER NOT NULL DEFAULT 0,
      active INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS project_snapshots (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      project_id INTEGER NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
      label TEXT NOT NULL DEFAULT '',
      config_json TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS admins (
      id INTEGER PRIMARY KEY,
      username TEXT UNIQUE NOT NULL,
      pass_hash TEXT NOT NULL,
      salt TEXT NOT NULL,
      must_change_password INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS sessions (
      token_hash TEXT PRIMARY KEY,
      admin_id INTEGER NOT NULL REFERENCES admins(id) ON DELETE CASCADE,
      created_at TEXT NOT NULL,
      expires_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS meta (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS visitor_saved_units (
      session_id TEXT NOT NULL,
      unit_id TEXT NOT NULL,
      cluster TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL,
      PRIMARY KEY (session_id, unit_id)
    );
    CREATE TABLE IF NOT EXISTS visitor_cache (
      session_id TEXT PRIMARY KEY,
      first_seen_at TEXT NOT NULL,
      last_seen_at TEXT NOT NULL,
      visit_count INTEGER NOT NULL DEFAULT 0,
      first_path TEXT NOT NULL DEFAULT '/',
      last_path TEXT NOT NULL DEFAULT '/',
      last_referrer TEXT NOT NULL DEFAULT '',
      device_type TEXT NOT NULL DEFAULT 'unknown',
      user_agent TEXT NOT NULL DEFAULT ''
    );
    CREATE TABLE IF NOT EXISTS site_visits (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      session_id TEXT NOT NULL,
      visited_at TEXT NOT NULL,
      path TEXT NOT NULL DEFAULT '/',
      referrer TEXT NOT NULL DEFAULT '',
      device_type TEXT NOT NULL DEFAULT 'unknown'
    );
    CREATE TABLE IF NOT EXISTS customers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      pass_hash TEXT NOT NULL,
      salt TEXT NOT NULL,
      name TEXT NOT NULL DEFAULT '',
      phone TEXT NOT NULL,
      address TEXT NOT NULL,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS customer_sessions (
      token_hash TEXT PRIMARY KEY,
      customer_id INTEGER NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
      created_at TEXT NOT NULL,
      expires_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_lots_cluster ON lots(cluster);
    CREATE INDEX IF NOT EXISTS idx_projects_slug ON projects(slug);
    CREATE INDEX IF NOT EXISTS idx_project_promos_project ON project_promos(project_id);
    CREATE INDEX IF NOT EXISTS idx_project_media_project ON project_media(project_id);
    CREATE INDEX IF NOT EXISTS idx_project_snapshots_project ON project_snapshots(project_id);
    CREATE INDEX IF NOT EXISTS idx_sessions_expiry ON sessions(expires_at);
    CREATE INDEX IF NOT EXISTS idx_visitor_saved_session ON visitor_saved_units(session_id);
    CREATE INDEX IF NOT EXISTS idx_site_visits_visited ON site_visits(visited_at);
    CREATE INDEX IF NOT EXISTS idx_site_visits_session ON site_visits(session_id);
    CREATE INDEX IF NOT EXISTS idx_customer_sessions_expiry ON customer_sessions(expires_at);
  `);
  ensureLotColumns();
  ensureLotsProjectSchema();
  ensureCustomerColumns();
  seedLots();
  applyDecemberPricelist();
  seedAdmin();
  seedProject();
  return db;
}

function ensureLotsProjectSchema() {
  const row = db.prepare("SELECT sql FROM sqlite_master WHERE type = 'table' AND name = 'lots'").get();
  const sql = row ? String(row.sql || '') : '';
  if (/project_id/.test(sql) && /UNIQUE\s*\(\s*project_id\s*,\s*cluster\s*,\s*code\s*\)/i.test(sql)) {
    const columns = db.prepare('PRAGMA table_info(lots)').all().map((column) => column.name);
    if (columns.includes('project_id')) return;
  }
  db.exec('PRAGMA foreign_keys = OFF');
  db.exec('BEGIN IMMEDIATE');
  try {
    db.exec(`
      CREATE TABLE lots_migrated (
        id INTEGER PRIMARY KEY,
        project_id INTEGER NOT NULL DEFAULT 1,
        cluster TEXT NOT NULL CHECK (cluster IN ('nagoya','osaka','tokyo')),
        code TEXT NOT NULL,
        lt INTEGER NOT NULL,
        lb INTEGER NOT NULL,
        ck INTEGER NOT NULL,
        ct12 INTEGER NOT NULL,
        ct24 INTEGER NOT NULL,
        kpr INTEGER NOT NULL,
        eco_ck INTEGER NOT NULL DEFAULT 0,
        eco_ct12 INTEGER NOT NULL DEFAULT 0,
        eco_ct24 INTEGER NOT NULL DEFAULT 0,
        eco_kpr INTEGER NOT NULL DEFAULT 0,
        price_million INTEGER NOT NULL,
        status TEXT NOT NULL DEFAULT 'Tersedia' CHECK (status IN ('Tersedia','Booking','Terjual')),
        note TEXT NOT NULL DEFAULT '',
        updated_at TEXT NOT NULL,
        UNIQUE (project_id, cluster, code)
      );
      INSERT OR IGNORE INTO lots_migrated
        (id, project_id, cluster, code, lt, lb, ck, ct12, ct24, kpr, eco_ck, eco_ct12, eco_ct24, eco_kpr, price_million, status, note, updated_at)
      SELECT id, 1, cluster, code, lt, lb, ck, ct12, ct24, kpr,
        COALESCE(eco_ck, 0), COALESCE(eco_ct12, 0), COALESCE(eco_ct24, 0), COALESCE(eco_kpr, 0),
        price_million, status, note, updated_at
      FROM lots;
      DROP TABLE lots;
      ALTER TABLE lots_migrated RENAME TO lots;
      CREATE INDEX IF NOT EXISTS idx_lots_cluster ON lots(cluster);
    `);
    db.exec('COMMIT');
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  } finally {
    db.exec('PRAGMA foreign_keys = ON');
  }
}

function splitProjectConfig(project) {
  const copy = JSON.parse(JSON.stringify(project || {}));
  delete copy.promos;
  delete copy.media;
  delete copy.id;
  delete copy.createdAt;
  delete copy.updatedAt;
  return copy;
}

function mapPromoRow(row) {
  let unitCodes = [];
  try {
    const parsed = JSON.parse(row.unit_codes || '[]');
    if (Array.isArray(parsed)) unitCodes = parsed;
  } catch (_) { /* ignore corrupt row */ }
  return {
    id: row.id,
    code: row.code,
    label: row.label,
    type: row.type,
    value: row.value,
    quota: row.quota,
    used: row.used,
    startsAt: row.starts_at || null,
    endsAt: row.ends_at || null,
    priority: row.priority,
    stackable: Boolean(row.stackable),
    active: Boolean(row.active),
    unitCodes,
    badge: row.badge || ''
  };
}

function mapMediaRow(row) {
  return {
    id: row.id,
    url: row.url,
    alt: row.alt,
    category: row.category,
    sortOrder: row.sort_order,
    active: Boolean(row.active)
  };
}

function listProjectPromos(projectId) {
  return db.prepare('SELECT * FROM project_promos WHERE project_id = ? ORDER BY priority DESC, id ASC')
    .all(projectId).map(mapPromoRow);
}

function listProjectMedia(projectId) {
  return db.prepare('SELECT * FROM project_media WHERE project_id = ? ORDER BY sort_order ASC, id ASC')
    .all(projectId).map(mapMediaRow);
}

function hydrateProject(row) {
  if (!row) return null;
  let config = {};
  try {
    config = JSON.parse(row.config_json || '{}');
  } catch (_) {
    config = {};
  }
  return {
    ...config,
    id: row.id,
    slug: row.slug,
    name: row.name,
    status: row.status,
    preset: row.preset,
    promos: listProjectPromos(row.id),
    media: listProjectMedia(row.id),
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

function insertProjectChildren(projectId, project) {
  const stamp = nowIso();
  const promoInsert = db.prepare(`
    INSERT INTO project_promos
      (project_id, code, label, type, value, quota, used, starts_at, ends_at, priority, stackable, active, unit_codes, badge, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  for (const promo of Array.isArray(project.promos) ? project.promos : []) {
    promoInsert.run(
      projectId, promo.code, promo.label, promo.type, promo.value, promo.quota || 0, promo.used || 0,
      promo.startsAt || null, promo.endsAt || null, promo.priority || 0, promo.stackable ? 1 : 0,
      promo.active === false ? 0 : 1, JSON.stringify(Array.isArray(promo.unitCodes) ? promo.unitCodes : []),
      promo.badge || '', stamp, stamp
    );
  }
  const mediaInsert = db.prepare(`
    INSERT INTO project_media (project_id, url, alt, category, sort_order, active, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);
  for (const media of Array.isArray(project.media) ? project.media : []) {
    mediaInsert.run(
      projectId, media.url, media.alt || '', media.category || 'lainnya', media.sortOrder || 0,
      media.active === false ? 0 : 1, stamp, stamp
    );
  }
}

function seedProject() {
  const { sanitizeProject } = require('./config/project-schema');
  let files = [];
  try {
    files = fs.readdirSync(PROJECT_SEED_DIR).filter((name) => name.endsWith('.json'));
  } catch (error) {
    console.warn('Direktori seed proyek tidak ditemukan:', error.message);
  }
  // Seed lama lebih dulu agar lots historis tetap menjadi milik proyek pertama.
  files.sort((a, b) => {
    if (a === 'the-park-sukoharjo.json') return -1;
    if (b === 'the-park-sukoharjo.json') return 1;
    return a.localeCompare(b);
  });
  for (const file of files) {
    let seed = null;
    try {
      seed = JSON.parse(fs.readFileSync(path.join(PROJECT_SEED_DIR, file), 'utf8'));
    } catch (error) {
      console.warn(`Seed proyek ${file} tidak dapat dibaca:`, error.message);
      continue;
    }
    const { project } = sanitizeProject(seed);
    const exists = db.prepare('SELECT id FROM projects WHERE slug = ?').get(project.slug);
    if (exists) continue;
    const stamp = nowIso();
    db.exec('BEGIN IMMEDIATE');
    try {
      db.prepare(`
        INSERT INTO projects (slug, name, status, preset, config_json, created_at, updated_at)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `).run(
        project.slug, project.name, project.status, project.preset,
        JSON.stringify(splitProjectConfig(project)), stamp, stamp
      );
      const projectId = db.prepare('SELECT id FROM projects WHERE slug = ?').get(project.slug).id;
      insertProjectChildren(projectId, project);
      db.exec('COMMIT');
    } catch (error) {
      db.exec('ROLLBACK');
      throw error;
    }
  }
}

function listProjects() {
  return db.prepare(`
    SELECT p.id, p.slug, p.name, p.status, p.preset, p.updated_at AS updatedAt,
      (SELECT COUNT(*) FROM project_promos pp WHERE pp.project_id = p.id) AS promoCount,
      (SELECT COUNT(*) FROM lots l WHERE l.project_id = p.id) AS unitCount
    FROM projects p ORDER BY p.id ASC
  `).all();
}

function getProjectById(id) {
  return hydrateProject(db.prepare('SELECT * FROM projects WHERE id = ?').get(Number(id)));
}

function getProjectBySlug(slug) {
  return hydrateProject(db.prepare('SELECT * FROM projects WHERE slug = ?').get(String(slug || '')));
}

function getPublicProject(slug) {
  const project = getProjectBySlug(slug);
  if (!project) return null;
  if (project.status === 'published') return project;
  if (project.status === 'scheduled') {
    const publishMs = project.publishAt ? Date.parse(project.publishAt) : NaN;
    if (Number.isFinite(publishMs) && publishMs <= Date.now()) return project;
  }
  return null;
}

function createProject(project, options = {}) {
  const stamp = nowIso();
  db.exec('BEGIN IMMEDIATE');
  try {
    let id;
    if (options.overwriteSlug) {
      const existing = db.prepare('SELECT id FROM projects WHERE slug = ?').get(project.slug);
      if (existing) {
        db.prepare(`
          UPDATE projects SET name = ?, status = ?, preset = ?, config_json = ?, updated_at = ? WHERE id = ?
        `).run(project.name, project.status, project.preset, JSON.stringify(splitProjectConfig(project)), stamp, existing.id);
        db.prepare('DELETE FROM project_promos WHERE project_id = ?').run(existing.id);
        db.prepare('DELETE FROM project_media WHERE project_id = ?').run(existing.id);
        id = existing.id;
      }
    }
    if (!id) {
      const info = db.prepare(`
        INSERT INTO projects (slug, name, status, preset, config_json, created_at, updated_at)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `).run(project.slug, project.name, project.status, project.preset, JSON.stringify(splitProjectConfig(project)), stamp, stamp);
      id = Number(info.lastInsertRowid);
    }
    insertProjectChildren(id, project);
    db.exec('COMMIT');
    return getProjectById(id);
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
}

function updateProject(id, project) {
  const stamp = nowIso();
  db.exec('BEGIN IMMEDIATE');
  try {
    db.prepare(`
      UPDATE projects SET slug = ?, name = ?, status = ?, preset = ?, config_json = ?, updated_at = ? WHERE id = ?
    `).run(project.slug, project.name, project.status, project.preset, JSON.stringify(splitProjectConfig(project)), stamp, Number(id));
    db.prepare('DELETE FROM project_promos WHERE project_id = ?').run(Number(id));
    db.prepare('DELETE FROM project_media WHERE project_id = ?').run(Number(id));
    insertProjectChildren(Number(id), project);
    db.exec('COMMIT');
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
  return getProjectById(id);
}

function cloneProject(id, options = {}) {
  const source = getProjectById(id);
  if (!source) return null;
  const stamp = nowIso();
  const copy = {
    ...splitProjectConfig(source),
    slug: options.slug,
    name: options.name,
    status: 'draft',
    promos: source.promos.map(({ id: _id, ...promo }) => promo),
    media: source.media.map(({ id: _id, ...media }) => media)
  };
  db.exec('BEGIN IMMEDIATE');
  try {
    const info = db.prepare(`
      INSERT INTO projects (slug, name, status, preset, config_json, created_at, updated_at)
      VALUES (?, ?, 'draft', ?, ?, ?, ?)
    `).run(copy.slug, copy.name, copy.preset, JSON.stringify(splitProjectConfig(copy)), stamp, stamp);
    const newId = Number(info.lastInsertRowid);
    insertProjectChildren(newId, copy);
    if (options.copyUnits && Array.isArray(source.siteplan?.clusters)) {
      const rows = db.prepare('SELECT * FROM lots WHERE project_id = ?').all(source.id);
      const insert = db.prepare(`
        INSERT OR IGNORE INTO lots
          (project_id, cluster, code, lt, lb, ck, ct12, ct24, kpr, eco_ck, eco_ct12, eco_ct24, eco_kpr, price_million, status, note, updated_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);
      for (const row of rows) {
        insert.run(
          newId, row.cluster, row.code, row.lt, row.lb, row.ck, row.ct12, row.ct24, row.kpr,
          row.eco_ck, row.eco_ct12, row.eco_ct24, row.eco_kpr, row.price_million, row.status, row.note, stamp
        );
      }
    }
    db.exec('COMMIT');
    return getProjectById(newId);
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
}

function createProjectSnapshot(projectId, label = '') {
  const project = getProjectById(projectId);
  if (!project) return null;
  const snapshot = JSON.parse(JSON.stringify(project));
  delete snapshot.createdAt;
  delete snapshot.updatedAt;
  const stamp = nowIso();
  const info = db.prepare(`
    INSERT INTO project_snapshots (project_id, label, config_json, created_at) VALUES (?, ?, ?, ?)
  `).run(Number(projectId), String(label || '').slice(0, 120), JSON.stringify(snapshot), stamp);
  return {
    id: Number(info.lastInsertRowid),
    projectId: Number(projectId),
    label: String(label || '').slice(0, 120),
    createdAt: stamp
  };
}

function listProjectSnapshots(projectId) {
  return db.prepare(`
    SELECT id, label, created_at AS createdAt FROM project_snapshots
    WHERE project_id = ? ORDER BY id DESC LIMIT 50
  `).all(Number(projectId));
}

function restoreProjectSnapshot(projectId, snapshotId) {
  const row = db.prepare('SELECT * FROM project_snapshots WHERE id = ? AND project_id = ?')
    .get(Number(snapshotId), Number(projectId));
  if (!row) return null;
  let project;
  try {
    project = JSON.parse(row.config_json);
  } catch (_) {
    return null;
  }
  const { sanitizeProject } = require('./config/project-schema');
  const result = sanitizeProject({
    ...project,
    slug: project.slug,
    name: project.name,
    status: project.status,
    preset: project.preset
  });
  if (!result.ok) return null;
  return updateProject(Number(projectId), result.project);
}

function createProjectPromo(projectId, promo) {
  const stamp = nowIso();
  const info = db.prepare(`
    INSERT INTO project_promos
      (project_id, code, label, type, value, quota, used, starts_at, ends_at, priority, stackable, active, unit_codes, badge, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    Number(projectId), promo.code, promo.label, promo.type, promo.value, promo.quota || 0, promo.used || 0,
    promo.startsAt || null, promo.endsAt || null, promo.priority || 0, promo.stackable ? 1 : 0,
    promo.active === false ? 0 : 1, JSON.stringify(promo.unitCodes || []), promo.badge || '', stamp, stamp
  );
  return mapPromoRow(db.prepare('SELECT * FROM project_promos WHERE id = ?').get(Number(info.lastInsertRowid)));
}

function getProjectPromoRow(id) {
  return db.prepare('SELECT * FROM project_promos WHERE id = ?').get(Number(id)) || null;
}

function getProjectPromo(id) {
  const row = getProjectPromoRow(id);
  return row ? mapPromoRow(row) : null;
}

function updateProjectPromo(id, promo) {
  db.prepare(`
    UPDATE project_promos SET code = ?, label = ?, type = ?, value = ?, quota = ?, used = ?, starts_at = ?, ends_at = ?,
      priority = ?, stackable = ?, active = ?, unit_codes = ?, badge = ?, updated_at = ?
    WHERE id = ?
  `).run(
    promo.code, promo.label, promo.type, promo.value, promo.quota || 0, promo.used || 0,
    promo.startsAt || null, promo.endsAt || null, promo.priority || 0, promo.stackable ? 1 : 0,
    promo.active === false ? 0 : 1, JSON.stringify(promo.unitCodes || []), promo.badge || '', nowIso(), Number(id)
  );
  return mapPromoRow(getProjectPromoRow(id));
}

function deleteProjectPromo(id) {
  return db.prepare('DELETE FROM project_promos WHERE id = ?').run(Number(id)).changes > 0;
}

function createProjectMedia(projectId, media) {
  const stamp = nowIso();
  const info = db.prepare(`
    INSERT INTO project_media (project_id, url, alt, category, sort_order, active, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    Number(projectId), media.url, media.alt || '', media.category || 'lainnya', media.sortOrder || 0,
    media.active === false ? 0 : 1, stamp, stamp
  );
  return mapMediaRow(db.prepare('SELECT * FROM project_media WHERE id = ?').get(Number(info.lastInsertRowid)));
}

function getProjectMediaRow(id) {
  return db.prepare('SELECT * FROM project_media WHERE id = ?').get(Number(id)) || null;
}

function getProjectMedia(id) {
  const row = getProjectMediaRow(id);
  return row ? mapMediaRow(row) : null;
}

function updateProjectMedia(id, media) {
  db.prepare(`
    UPDATE project_media SET url = ?, alt = ?, category = ?, sort_order = ?, active = ?, updated_at = ? WHERE id = ?
  `).run(media.url, media.alt || '', media.category || 'lainnya', media.sortOrder || 0, media.active === false ? 0 : 1, nowIso(), Number(id));
  return mapMediaRow(getProjectMediaRow(id));
}

function deleteProjectMedia(id) {
  return db.prepare('DELETE FROM project_media WHERE id = ?').run(Number(id)).changes > 0;
}

function ensureLotColumns() {
  const columns = db.prepare('PRAGMA table_info(lots)').all().map((column) => column.name);
  for (const name of ['eco_ck', 'eco_ct12', 'eco_ct24', 'eco_kpr']) {
    if (!columns.includes(name)) {
      db.exec(`ALTER TABLE lots ADD COLUMN ${name} INTEGER NOT NULL DEFAULT 0`);
    }
  }
}

function ensureCustomerColumns() {
  const columns = db.prepare('PRAGMA table_info(customers)').all().map((column) => column.name);
  if (!columns.includes('name')) {
    db.exec("ALTER TABLE customers ADD COLUMN name TEXT NOT NULL DEFAULT ''");
  }
}

function seedLots() {
  const row = db.prepare('SELECT value FROM meta WHERE key = ?').get('seed_version');
  if (row && Number(row.value) >= Number(SEED_VERSION)) return;
  const insert = db.prepare(`
    INSERT OR IGNORE INTO lots
      (cluster, code, lt, lb, ck, ct12, ct24, kpr, eco_ck, eco_ct12, eco_ct24, eco_kpr, price_million, status, note, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, '', ?)
  `);
  db.exec('BEGIN IMMEDIATE');
  try {
    const stamp = nowIso();
    for (const lot of SEED_LOTS) {
      insert.run(
        lot.cluster, lot.code, lot.lt, lot.lb, lot.ck, lot.ct12, lot.ct24, lot.kpr,
        lot.eco_ck, lot.eco_ct12, lot.eco_ct24, lot.eco_kpr,
        Math.round(lot.ck / 1000000), lot.status || 'Tersedia', stamp
      );
    }
    db.prepare(`
      INSERT INTO meta (key, value) VALUES ('seed_version', ?)
      ON CONFLICT(key) DO UPDATE SET value = excluded.value
    `).run(SEED_VERSION);
    db.exec('COMMIT');
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
}

function applyDecemberPricelist() {
  const row = db.prepare('SELECT value FROM meta WHERE key = ?').get('pricelist_version');
  if (row && row.value === PRICELIST_VERSION) return;
  const update = db.prepare(`
    UPDATE lots SET lt = ?, lb = ?, ck = ?, ct12 = ?, ct24 = ?, kpr = ?,
      eco_ck = ?, eco_ct12 = ?, eco_ct24 = ?, eco_kpr = ?,
      price_million = ?, updated_at = ?
    WHERE project_id = 1 AND cluster = ? AND code = ?
  `);
  db.exec('BEGIN IMMEDIATE');
  try {
    const stamp = nowIso();
    for (const lot of SEED_LOTS) {
      update.run(
        lot.lt, lot.lb, lot.ck, lot.ct12, lot.ct24, lot.kpr,
        lot.eco_ck, lot.eco_ct12, lot.eco_ct24, lot.eco_kpr,
        Math.round(lot.ck / 1000000), stamp, lot.cluster, lot.code
      );
    }
    db.prepare(`
      INSERT INTO meta (key, value) VALUES ('pricelist_version', ?)
      ON CONFLICT(key) DO UPDATE SET value = excluded.value
    `).run(PRICELIST_VERSION);
    db.exec('COMMIT');
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
}

function seedAdmin() {
  const count = db.prepare('SELECT COUNT(*) AS total FROM admins').get().total;
  if (count > 0) return;
  const salt = makeSalt();
  const stamp = nowIso();
  db.prepare(`
    INSERT INTO admins (username, pass_hash, salt, must_change_password, created_at, updated_at)
    VALUES (?, ?, ?, 1, ?, ?)
  `).run(ADMIN_USERNAME, hashPassword(ADMIN_PASSWORD, salt), salt, stamp, stamp);
}

function getPublicLots(projectId = DEFAULT_PROJECT_ID) {
  return db.prepare(`
    SELECT cluster, code, lt, lb, ck, ct12, ct24, kpr, eco_ck, eco_ct12, eco_ct24, eco_kpr,
      price_million, status, note, updated_at
    FROM lots WHERE project_id = ? ORDER BY cluster, code
  `).all(Number(projectId) || DEFAULT_PROJECT_ID);
}

function getAdminByUsername(username) {
  return db.prepare('SELECT * FROM admins WHERE username = ?').get(username) || null;
}

function getAdminById(id) {
  return db.prepare('SELECT id, username, must_change_password, updated_at FROM admins WHERE id = ?').get(id) || null;
}

function createSession(tokenHash, adminId, expiresAt) {
  db.prepare('DELETE FROM sessions WHERE expires_at <= ?').run(nowIso());
  db.prepare('INSERT INTO sessions (token_hash, admin_id, created_at, expires_at) VALUES (?, ?, ?, ?)')
    .run(tokenHash, adminId, nowIso(), expiresAt);
}

function getSessionAdmin(tokenHash) {
  const row = db.prepare(`
    SELECT a.id, a.username, a.must_change_password, a.updated_at, s.expires_at
    FROM sessions s JOIN admins a ON a.id = s.admin_id
    WHERE s.token_hash = ? AND s.expires_at > ?
  `).get(tokenHash, nowIso());
  return row || null;
}

function deleteSession(tokenHash) {
  db.prepare('DELETE FROM sessions WHERE token_hash = ?').run(tokenHash);
}

function deleteOtherSessions(adminId, keepTokenHash) {
  db.prepare('DELETE FROM sessions WHERE admin_id = ? AND token_hash <> ?').run(adminId, keepTokenHash);
}

function updateAdminPassword(adminId, password, salt) {
  db.prepare(`
    UPDATE admins SET pass_hash = ?, salt = ?, must_change_password = 0, updated_at = ?
    WHERE id = ?
  `).run(hashPassword(password, salt), salt, nowIso(), adminId);
}

function getLot(cluster, code, projectId = DEFAULT_PROJECT_ID) {
  return db.prepare('SELECT * FROM lots WHERE project_id = ? AND cluster = ? AND code = ?')
    .get(Number(projectId) || DEFAULT_PROJECT_ID, cluster, code) || null;
}

function updateLot(cluster, code, fields, projectId = DEFAULT_PROJECT_ID) {
  const allowed = ['status', 'ck', 'ct12', 'ct24', 'kpr', 'eco_ck', 'eco_ct12', 'eco_ct24', 'eco_kpr', 'note'];
  const sets = [];
  const values = [];
  for (const key of allowed) {
    if (fields[key] === undefined) continue;
    sets.push(`${key} = ?`);
    values.push(fields[key]);
  }
  if (!sets.length) return getLot(cluster, code);
  if (fields.ck !== undefined) {
    sets.push('price_million = ?');
    values.push(Math.round(fields.ck / 1000000));
  }
  sets.push('updated_at = ?');
  values.push(nowIso());
  const pid = Number(projectId) || DEFAULT_PROJECT_ID;
  values.push(pid, cluster, code);
  db.prepare(`UPDATE lots SET ${sets.join(', ')} WHERE project_id = ? AND cluster = ? AND code = ?`).run(...values);
  return getLot(cluster, code, pid);
}

function listVisitorSavedUnits(sessionId) {
  return db.prepare(`
    SELECT unit_id AS unitId, cluster, created_at AS createdAt
    FROM visitor_saved_units
    WHERE session_id = ?
    ORDER BY created_at ASC
  `).all(sessionId);
}

function addVisitorSavedUnit(sessionId, unitId, cluster = '') {
  db.prepare(`
    INSERT OR IGNORE INTO visitor_saved_units (session_id, unit_id, cluster, created_at)
    VALUES (?, ?, ?, ?)
  `).run(sessionId, unitId, cluster, nowIso());
  return listVisitorSavedUnits(sessionId);
}

function removeVisitorSavedUnit(sessionId, unitId) {
  db.prepare('DELETE FROM visitor_saved_units WHERE session_id = ? AND unit_id = ?')
    .run(sessionId, unitId);
  return listVisitorSavedUnits(sessionId);
}

function syncVisitorSavedUnits(sessionId, unitIds) {
  if (!Array.isArray(unitIds) || !unitIds.length) {
    return listVisitorSavedUnits(sessionId);
  }
  const insert = db.prepare(`
    INSERT OR IGNORE INTO visitor_saved_units (session_id, unit_id, cluster, created_at)
    VALUES (?, ?, '', ?)
  `);
  const stamp = nowIso();
  db.exec('BEGIN IMMEDIATE');
  try {
    for (const unitId of unitIds) {
      if (typeof unitId === 'string' && unitId.trim()) {
        insert.run(sessionId, unitId.trim().slice(0, 64), stamp);
      }
    }
    db.exec('COMMIT');
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
  return listVisitorSavedUnits(sessionId);
}

function claimVisitorSavedUnits(fromSessionId, toSessionId) {
  if (!fromSessionId || !toSessionId || fromSessionId === toSessionId) return;
  db.exec('BEGIN IMMEDIATE');
  try {
    db.prepare(`
      INSERT OR IGNORE INTO visitor_saved_units (session_id, unit_id, cluster, created_at)
      SELECT ?, unit_id, cluster, created_at FROM visitor_saved_units WHERE session_id = ?
    `).run(toSessionId, fromSessionId);
    db.prepare('DELETE FROM visitor_saved_units WHERE session_id = ?').run(fromSessionId);
    db.exec('COMMIT');
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
}

const VISIT_SESSION_GAP_MS = 30 * 60 * 1000;
const JAKARTA_OFFSET_MS = 7 * 60 * 60 * 1000;

function startOfJakartaDayIso(now) {
  const shifted = new Date(now.getTime() + JAKARTA_OFFSET_MS);
  const startShifted = Date.UTC(shifted.getUTCFullYear(), shifted.getUTCMonth(), shifted.getUTCDate());
  return new Date(startShifted - JAKARTA_OFFSET_MS).toISOString();
}

function getVisitStats(now = new Date()) {
  const todayStart = startOfJakartaDayIso(now);
  const weekStart = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString();
  const totalVisits = db.prepare('SELECT COUNT(*) AS total FROM site_visits').get().total;
  const uniqueVisitors = db.prepare('SELECT COUNT(*) AS total FROM visitor_cache').get().total;
  const visitsToday = db.prepare('SELECT COUNT(*) AS total FROM site_visits WHERE visited_at >= ?').get(todayStart).total;
  const visitsWeek = db.prepare('SELECT COUNT(*) AS total FROM site_visits WHERE visited_at >= ?').get(weekStart).total;
  return { totalVisits, uniqueVisitors, visitsToday, visitsWeek };
}

function recordSiteVisit(sessionId, details = {}) {
  const stamp = nowIso();
  const path = details.path || '/';
  const referrer = details.referrer || '';
  const deviceType = details.deviceType || 'unknown';
  const userAgent = details.userAgent || '';
  const existing = db.prepare('SELECT last_seen_at FROM visitor_cache WHERE session_id = ?').get(sessionId);
  let recorded = false;
  db.exec('BEGIN IMMEDIATE');
  try {
    if (!existing) {
      db.prepare(`
        INSERT INTO visitor_cache
          (session_id, first_seen_at, last_seen_at, visit_count, first_path, last_path, last_referrer, device_type, user_agent)
        VALUES (?, ?, ?, 1, ?, ?, ?, ?, ?)
      `).run(sessionId, stamp, stamp, path, path, referrer, deviceType, userAgent);
      recorded = true;
    } else {
      const gap = nowIsoMs(stamp) - nowIsoMs(existing.last_seen_at);
      if (!Number.isFinite(gap) || gap < 0 || gap >= VISIT_SESSION_GAP_MS) {
        db.prepare(`
          UPDATE visitor_cache SET last_seen_at = ?, visit_count = visit_count + 1,
            last_path = ?, last_referrer = ?, device_type = ?, user_agent = ?
          WHERE session_id = ?
        `).run(stamp, path, referrer, deviceType, userAgent, sessionId);
        recorded = true;
      } else {
        db.prepare(`
          UPDATE visitor_cache SET last_seen_at = ?, last_path = ?, last_referrer = ?,
            device_type = ?, user_agent = ?
          WHERE session_id = ?
        `).run(stamp, path, referrer, deviceType, userAgent, sessionId);
      }
    }
    if (recorded) {
      db.prepare(`
        INSERT INTO site_visits (session_id, visited_at, path, referrer, device_type)
        VALUES (?, ?, ?, ?, ?)
      `).run(sessionId, stamp, path, referrer, deviceType);
    }
    db.exec('COMMIT');
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
  return { recorded, stats: getVisitStats() };
}

function nowIsoMs(iso) {
  const value = new Date(iso).getTime();
  return Number.isFinite(value) ? value : NaN;
}

function listSiteVisits(limit = 100) {
  const safeLimit = Math.min(Math.max(Number(limit) || 100, 1), 200);
  return db.prepare(`
    SELECT id, session_id, visited_at, path, referrer, device_type
    FROM site_visits
    ORDER BY visited_at DESC, id DESC
    LIMIT ?
  `).all(safeLimit);
}

function listVisitorCache(limit = 100) {
  const safeLimit = Math.min(Math.max(Number(limit) || 100, 1), 200);
  return db.prepare(`
    SELECT session_id, first_seen_at, last_seen_at, visit_count, first_path, last_path,
      last_referrer, device_type, user_agent
    FROM visitor_cache
    ORDER BY last_seen_at DESC
    LIMIT ?
  `).all(safeLimit);
}

function getCustomerByEmail(email) {
  return db.prepare('SELECT * FROM customers WHERE email = ?').get(String(email || '').trim().toLowerCase()) || null;
}

function createCustomer({ email, password, phone, address, name }) {
  const cleanEmail = String(email || '').trim().toLowerCase();
  const salt = makeSalt();
  const passHash = hashPassword(password, salt);
  const stamp = nowIso();
  const info = db.prepare(`
    INSERT INTO customers (email, pass_hash, salt, name, phone, address, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(cleanEmail, passHash, salt, String(name || '').trim(), String(phone || '').trim(), String(address || '').trim(), stamp, stamp);
  return db.prepare('SELECT id, email, name, phone, address, created_at, updated_at FROM customers WHERE id = ?').get(info.lastInsertRowid) || null;
}

function createCustomerSession(tokenHash, customerId, expiresAt) {
  db.prepare('DELETE FROM customer_sessions WHERE expires_at <= ?').run(nowIso());
  db.prepare('INSERT INTO customer_sessions (token_hash, customer_id, created_at, expires_at) VALUES (?, ?, ?, ?)')
    .run(tokenHash, customerId, nowIso(), expiresAt);
}

function getSessionCustomer(tokenHash) {
  const row = db.prepare(`
    SELECT c.id, c.email, c.name, c.phone, c.address, c.created_at, s.expires_at
    FROM customer_sessions s JOIN customers c ON c.id = s.customer_id
    WHERE s.token_hash = ? AND s.expires_at > ?
  `).get(tokenHash, nowIso());
  return row || null;
}

function deleteCustomerSession(tokenHash) {
  db.prepare('DELETE FROM customer_sessions WHERE token_hash = ?').run(tokenHash);
}

function closeDatabase() {
  if (db) {
    db.close();
    db = null;
  }
}

module.exports = {
  DB_PATH,
  openDatabase,
  closeDatabase,
  getPublicLots,
  listProjects,
  getProjectById,
  getProjectBySlug,
  getPublicProject,
  createProject,
  updateProject,
  cloneProject,
  createProjectSnapshot,
  listProjectSnapshots,
  restoreProjectSnapshot,
  listProjectPromos,
  createProjectPromo,
  getProjectPromoRow,
  getProjectPromo,
  updateProjectPromo,
  deleteProjectPromo,
  listProjectMedia,
  createProjectMedia,
  getProjectMediaRow,
  getProjectMedia,
  updateProjectMedia,
  deleteProjectMedia,
  getAdminByUsername,
  getAdminById,
  createSession,
  getSessionAdmin,
  deleteSession,
  deleteOtherSessions,
  updateAdminPassword,
  hashPassword,
  makeSalt,
  getLot,
  updateLot,
  listVisitorSavedUnits,
  addVisitorSavedUnit,
  removeVisitorSavedUnit,
  syncVisitorSavedUnits,
  claimVisitorSavedUnits,
  getVisitStats,
  recordSiteVisit,
  listSiteVisits,
  listVisitorCache,
  getCustomerByEmail,
  createCustomer,
  createCustomerSession,
  getSessionCustomer,
  deleteCustomerSession
};
