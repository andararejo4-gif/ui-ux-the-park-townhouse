'use strict';

const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const db = require('../db');
const schema = require('../config/project-schema');
const promoEngine = require('../config/promo-engine');

const PROJECT_BODY_LIMIT = 512 * 1024;
const UPLOAD_LIMIT = 8 * 1024 * 1024;
const UPLOAD_TYPES = {
  'image/jpeg': { ext: 'jpg', matches: (buf) => buf.length > 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff },
  'image/png': { ext: 'png', matches: (buf) => buf.length > 8 && buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47 },
  'image/webp': { ext: 'webp', matches: (buf) => buf.length > 12 && buf.slice(0, 4).toString('ascii') === 'RIFF' && buf.slice(8, 12).toString('ascii') === 'WEBP' }
};

function readRawBody(req, res, ctx, limit) {
  return new Promise((resolve) => {
    const chunks = [];
    let size = 0;
    let aborted = false;
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > limit) {
        aborted = true;
        ctx.sendError(res, 413, 'file_too_large', 'Ukuran file maksimal 8 MB.');
        req.destroy();
        resolve(null);
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      if (!aborted) resolve(Buffer.concat(chunks));
    });
    req.on('error', () => resolve(null));
  });
}

function publicProject(project) {
  const result = schema.sanitizeProject(project);
  const clean = result.project;
  const now = Date.now();
  return {
    ...clean,
    promos: clean.promos
      .map((promo) => ({ ...promo, status: promoEngine.effectiveStatus(promo, now) }))
      .filter((promo) => promo.status !== 'inactive'),
    media: clean.media
      .filter((media) => media.active)
      .sort((a, b) => a.sortOrder - b.sortOrder)
  };
}

function adminProject(project) {
  if (!project) return null;
  const result = schema.sanitizeProject(project);
  return {
    ...result.project,
    id: project.id,
    createdAt: project.createdAt,
    updatedAt: project.updatedAt
  };
}

function nowIso() {
  return new Date().toISOString();
}

async function readJson(ctx, req, res) {
  if (!ctx.requireJsonContentType(req, res)) return null;
  return ctx.readJsonBody(req, res, PROJECT_BODY_LIMIT);
}

function sendValidationError(ctx, res, errors) {
  ctx.sendError(res, 400, 'validation_failed', 'Periksa kembali data proyek yang dikirim.', { fields: errors });
}

function extractProjectBody(body) {
  if (body && typeof body === 'object' && body.project && typeof body.project === 'object' && !Array.isArray(body.project)) {
    return body.project;
  }
  return body;
}

function slugTaken(slug, exceptId) {
  const existing = db.getProjectBySlug(slug);
  return Boolean(existing && Number(existing.id) !== Number(exceptId));
}

async function handleProjectApi(req, res, pathname, ctx) {
  const method = req.method;

  if ((pathname === '/api/project' && method === 'GET') || (pathname === '/api/project.js' && method === 'GET')) {
    let slug = ctx.defaultSlug;
    try {
      const url = new URL(req.url, 'http://localhost');
      const requested = url.searchParams.get('slug');
      if (requested && schema.sanitizeSlug(requested)) slug = schema.sanitizeSlug(requested);
    } catch (_) { /* keep default */ }
    const row = db.getPublicProject(slug);
    const payload = row ? publicProject(row) : null;
    if (pathname === '/api/project.js') {
      const js = `window.TPT_BOOTSTRAP_PROJECT = ${JSON.stringify(payload)};\n`;
      res.writeHead(200, {
        'Content-Type': 'application/javascript; charset=utf-8',
        'Content-Length': Buffer.byteLength(js),
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff'
      });
      res.end(js);
      return true;
    }
    if (!payload) {
      ctx.sendError(res, 404, 'project_not_found', 'Proyek belum dipublikasikan.');
      return true;
    }
    ctx.sendJson(res, 200, { ok: true, project: payload, serverTime: nowIso() });
    return true;
  }

  if (!pathname.startsWith('/api/admin/projects') && !pathname.startsWith('/api/admin/promos/') && !pathname.startsWith('/api/admin/media/')) {
    return false;
  }

  const session = ctx.requireAdmin(req, res);
  if (!session) return true;

  const mutating = method === 'POST' || method === 'PUT' || method === 'PATCH' || method === 'DELETE';
  if (mutating && !ctx.originAllowed(req)) {
    ctx.sendError(res, 403, 'origin_forbidden', 'Origin request tidak diizinkan.');
    return true;
  }

  if (pathname === '/api/admin/projects' && method === 'GET') {
    ctx.sendJson(res, 200, { ok: true, projects: db.listProjects() });
    return true;
  }

  if (pathname === '/api/admin/projects/import' && method === 'POST') {
    const body = await readJson(ctx, req, res);
    if (!body) return true;
    const raw = extractProjectBody(body);
    const overwriteSlug = Boolean(body.overwriteSlug);
    const result = schema.sanitizeProject(raw);
    if (!result.ok) {
      sendValidationError(ctx, res, result.errors);
      return true;
    }
    const exists = Boolean(db.getProjectBySlug(result.project.slug));
    if (exists && !overwriteSlug) {
      ctx.sendError(res, 409, 'slug_exists', 'Slug proyek sudah dipakai. Pilih slug lain atau aktifkan overwrite.');
      return true;
    }
    const saved = db.createProject(result.project, { overwriteSlug: exists && overwriteSlug });
    ctx.sendJson(res, exists ? 200 : 201, { ok: true, project: adminProject(saved) });
    return true;
  }

  const uploadMatch = pathname.match(/^\/api\/admin\/projects\/(\d+)\/media\/upload$/);
  if (uploadMatch && method === 'POST') {
    const projectId = Number(uploadMatch[1]);
    const existing = db.getProjectById(projectId);
    if (!existing) {
      ctx.sendError(res, 404, 'project_not_found', 'Proyek tidak ditemukan.');
      return true;
    }
    const contentType = String(req.headers['content-type'] || '').split(';')[0].trim().toLowerCase();
    const type = UPLOAD_TYPES[contentType];
    if (!type) {
      ctx.sendError(res, 415, 'unsupported_media_type', 'Format gambar harus JPG, PNG, atau WebP.');
      return true;
    }
    const buffer = await readRawBody(req, res, ctx, UPLOAD_LIMIT);
    if (!buffer) return true;
    if (!buffer.length || !type.matches(buffer)) {
      ctx.sendError(res, 400, 'invalid_image', 'Isi file bukan gambar yang valid.');
      return true;
    }
    let url;
    try {
      const params = new URL(req.url, 'http://localhost').searchParams;
      const rawName = String(params.get('filename') || 'gambar').replace(/[^a-zA-Z0-9._-]/g, '-');
      const base = rawName.replace(/\.[a-zA-Z0-9]+$/, '').slice(0, 40) || 'gambar';
      const digest = crypto.createHash('sha1').update(buffer).digest('hex').slice(0, 8);
      const dir = path.join(__dirname, '..', 'assets', 'uploads', existing.slug);
      await fs.promises.mkdir(dir, { recursive: true });
      const fileName = `${base}-${digest}.${type.ext}`;
      await fs.promises.writeFile(path.join(dir, fileName), buffer);
      url = `/assets/uploads/${existing.slug}/${fileName}`;
    } catch (error) {
      ctx.sendError(res, 500, 'upload_failed', 'Gagal menyimpan file unggahan.');
      return true;
    }
    const params = new URL(req.url, 'http://localhost').searchParams;
    const errors = {};
    const media = schema.sanitizeMedia({
      url,
      alt: String(params.get('alt') || '').slice(0, 200),
      category: params.get('category') || 'lainnya',
      sortOrder: existing.media.length,
      active: true
    }, existing.media.length, errors);
    if (Object.keys(errors).length) {
      sendValidationError(ctx, res, errors);
      return true;
    }
    const saved = db.createProjectMedia(projectId, media);
    ctx.sendJson(res, 201, { ok: true, media: saved });
    return true;
  }

  const projectMatch = pathname.match(/^\/api\/admin\/projects\/(\d+)(?:\/([a-z-]+))?$/);
  if (projectMatch) {
    const projectId = Number(projectMatch[1]);
    const action = projectMatch[2] || '';
    const existing = db.getProjectById(projectId);
    if (!existing) {
      ctx.sendError(res, 404, 'project_not_found', 'Proyek tidak ditemukan.');
      return true;
    }

    if (!action && method === 'GET') {
      ctx.sendJson(res, 200, { ok: true, project: adminProject(existing) });
      return true;
    }

    if (!action && method === 'PUT') {
      const body = await readJson(ctx, req, res);
      if (!body) return true;
      const raw = extractProjectBody(body);
      const result = schema.sanitizeProject(raw);
      if (!result.ok) {
        sendValidationError(ctx, res, result.errors);
        return true;
      }
      if (slugTaken(result.project.slug, projectId)) {
        ctx.sendError(res, 409, 'slug_exists', 'Slug proyek sudah dipakai proyek lain.', {
          fields: { slug: 'Slug sudah dipakai proyek lain.' }
        });
        return true;
      }
      db.createProjectSnapshot(projectId, 'Auto sebelum simpan');
      const saved = db.updateProject(projectId, result.project);
      ctx.sendJson(res, 200, { ok: true, project: adminProject(saved) });
      return true;
    }

    if (action === 'clone' && method === 'POST') {
      const body = await readJson(ctx, req, res);
      if (!body) return true;
      const slug = schema.sanitizeSlug(body.slug);
      if (!slug) {
        ctx.sendError(res, 400, 'validation_failed', 'Slug baru tidak valid.', {
          fields: { slug: 'Slug 3 sampai 60 karakter huruf kecil, angka, atau strip.' }
        });
        return true;
      }
      if (slugTaken(slug)) {
        ctx.sendError(res, 409, 'slug_exists', 'Slug sudah dipakai proyek lain.', {
          fields: { slug: 'Slug sudah dipakai proyek lain.' }
        });
        return true;
      }
      const name = String(body.name || '').trim().slice(0, 120) || `${existing.name} (Salin)`;
      const cloned = db.cloneProject(projectId, { slug, name, copyUnits: Boolean(body.copyUnits) });
      ctx.sendJson(res, 201, { ok: true, project: adminProject(cloned) });
      return true;
    }

    if (action === 'publish' && method === 'POST') {
      db.createProjectSnapshot(projectId, 'Auto sebelum publish');
      const result = schema.sanitizeProject({ ...existing, status: 'published', publishAt: null });
      if (!result.ok) {
        sendValidationError(ctx, res, result.errors);
        return true;
      }
      const saved = db.updateProject(projectId, result.project);
      ctx.sendJson(res, 200, { ok: true, project: adminProject(saved) });
      return true;
    }

    if (action === 'export' && method === 'GET') {
      const exportProject = adminProject(existing);
      delete exportProject.createdAt;
      delete exportProject.updatedAt;
      ctx.sendJson(res, 200, {
        ok: true,
        exportedAt: nowIso(),
        schemaVersion: 1,
        project: exportProject
      });
      return true;
    }

    if (action === 'snapshots' && method === 'GET') {
      ctx.sendJson(res, 200, { ok: true, snapshots: db.listProjectSnapshots(projectId) });
      return true;
    }

    if (action === 'snapshots' && method === 'POST') {
      const body = await readJson(ctx, req, res);
      if (!body) return true;
      const snapshot = db.createProjectSnapshot(projectId, String(body.label || '').trim().slice(0, 120) || 'Snapshot manual');
      ctx.sendJson(res, 201, { ok: true, snapshot });
      return true;
    }

    if (action === 'restore' && method === 'POST') {
      const body = await readJson(ctx, req, res);
      if (!body) return true;
      const snapshotId = Number(body.snapshotId);
      if (!Number.isInteger(snapshotId) || snapshotId <= 0) {
        ctx.sendError(res, 400, 'invalid_snapshot', 'snapshotId tidak valid.');
        return true;
      }
      const restored = db.restoreProjectSnapshot(projectId, snapshotId);
      if (!restored) {
        ctx.sendError(res, 400, 'restore_failed', 'Snapshot tidak ditemukan atau datanya tidak valid.');
        return true;
      }
      ctx.sendJson(res, 200, { ok: true, project: adminProject(restored) });
      return true;
    }

    if (action === 'promos' && method === 'POST') {
      const body = await readJson(ctx, req, res);
      if (!body) return true;
      const raw = extractProjectBody(body);
      const errors = {};
      const promo = schema.sanitizePromo(raw, 0, errors);
      if (Object.keys(errors).length) {
        sendValidationError(ctx, res, errors);
        return true;
      }
      if (existing.promos.some((item) => item.code === promo.code)) {
        ctx.sendError(res, 409, 'promo_code_exists', 'Kode promo sudah dipakai di proyek ini.');
        return true;
      }
      const saved = db.createProjectPromo(projectId, promo);
      ctx.sendJson(res, 201, { ok: true, promo: { ...saved, status: promoEngine.effectiveStatus(saved) } });
      return true;
    }

    if (action === 'media' && method === 'POST') {
      const body = await readJson(ctx, req, res);
      if (!body) return true;
      const raw = extractProjectBody(body);
      const errors = {};
      const media = schema.sanitizeMedia(raw, existing.media.length, errors);
      if (Object.keys(errors).length) {
        sendValidationError(ctx, res, errors);
        return true;
      }
      const saved = db.createProjectMedia(projectId, media);
      ctx.sendJson(res, 201, { ok: true, media: saved });
      return true;
    }

    return false;
  }

  const promoMatch = pathname.match(/^\/api\/admin\/promos\/(\d+)$/);
  if (promoMatch) {
    const promoId = Number(promoMatch[1]);
    const current = db.getProjectPromo(promoId);
    if (!current) {
      ctx.sendError(res, 404, 'promo_not_found', 'Promo tidak ditemukan.');
      return true;
    }
    if (method === 'PATCH') {
      const body = await readJson(ctx, req, res);
      if (!body) return true;
      const merged = { ...current, ...extractProjectBody(body), id: undefined };
      delete merged.id;
      delete merged.status;
      const errors = {};
      const promo = schema.sanitizePromo(merged, 0, errors);
      if (Object.keys(errors).length) {
        sendValidationError(ctx, res, errors);
        return true;
      }
      const row = db.getProjectPromoRow(promoId);
      const duplicate = db.getProjectById(row.project_id).promos.some((item) => item.id !== promoId && item.code === promo.code);
      if (duplicate) {
        ctx.sendError(res, 409, 'promo_code_exists', 'Kode promo sudah dipakai di proyek ini.');
        return true;
      }
      const saved = db.updateProjectPromo(promoId, promo);
      ctx.sendJson(res, 200, { ok: true, promo: { ...saved, status: promoEngine.effectiveStatus(saved) } });
      return true;
    }
    if (method === 'DELETE') {
      db.deleteProjectPromo(promoId);
      ctx.sendJson(res, 200, { ok: true });
      return true;
    }
    return false;
  }

  const mediaMatch = pathname.match(/^\/api\/admin\/media\/(\d+)$/);
  if (mediaMatch) {
    const mediaId = Number(mediaMatch[1]);
    const current = db.getProjectMedia(mediaId);
    if (!current) {
      ctx.sendError(res, 404, 'media_not_found', 'Media tidak ditemukan.');
      return true;
    }
    if (method === 'PATCH') {
      const body = await readJson(ctx, req, res);
      if (!body) return true;
      const merged = { ...current, ...extractProjectBody(body) };
      delete merged.id;
      const errors = {};
      const media = schema.sanitizeMedia(merged, 0, errors);
      if (Object.keys(errors).length) {
        sendValidationError(ctx, res, errors);
        return true;
      }
      const saved = db.updateProjectMedia(mediaId, media);
      ctx.sendJson(res, 200, { ok: true, media: saved });
      return true;
    }
    if (method === 'DELETE') {
      db.deleteProjectMedia(mediaId);
      ctx.sendJson(res, 200, { ok: true });
      return true;
    }
    return false;
  }

  return false;
}

module.exports = { handleProjectApi, publicProject, adminProject };
