const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const db = require('./db');
const { handleProjectApi } = require('./lib/project-routes');

const ROOT = __dirname;
const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || '127.0.0.1';
const DSOS_APP_URL = (process.env.DSOS_APP_URL || 'https://developerproperti.giivepro.com').replace(/\/+$/, '');
const DSOS_API_URL = (process.env.DSOS_API_URL || '').replace(/\/+$/, '');
const PROJECT_SLUG = (process.env.PROJECT_SLUG || 'andara-property-klaten').trim().toLowerCase();
const COOKIE_NAME = 'tpt_admin';
const VISITOR_COOKIE_NAME = 'tpt_visitor';
const SESSION_HOURS = 12;
const VISITOR_SESSION_DAYS = 30;
const MAX_BODY = 64 * 1024;
const PRICE_MAX = 50000000000;
const STATUSES = new Set(['Tersedia', 'Booking', 'Terjual']);
const CLUSTERS = new Set(['nagoya', 'osaka', 'tokyo']);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf'
};
const DENIED_PREFIXES = ['/data', '/scratch', '/.git', '/.qoder'];
const DENIED_FILES = new Set(['/server.js', '/db.js', '/package.json', '/package-lock.json', '/progress.md']);

const loginAttempts = new Map();
const lotStreamClients = new Set();

db.openDatabase();

function sendLotStreamEvent(res, event, data) {
  res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
}

function broadcastLotUpdate(lot) {
  if (!lotStreamClients.size) return;
  const payload = `event: lot\ndata: ${JSON.stringify(lot)}\n\n`;
  for (const client of lotStreamClients) {
    try {
      client.write(payload);
    } catch (_) {
      lotStreamClients.delete(client);
    }
  }
}

function sendJson(res, status, payload, headers = {}) {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    ...headers
  });
  res.end(body);
}

function sendError(res, status, code, message, extra) {
  sendJson(res, status, { ok: false, error: { code, message, ...(extra || {}) } });
}

function parseCookies(req) {
  const header = req.headers.cookie || '';
  const cookies = {};
  for (const part of header.split(';')) {
    const index = part.indexOf('=');
    if (index === -1) continue;
    cookies[part.slice(0, index).trim()] = decodeURIComponent(part.slice(index + 1).trim());
  }
  return cookies;
}

function hashToken(token) {
  return crypto.createHash('sha256').update(token).digest('hex');
}

function sessionCookie(token, maxAge) {
  const secure = String(process.env.COOKIE_SECURE || '').toLowerCase() === 'true';
  const parts = [
    `${COOKIE_NAME}=${encodeURIComponent(token)}`,
    'HttpOnly',
    'SameSite=Lax',
    'Path=/',
    `Max-Age=${maxAge}`
  ];
  if (secure) parts.push('Secure');
  return parts.join('; ');
}

function visitorSessionCookie(token, maxAge) {
  const secure = String(process.env.COOKIE_SECURE || '').toLowerCase() === 'true';
  const parts = [
    `${VISITOR_COOKIE_NAME}=${encodeURIComponent(token)}`,
    'HttpOnly',
    'SameSite=Lax',
    'Path=/',
    `Max-Age=${maxAge}`
  ];
  if (secure) parts.push('Secure');
  return parts.join('; ');
}

function getOrCreateVisitorSession(req) {
  const raw = parseCookies(req)[VISITOR_COOKIE_NAME];
  if (typeof raw === 'string' && /^[a-f0-9]{24,96}$/i.test(raw)) {
    return { sessionId: raw, isNew: false };
  }
  return { sessionId: crypto.randomBytes(24).toString('hex'), isNew: true };
}

function getAccountOwnerScope(req) {
  const raw = req.headers['x-tpt-user'];
  if (typeof raw !== 'string') return '';
  const email = raw.trim().toLowerCase();
  if (email.length < 5 || email.length > 160) return '';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return '';
  return `u:${hashToken(email).slice(0, 48)}`;
}

function getClientIp(req) {
  return req.socket.remoteAddress || 'unknown';
}

function sanitizeVisitPath(value) {
  if (typeof value !== 'string') return '/';
  let cleaned = value.replace(/[\u0000-\u001f\u007f]/g, '').trim();
  if (!cleaned.startsWith('/')) cleaned = `/${cleaned.replace(/^\/+/, '')}`;
  cleaned = cleaned.slice(0, 160);
  return cleaned || '/';
}

function sanitizeVisitReferrer(value) {
  if (typeof value !== 'string') return '';
  const cleaned = value.replace(/[\u0000-\u001f\u007f]/g, '').trim();
  if (!cleaned) return '';
  return cleaned.slice(0, 240);
}

function detectDeviceType(userAgent) {
  const ua = String(userAgent || '');
  if (/ipad|tablet|playbook|silk/i.test(ua) || (/android/i.test(ua) && !/mobi/i.test(ua))) return 'tablet';
  if (/mobi|iphone|ipod|android/i.test(ua)) return 'mobile';
  return ua ? 'desktop' : 'unknown';
}

function visitorCodeFor(sessionId) {
  return `V-${hashToken(String(sessionId)).slice(0, 8).toUpperCase()}`;
}

function originAllowed(req) {
  const origin = req.headers.origin;
  if (!origin) return false;
  const host = req.headers.host;
  if (!host) return false;
  return origin === `http://${host}` || origin === `https://${host}`;
}

function readJsonBody(req, res, limit = MAX_BODY) {
  return new Promise((resolve) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > limit) {
        sendError(res, 413, 'body_too_large', 'Payload terlalu besar.');
        req.destroy();
        resolve(null);
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      if (size > limit) return;
      const raw = Buffer.concat(chunks).toString('utf8');
      if (!raw.trim()) {
        resolve({});
        return;
      }
      try {
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
          sendError(res, 400, 'invalid_body', 'Body harus berupa objek JSON.');
          resolve(null);
          return;
        }
        resolve(parsed);
      } catch {
        sendError(res, 400, 'invalid_json', 'JSON tidak valid.');
        resolve(null);
      }
    });
    req.on('error', () => resolve(null));
  });
}

function requireJsonContentType(req, res) {
  const type = String(req.headers['content-type'] || '').toLowerCase();
  if (!type.startsWith('application/json')) {
    sendError(res, 415, 'unsupported_media_type', 'Gunakan Content-Type application/json.');
    return false;
  }
  return true;
}

function requireAdmin(req, res) {
  const token = parseCookies(req)[COOKIE_NAME];
  if (!token) {
    sendError(res, 401, 'unauthorized', 'Silakan masuk sebagai admin.');
    return null;
  }
  const admin = db.getSessionAdmin(hashToken(token));
  if (!admin) {
    sendError(res, 401, 'session_expired', 'Sesi admin sudah berakhir. Silakan masuk lagi.');
    return null;
  }
  return { admin, tokenHash: hashToken(token) };
}

function isRateLimited(key) {
  const entry = loginAttempts.get(key);
  if (!entry) return false;
  if (Date.now() >= entry.resetAt) {
    loginAttempts.delete(key);
    return false;
  }
  return entry.count >= 5;
}

function recordFailure(key) {
  const now = Date.now();
  const entry = loginAttempts.get(key);
  if (!entry || now >= entry.resetAt) {
    loginAttempts.set(key, { count: 1, resetAt: now + 15 * 60 * 1000 });
    return;
  }
  entry.count += 1;
}

function safeEqualHex(a, b) {
  const bufA = Buffer.from(String(a), 'hex');
  const bufB = Buffer.from(String(b), 'hex');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function validatePrices(body) {
  const fields = {};
  for (const key of ['ck', 'ct12', 'ct24', 'kpr', 'eco_ck', 'eco_ct12', 'eco_ct24', 'eco_kpr']) {
    if (body[key] === undefined) continue;
    const value = body[key];
    if (!Number.isSafeInteger(value) || value < 0 || value > PRICE_MAX) {
      fields[key] = `Harga ${key.toUpperCase()} harus bilangan bulat 0 sampai 50 miliar.`;
    }
  }
  return fields;
}

async function proxyToDsos(req, res, targetPath) {
  if (!DSOS_API_URL) {
    sendError(res, 503, 'dsos_unconfigured', 'DSOS_API_URL belum dikonfigurasi pada server ini.');
    return;
  }
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const body = Buffer.concat(chunks);
  const headers = {
    'Content-Type': req.headers['content-type'] || 'application/json',
    ...(req.headers.authorization ? { Authorization: req.headers.authorization } : {}),
    ...(req.headers['x-forwarded-for'] ? { 'X-Forwarded-For': req.headers['x-forwarded-for'] } : {}),
  };
  const upstream = await fetch(`${DSOS_API_URL}${targetPath}`, {
    method: req.method,
    headers,
    body: req.method === 'GET' || req.method === 'HEAD' ? undefined : body,
  });
  const text = await upstream.text();
  res.writeHead(upstream.status, {
    'Content-Type': upstream.headers.get('content-type') || 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(text);
}

async function handleApi(req, res, pathname) {
  if (pathname === '/api/auth/register' && req.method === 'POST') {
    if (!originAllowed(req)) {
      sendError(res, 403, 'origin_forbidden', 'Origin request tidak diizinkan.');
      return true;
    }
    if (!requireJsonContentType(req, res)) return true;
    const body = await readJsonBody(req, res);
    if (!body) return true;
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const password = typeof body.password === 'string' ? body.password : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const address = typeof body.address === 'string' ? body.address.trim() : '';
    if (name.length < 2 || name.length > 80) {
      sendError(res, 400, 'invalid_name', 'Nama lengkap minimal 2 karakter.');
      return true;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 160) {
      sendError(res, 400, 'invalid_email', 'Format email belum benar.');
      return true;
    }
    if (password.length < 6 || password.length > 128) {
      sendError(res, 400, 'invalid_password', 'Password minimal 6 karakter.');
      return true;
    }
    const digits = phone.replace(/[^\d]/g, '');
    if (digits.length < 9 || digits.length > 15) {
      sendError(res, 400, 'invalid_phone', 'Nomor handphone belum valid.');
      return true;
    }
    if (!address || address.length > 120) {
      sendError(res, 400, 'invalid_address', 'Pilih alamat terlebih dahulu.');
      return true;
    }
    if (db.getCustomerByEmail(email)) {
      sendError(res, 409, 'email_exists', 'Email sudah terdaftar. Silakan masuk.');
      return true;
    }
    const customer = db.createCustomer({ name, email, password, phone, address });
    const token = crypto.randomBytes(32).toString('hex');
    const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();
    db.createCustomerSession(hashToken(token), customer.id, expiresAt);
    sendJson(res, 201, {
      ok: true,
      token,
      customer: {
        id: customer.id,
        name: customer.name,
        email: customer.email,
        phone: customer.phone,
        address: customer.address
      }
    });
    return true;
  }

  if (pathname === '/api/auth/login' && req.method === 'POST') {
    if (!originAllowed(req)) {
      sendError(res, 403, 'origin_forbidden', 'Origin request tidak diizinkan.');
      return true;
    }
    if (!requireJsonContentType(req, res)) return true;
    const body = await readJsonBody(req, res);
    if (!body) return true;
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const password = typeof body.password === 'string' ? body.password : '';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !password) {
      sendError(res, 400, 'invalid_credentials', 'Isi email dan password dengan benar.');
      return true;
    }
    const customer = db.getCustomerByEmail(email);
    const valid = customer
      ? safeEqualHex(db.hashPassword(password, customer.salt), customer.pass_hash)
      : false;
    if (!valid) {
      sendError(res, 401, 'invalid_credentials', 'Email atau password salah.');
      return true;
    }
    const token = crypto.randomBytes(32).toString('hex');
    const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();
    db.createCustomerSession(hashToken(token), customer.id, expiresAt);
    sendJson(res, 200, {
      ok: true,
      token,
      customer: {
        id: customer.id,
        name: customer.name,
        email: customer.email,
        phone: customer.phone,
        address: customer.address
      }
    });
    return true;
  }

  if (pathname === '/api/auth/me' && req.method === 'GET') {
    const authHeader = String(req.headers.authorization || '');
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
    const customer = token ? db.getSessionCustomer(hashToken(token)) : null;
    if (!customer) {
      sendError(res, 401, 'unauthorized', 'Sesi login tidak valid.');
      return true;
    }
    sendJson(res, 200, {
      ok: true,
      customer: {
        id: customer.id,
        name: customer.name,
        email: customer.email,
        phone: customer.phone,
        address: customer.address
      }
    });
    return true;
  }

  if (pathname === '/api/auth/logout' && req.method === 'POST') {
    const authHeader = String(req.headers.authorization || '');
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
    if (token) db.deleteCustomerSession(hashToken(token));
    sendJson(res, 200, { ok: true });
    return true;
  }

  const projectHandled = await handleProjectApi(req, res, pathname, {
    sendJson,
    sendError,
    readJsonBody,
    requireAdmin,
    originAllowed,
    requireJsonContentType,
    defaultSlug: PROJECT_SLUG
  });
  if (projectHandled) return true;

  if (pathname.startsWith('/api/customer/') || pathname.startsWith('/api/public/')) {
    await proxyToDsos(req, res, req.url);
    return true;
  }
  if (pathname === '/api/health' && req.method === 'GET') {
    sendJson(res, 200, { ok: true });
    return true;
  }

  if (pathname === '/api/lots' && req.method === 'GET') {
    sendJson(res, 200, { ok: true, lots: db.getPublicLots() });
    return true;
  }

  if (pathname === '/api/lots/stream' && req.method === 'GET') {
    res.writeHead(200, {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      'Connection': 'keep-alive',
      'X-Accel-Buffering': 'no',
      'X-Content-Type-Options': 'nosniff'
    });
    res.write('retry: 3000\n\n');
    sendLotStreamEvent(res, 'snapshot', { lots: db.getPublicLots() });
    lotStreamClients.add(res);
    const heartbeat = setInterval(() => {
      try {
        res.write(': ping\n\n');
      } catch (_) {
        clearInterval(heartbeat);
        lotStreamClients.delete(res);
      }
    }, 25000);
    const cleanup = () => {
      clearInterval(heartbeat);
      lotStreamClients.delete(res);
    };
    res.on('close', cleanup);
    res.on('error', cleanup);
    return true;
  }

  if (pathname === '/api/saved-units' && req.method === 'GET') {
    const ownerScope = getAccountOwnerScope(req);
    if (!ownerScope) {
      sendJson(res, 200, { ok: true, requiresLogin: true, units: [], items: [] });
      return true;
    }
    const visitor = getOrCreateVisitorSession(req);
    db.claimVisitorSavedUnits(visitor.sessionId, ownerScope);
    const units = db.listVisitorSavedUnits(ownerScope);
    const maxAge = VISITOR_SESSION_DAYS * 24 * 60 * 60;
    sendJson(res, 200, {
      ok: true,
      requiresLogin: false,
      units: units.map((item) => item.unitId),
      items: units
    }, { 'Set-Cookie': visitorSessionCookie(visitor.sessionId, maxAge) });
    return true;
  }

  if (pathname === '/api/saved-units' && req.method === 'POST') {
    if (!originAllowed(req)) {
      sendError(res, 403, 'origin_forbidden', 'Origin request tidak diizinkan.');
      return true;
    }
    if (!requireJsonContentType(req, res)) return true;
    const ownerScope = getAccountOwnerScope(req);
    if (!ownerScope) {
      sendError(res, 401, 'login_required', 'Masuk ke akun untuk menyimpan unit.');
      return true;
    }
    const body = await readJsonBody(req, res);
    if (!body) return true;
    const visitor = getOrCreateVisitorSession(req);
    db.claimVisitorSavedUnits(visitor.sessionId, ownerScope);
    const action = typeof body.action === 'string' ? body.action.trim() : 'add';
    const unitId = typeof body.unitId === 'string' ? body.unitId.trim().slice(0, 64) : '';
    const cluster = typeof body.cluster === 'string' ? body.cluster.trim().slice(0, 32) : '';
    let units;
    if (action === 'sync' && Array.isArray(body.units)) {
      units = db.syncVisitorSavedUnits(ownerScope, body.units);
    } else if (!unitId) {
      sendError(res, 400, 'invalid_unit', 'ID unit harus diisi.');
      return true;
    } else if (action === 'remove') {
      units = db.removeVisitorSavedUnit(ownerScope, unitId);
    } else {
      units = db.addVisitorSavedUnit(ownerScope, unitId, cluster);
    }
    const maxAge = VISITOR_SESSION_DAYS * 24 * 60 * 60;
    sendJson(res, 200, {
      ok: true,
      requiresLogin: false,
      units: units.map((item) => item.unitId),
      items: units
    }, { 'Set-Cookie': visitorSessionCookie(visitor.sessionId, maxAge) });
    return true;
  }

  if (pathname === '/api/visits' && req.method === 'GET') {
    sendJson(res, 200, { ok: true, stats: db.getVisitStats() });
    return true;
  }

  if (pathname === '/api/visits' && req.method === 'POST') {
    if (!originAllowed(req)) {
      sendError(res, 403, 'origin_forbidden', 'Origin request tidak diizinkan.');
      return true;
    }
    if (!requireJsonContentType(req, res)) return true;
    const body = await readJsonBody(req, res);
    if (!body) return true;
    const visitor = getOrCreateVisitorSession(req);
    const userAgent = String(req.headers['user-agent'] || '').replace(/[\u0000-\u001f\u007f]/g, '').slice(0, 240);
    const result = db.recordSiteVisit(visitor.sessionId, {
      path: sanitizeVisitPath(body.path),
      referrer: sanitizeVisitReferrer(body.referrer),
      deviceType: detectDeviceType(userAgent),
      userAgent
    });
    const maxAge = VISITOR_SESSION_DAYS * 24 * 60 * 60;
    sendJson(res, 200, { ok: true, recorded: result.recorded, stats: result.stats }, {
      'Set-Cookie': visitorSessionCookie(visitor.sessionId, maxAge)
    });
    return true;
  }

  if (pathname === '/api/admin/login' && req.method === 'POST') {
    if (!originAllowed(req)) {
      sendError(res, 403, 'origin_forbidden', 'Origin request tidak diizinkan.');
      return true;
    }
    if (!requireJsonContentType(req, res)) return true;
    const body = await readJsonBody(req, res);
    if (!body) return true;
    const username = typeof body.username === 'string' ? body.username.trim() : '';
    const password = typeof body.password === 'string' ? body.password : '';
    if (!username || !password) {
      sendError(res, 400, 'invalid_credentials', 'Isi username dan password.');
      return true;
    }
    const key = `${getClientIp(req)}|${username.toLowerCase()}`;
    if (isRateLimited(key)) {
      sendError(res, 429, 'rate_limited', 'Terlalu banyak percobaan. Coba lagi 15 menit lagi.');
      return true;
    }
    const admin = db.getAdminByUsername(username);
    const valid = admin
      ? safeEqualHex(db.hashPassword(password, admin.salt), admin.pass_hash)
      : false;
    if (!valid) {
      recordFailure(key);
      sendError(res, 401, 'invalid_credentials', 'Username atau password salah.');
      return true;
    }
    loginAttempts.delete(key);
    const token = crypto.randomBytes(32).toString('base64url');
    const expiresAt = new Date(Date.now() + SESSION_HOURS * 60 * 60 * 1000).toISOString();
    db.createSession(hashToken(token), admin.id, expiresAt);
    sendJson(res, 200, {
      ok: true,
      username: admin.username,
      mustChangePassword: Boolean(admin.must_change_password)
    }, { 'Set-Cookie': sessionCookie(token, SESSION_HOURS * 60 * 60) });
    return true;
  }

  if (pathname === '/api/admin/logout' && req.method === 'POST') {
    if (!originAllowed(req)) {
      sendError(res, 403, 'origin_forbidden', 'Origin request tidak diizinkan.');
      return true;
    }
    const session = requireAdmin(req, res);
    if (!session) return true;
    db.deleteSession(session.tokenHash);
    sendJson(res, 200, { ok: true }, { 'Set-Cookie': sessionCookie('', 0) });
    return true;
  }

  if (pathname === '/api/admin/me' && req.method === 'GET') {
    const session = requireAdmin(req, res);
    if (!session) return true;
    sendJson(res, 200, {
      ok: true,
      username: session.admin.username,
      mustChangePassword: Boolean(session.admin.must_change_password)
    });
    return true;
  }

  if (pathname === '/api/admin/password' && req.method === 'POST') {
    if (!originAllowed(req)) {
      sendError(res, 403, 'origin_forbidden', 'Origin request tidak diizinkan.');
      return true;
    }
    if (!requireJsonContentType(req, res)) return true;
    const session = requireAdmin(req, res);
    if (!session) return true;
    const body = await readJsonBody(req, res);
    if (!body) return true;
    const current = typeof body.current === 'string' ? body.current : '';
    const next = typeof body.next === 'string' ? body.next : '';
    const admin = db.getAdminByUsername(session.admin.username);
    if (!admin || !safeEqualHex(db.hashPassword(current, admin.salt), admin.pass_hash)) {
      sendError(res, 401, 'invalid_password', 'Password saat ini salah.');
      return true;
    }
    if (next.length < 8 || next.length > 128) {
      sendError(res, 400, 'invalid_password', 'Password baru harus 8 sampai 128 karakter.', {
        fields: { next: 'Panjang password baru 8 sampai 128 karakter.' }
      });
      return true;
    }
    if (next.toLowerCase() === admin.username.toLowerCase() || next === current) {
      sendError(res, 400, 'invalid_password', 'Password baru tidak boleh sama dengan username atau password lama.');
      return true;
    }
    db.updateAdminPassword(admin.id, next, db.makeSalt());
    db.deleteOtherSessions(admin.id, session.tokenHash);
    sendJson(res, 200, { ok: true });
    return true;
  }

  if (pathname === '/api/admin/lots' && req.method === 'GET') {
    const session = requireAdmin(req, res);
    if (!session) return true;
    sendJson(res, 200, { ok: true, lots: db.getPublicLots() });
    return true;
  }

  if (pathname === '/api/admin/visits' && req.method === 'GET') {
    const session = requireAdmin(req, res);
    if (!session) return true;
    const visits = db.listSiteVisits(100).map((row) => ({
      id: row.id,
      visitedAt: row.visited_at,
      visitorCode: visitorCodeFor(row.session_id),
      path: row.path,
      referrer: row.referrer,
      deviceType: row.device_type
    }));
    const visitors = db.listVisitorCache(100).map((row) => ({
      visitorCode: visitorCodeFor(row.session_id),
      firstSeenAt: row.first_seen_at,
      lastSeenAt: row.last_seen_at,
      visitCount: row.visit_count,
      firstPath: row.first_path,
      lastPath: row.last_path,
      lastReferrer: row.last_referrer,
      deviceType: row.device_type,
      userAgent: row.user_agent
    }));
    sendJson(res, 200, {
      ok: true,
      generatedAt: new Date().toISOString(),
      stats: db.getVisitStats(),
      visits,
      visitors
    });
    return true;
  }

  const patchMatch = pathname.match(/^\/api\/admin\/lots\/(nagoya|osaka|tokyo)\/([A-Z]\.\d{2})$/);
  if (patchMatch && req.method === 'PATCH') {
    if (!originAllowed(req)) {
      sendError(res, 403, 'origin_forbidden', 'Origin request tidak diizinkan.');
      return true;
    }
    if (!requireJsonContentType(req, res)) return true;
    const session = requireAdmin(req, res);
    if (!session) return true;
    const body = await readJsonBody(req, res);
    if (!body) return true;
    const cluster = patchMatch[1];
    const code = patchMatch[2];
    if (!CLUSTERS.has(cluster)) {
      sendError(res, 400, 'invalid_cluster', 'Cluster tidak valid.');
      return true;
    }
    const lot = db.getLot(cluster, code);
    if (!lot) {
      sendError(res, 404, 'not_found', 'Kavling tidak ditemukan.');
      return true;
    }
    const fields = {};
    const errors = {};
    if (body.status !== undefined) {
      if (!STATUSES.has(body.status)) {
        errors.status = 'Status harus Tersedia, Booking, atau Terjual.';
      } else {
        fields.status = body.status;
      }
    }
    const priceErrors = validatePrices(body);
    Object.assign(errors, priceErrors);
    for (const key of ['ck', 'ct12', 'ct24', 'kpr', 'eco_ck', 'eco_ct12', 'eco_ct24', 'eco_kpr']) {
      if (body[key] !== undefined && !priceErrors[key]) fields[key] = body[key];
    }
    if (body.note !== undefined) {
      if (typeof body.note !== 'string' || body.note.length > 120) {
        errors.note = 'Catatan maksimal 120 karakter.';
      } else {
        fields.note = body.note.replace(/[\u0000-\u001f\u007f]/g, ' ').trim();
      }
    }
    if (Object.keys(errors).length) {
      sendError(res, 400, 'validation_failed', 'Periksa kembali data yang dikirim.', { fields: errors });
      return true;
    }
    if (!Object.keys(fields).length) {
      sendError(res, 400, 'nothing_to_update', 'Tidak ada perubahan yang dikirim.');
      return true;
    }
    const updated = db.updateLot(cluster, code, fields);
    broadcastLotUpdate(updated);
    sendJson(res, 200, { ok: true, lot: updated });
    return true;
  }

  return false;
}

function serveStatic(req, res, pathname) {
  let decoded;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    sendError(res, 400, 'invalid_path', 'Path tidak valid.');
    return;
  }
  if (decoded.includes('\0')) {
    sendError(res, 400, 'invalid_path', 'Path tidak valid.');
    return;
  }
  if (decoded === '/' || decoded === '') {
    let requestedSlug = PROJECT_SLUG;
    try {
      const url = new URL(req.url, 'http://localhost');
      requestedSlug = (url.searchParams.get('slug') || PROJECT_SLUG).trim().toLowerCase();
    } catch (_) { /* pakai slug default */ }
    const activeProject = db.getProjectBySlug(requestedSlug);
    decoded = activeProject && activeProject.template === 'brochure' ? '/brochure.html' : '/index.html';
  }
  if (decoded === '/admin' || decoded === '/admin/' || decoded === '/admin.html') {
    const target = `${DSOS_APP_URL}/login?next=${encodeURIComponent('/website-proyek')}&project=${encodeURIComponent(PROJECT_SLUG)}`;
    res.writeHead(302, { Location: target, 'Cache-Control': 'no-store' });
    res.end();
    return;
  }
  const lower = decoded.toLowerCase();
  if (DENIED_PREFIXES.some((prefix) => lower === prefix || lower.startsWith(prefix + '/')) || DENIED_FILES.has(lower)) {
    sendError(res, 404, 'not_found', 'File tidak ditemukan.');
    return;
  }
  const ext = path.extname(decoded).toLowerCase();
  if (!MIME[ext] || ext === '.db') {
    sendError(res, 404, 'not_found', 'File tidak ditemukan.');
    return;
  }
  const full = path.resolve(ROOT, '.' + decoded);
  if (full !== ROOT && !full.startsWith(ROOT + path.sep)) {
    sendError(res, 404, 'not_found', 'File tidak ditemukan.');
    return;
  }
  fs.stat(full, (error, stat) => {
    if (error || !stat.isFile()) {
      sendError(res, 404, 'not_found', 'File tidak ditemukan.');
      return;
    }
    const headers = {
      'Content-Type': MIME[ext],
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'same-origin',
      'X-Frame-Options': /[?&]preview=1(?:&|$)/.test(req.url || '') ? 'SAMEORIGIN' : 'DENY',
      'Cache-Control': (ext === '.html' || ext === '.css' || ext === '.js') ? 'no-store' : 'public, max-age=3600'
    };
    res.writeHead(200, headers);
    if (req.method === 'HEAD') {
      res.end();
      return;
    }
    fs.createReadStream(full).pipe(res);
  });
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = url.pathname;
  if (req.method !== 'GET' && req.method !== 'HEAD' && !pathname.startsWith('/api/')) {
    sendError(res, 405, 'method_not_allowed', 'Metode tidak diizinkan.');
    return;
  }
  handleApi(req, res, pathname).then((handled) => {
    if (handled) return;
    if (pathname.startsWith('/api/')) {
      sendError(res, 404, 'not_found', 'Endpoint tidak ditemukan.');
      return;
    }
    serveStatic(req, res, pathname);
  }).catch((error) => {
    console.error('Request failed:', error);
    if (!res.headersSent) {
      sendError(res, 500, 'internal_error', 'Terjadi kesalahan pada server.');
    }
  });
});

server.listen(PORT, HOST, () => {
  console.log(`The Park Townhouse berjalan di http://localhost:${PORT}`);
  console.log(`Admin: http://localhost:${PORT}/admin`);
});

function shutdown() {
  for (const client of lotStreamClients) {
    try {
      client.end();
    } catch (_) { }
  }
  lotStreamClients.clear();
  server.close(() => {
    db.closeDatabase();
    process.exit(0);
  });
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
