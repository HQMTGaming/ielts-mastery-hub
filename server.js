'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

(function loadEnv() {
  try {
    const envPath = path.join(__dirname, '.env');
    if (!fs.existsSync(envPath)) return;
    const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eq = trimmed.indexOf('=');
      if (eq === -1) continue;
      const k = trimmed.slice(0, eq).trim();
      const v = trimmed.slice(eq + 1).trim();
      if (k && !(k in process.env)) process.env[k] = v;
    }
  } catch (e) {}
})();

const storage = require('./src/storage');

const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || '0.0.0.0';
const APP_SECRET = process.env.APP_SECRET || 'hqmt-english-hub-secret-key-change-in-prod';
const PUBLIC_DIR = path.join(__dirname, 'public');
const BASE_VOCAB_PATH = path.join(__dirname, 'data', 'base_vocab.json');

let BASE_VOCAB = [];
try {
  BASE_VOCAB = JSON.parse(fs.readFileSync(BASE_VOCAB_PATH, 'utf8'));
} catch (e) {
  console.error('Warning: could not load data/base_vocab.json', e.message);
}

storage.ensureDirs();
storage.ensureDefaultAdmin();
storage.runDailyBackupIfNeeded();

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8'
};

function signToken(payload) {
  const data = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto.createHmac('sha256', APP_SECRET).update(data).digest('base64url');
  return `${data}.${sig}`;
}

function verifyToken(token) {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [data, sig] = parts;
  const expected = crypto.createHmac('sha256', APP_SECRET).update(data).digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) return null;
  try {
    const payload = JSON.parse(Buffer.from(data, 'base64url').toString('utf8'));
    if (payload.exp && Date.now() > payload.exp) return null;
    return payload;
  } catch (e) {
    return null;
  }
}

function parseCookies(req) {
  const raw = req.headers.cookie || '';
  const out = {};
  raw.split(';').forEach((part) => {
    const idx = part.indexOf('=');
    if (idx > -1) {
      out[part.slice(0, idx).trim()] = decodeURIComponent(part.slice(idx + 1).trim());
    }
  });
  return out;
}

function getAuthUser(req, bodyToken = '') {
  let token = '';
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
    token = req.headers.authorization.slice(7).trim();
  }
  if (!token) {
    const cookies = parseCookies(req);
    token = cookies.hqmt_session || cookies.ielts_session || '';
  }
  if (!token && bodyToken) {
    token = bodyToken;
  }
  const payload = verifyToken(token);
  if (!payload || !payload.uid) return null;
  return storage.getUserById(payload.uid);
}

function sendJSON(res, status, data, extraHeaders = {}) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    'Content-Disposition': 'inline',
    ...extraHeaders
  });
  res.end(body);
}

function readBody(req, limit = 1024 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > limit) {
        reject(new Error('PAYLOAD_TOO_LARGE'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const str = Buffer.concat(chunks).toString('utf8');
        resolve(str ? JSON.parse(str) : {});
      } catch (e) {
        reject(new Error('INVALID_JSON'));
      }
    });
    req.on('error', reject);
  });
}

function sanitizeUser(u) {
  if (!u) return null;
  return {
    id: u.id,
    email: u.email,
    name: u.name,
    role: u.role,
    targetBand: u.targetBand,
    twoFactorEnabled: Boolean(u.twoFactorEnabled),
    xp: storage.computeXP(u.progress),
    createdAt: u.createdAt,
    updatedAt: u.updatedAt
  };
}

// RFC 6238 TOTP (Google Authenticator / Microsoft Authenticator)
const B32_ALPHA = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
function generateBase32Secret(len = 20) {
  const bytes = crypto.randomBytes(len);
  let bits = 0, value = 0, out = '';
  for (const b of bytes) {
    value = (value << 8) | b;
    bits += 8;
    while (bits >= 5) {
      out += B32_ALPHA[(value >>> (bits - 5)) & 31];
      bits -= 5;
    }
  }
  if (bits > 0) out += B32_ALPHA[(value << (5 - bits)) & 31];
  return out;
}

function decodeBase32(str) {
  const clean = String(str || '').toUpperCase().replace(/[^A-Z2-7]/g, '');
  let bits = 0, value = 0;
  const bytes = [];
  for (const ch of clean) {
    const idx = B32_ALPHA.indexOf(ch);
    if (idx === -1) continue;
    value = (value << 5) | idx;
    bits += 5;
    if (bits >= 8) {
      bytes.push((value >>> (bits - 8)) & 0xff);
      bits -= 8;
    }
  }
  return Buffer.from(bytes);
}

function computeTotpAt(secret, counter) {
  const key = decodeBase32(secret);
  const msg = Buffer.alloc(8);
  msg.writeUInt32BE(Math.floor(counter / 0x100000000), 0);
  msg.writeUInt32BE(counter >>> 0, 4);
  const digest = crypto.createHmac('sha1', key).update(msg).digest();
  const offset = digest[19] & 0x0f;
  const bin = ((digest[offset] & 0x7f) << 24) | ((digest[offset + 1] & 0xff) << 16) | ((digest[offset + 2] & 0xff) << 8) | (digest[offset + 3] & 0xff);
  return String(bin % 1000000).padStart(6, '0');
}

function verifyTotp(secret, code) {
  const clean = String(code || '').replace(/\s+/g, '');
  if (!/^\d{6}$/.test(clean) || !secret) return false;
  const step = Math.floor(Date.now() / 1000 / 30);
  return [-1, 0, 1].some((d) => computeTotpAt(secret, step + d) === clean);
}

function parseDeviceLabel(req) {
  const ua = String(req.headers['user-agent'] || '');
  const browser = /Edg\//.test(ua) ? 'Edge' : /Chrome\//.test(ua) ? 'Chrome' : /Firefox\//.test(ua) ? 'Firefox' : /Safari\//.test(ua) ? 'Safari' : 'Browser';
  const os = /Windows/.test(ua) ? 'Windows' : /Android/.test(ua) ? 'Android' : /iPhone|iPad/.test(ua) ? 'iOS' : /Mac OS/.test(ua) ? 'macOS' : /Linux/.test(ua) ? 'Linux' : 'Device';
  return `${browser} • ${os}`;
}

function recordSecurityEvent(user, req, action, detail = '', isAlert = false) {
  const device = parseDeviceLabel(req);
  const ip = String(req.headers['cf-connecting-ip'] || req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0].trim();
  const entry = { id: 'sec_' + Date.now() + '_' + Math.floor(Math.random() * 999), action, detail, device, ip, time: new Date().toISOString() };
  user.securityLogs = [entry, ...(Array.isArray(user.securityLogs) ? user.securityLogs : [])].slice(0, 20);
  if (isAlert) {
    user.securityAlerts = [{ ...entry, read: false }, ...(Array.isArray(user.securityAlerts) ? user.securityAlerts : [])].slice(0, 10);
  }
  return entry;
}

function setSessionCookie(user) {
  const token = signToken({
    uid: user.id,
    role: user.role,
    exp: Date.now() + 30 * 24 * 3600 * 1000
  });
  return {
    token,
    cookie: `hqmt_session=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${30 * 24 * 3600}`
  };
}

function mergeProgress(serverProg, clientProg) {
  const s = serverProg || storage.defaultProgress();
  const c = clientProg || {};
  const uniq = (a, b) => Array.from(new Set([...(Array.isArray(a) ? a : []), ...(Array.isArray(b) ? b : [])]));

  return {
    ...s,
    ...c,
    mastered: Array.isArray(c.mastered) ? c.mastered : s.mastered,
    bookmarks: Array.isArray(c.bookmarks) ? c.bookmarks : s.bookmarks,
    daysDone: Array.isArray(c.daysDone) ? c.daysDone : s.daysDone,
    weakWords: uniq(s.weakWords, c.weakWords),
    grammarDone: uniq(s.grammarDone, c.grammarDone),
    readingDone: uniq(s.readingDone, c.readingDone),
    bestQuiz: Math.max(Number(s.bestQuiz) || 0, Number(c.bestQuiz) || 0),
    blitzBest: Math.max(Number(s.blitzBest) || 0, Number(c.blitzBest) || 0),
    speakingScores: (Array.isArray(c.speakingScores) ? c.speakingScores : s.speakingScores).slice(-100),
    customWords: Array.isArray(c.customWords) ? c.customWords : s.customWords,
    wordNotes: { ...(s.wordNotes || {}), ...(c.wordNotes || {}) },
    srsDue: { ...(s.srsDue || {}), ...(c.srsDue || {}) },
    activityLog: { ...(s.activityLog || {}), ...(c.activityLog || {}) },
    missionsDone: { ...(s.missionsDone || {}), ...(c.missionsDone || {}) },
    essays: Array.isArray(s.essays) ? s.essays : []
  };
}

function evaluateEssay(text, promptKey) {
  const clean = String(text || '').trim();
  const words = clean ? clean.split(/\s+/).filter(Boolean) : [];
  const wordCount = words.length;
  const vocabSet = new Set(BASE_VOCAB.map((v) => v.word.toLowerCase()));
  const matched = [];
  const seen = new Set();
  for (const w of words) {
    const low = w.toLowerCase().replace(/[^a-z]/g, '');
    if (low.length >= 4 && vocabSet.has(low) && !seen.has(low)) {
      seen.add(low);
      matched.push(low);
    }
  }
  const academicRatio = wordCount ? Math.round((matched.length / wordCount) * 100) : 0;
  let estimatedBand = 5.0;
  if (wordCount >= 150) estimatedBand += 0.5;
  if (wordCount >= 250) estimatedBand += 0.5;
  if (matched.length >= 3) estimatedBand += 0.5;
  if (matched.length >= 6) estimatedBand += 0.5;
  if (/[;]|\b(however|moreover|consequently|nevertheless|furthermore|although)\b/i.test(clean)) {
    estimatedBand += 0.5;
  }
  estimatedBand = Math.min(8.5, estimatedBand);

  return {
    id: 'es_' + Date.now(),
    promptKey: promptKey || 'env',
    text: clean.slice(0, 6000),
    wordCount,
    academicWords: matched,
    academicRatio,
    estimatedBand: estimatedBand.toFixed(1),
    createdAt: new Date().toISOString()
  };
}

async function handleApi(req, res, pathname) {
  if (pathname === '/api/health' && req.method === 'GET') {
    return sendJSON(res, 200, {
      ok: true,
      brand: 'HQMT • English Hub',
      engine: 'nodejs',
      schemaVersion: storage.CURRENT_SCHEMA_VERSION,
      dataDirConfigured: Boolean(storage.DATA_DIR),
      vocabCount: BASE_VOCAB.length + storage.getCenterVocab().length
    });
  }

  if (pathname === '/api/auth/register' && req.method === 'POST') {
    try {
      const body = await readBody(req);
      const email = String(body.email || '').trim().toLowerCase();
      const password = String(body.password || '');
      const name = String(body.name || 'Học viên').trim();
      const targetBand = String(body.targetBand || '7.0');
      if (!email || !email.includes('@')) return sendJSON(res, 400, { error: 'Email không hợp lệ.' });
      if (password.length < 6) return sendJSON(res, 400, { error: 'Mật khẩu tối thiểu 6 ký tự.' });
      const user = storage.createUser({ email, password, name, targetBand });
      recordSecurityEvent(user, req, 'Tạo tài khoản', 'Đăng ký học viên mới', false);
      storage.saveUser(user);
      const { token, cookie } = setSessionCookie(user);
      return sendJSON(res, 201, { user: sanitizeUser(user), progress: user.progress, token }, { 'Set-Cookie': cookie });
    } catch (e) {
      if (e.message === 'EMAIL_EXISTS') return sendJSON(res, 409, { error: 'Email này đã được đăng ký.' });
      return sendJSON(res, 400, { error: 'Dữ liệu đăng ký không hợp lệ.' });
    }
  }

  if (pathname === '/api/auth/login' && req.method === 'POST') {
    try {
      const body = await readBody(req);
      const email = String(body.email || '').trim().toLowerCase();
      const password = String(body.password || '');
      const user = storage.getUserByEmail(email);
      if (!user || !storage.verifyPassword(password, user.passwordHash)) {
        if (user) {
          recordSecurityEvent(user, req, 'Đăng nhập thất bại', 'Nhập sai mật khẩu', true);
          storage.saveUser(user);
        }
        return sendJSON(res, 401, { error: 'Email hoặc mật khẩu không đúng.' });
      }
      if (user.twoFactorEnabled) {
        const totpCode = String(body.totpCode || '').trim();
        if (!totpCode) {
          return sendJSON(res, 200, { requires2fa: true, message: 'Vui lòng nhập mã 6 số từ Google / Microsoft Authenticator.' });
        }
        if (!verifyTotp(user.twoFactorSecret, totpCode)) {
          recordSecurityEvent(user, req, 'Xác thực 2 lớp thất bại', 'Mã 6 số không đúng', true);
          storage.saveUser(user);
          return sendJSON(res, 401, { error: 'Mã xác thực 2 lớp (6 số) không đúng hoặc đã hết hạn.' });
        }
      }
      const curDev = parseDeviceLabel(req);
      const prevLogin = (Array.isArray(user.securityLogs) ? user.securityLogs : []).find((x) => x.action === 'Đăng nhập thành công');
      const isNewDevice = prevLogin && prevLogin.device && prevLogin.device !== curDev;
      recordSecurityEvent(user, req, 'Đăng nhập thành công', isNewDevice ? 'Thiết bị mới: ' + curDev : 'Xác thực hợp lệ', Boolean(isNewDevice));
      storage.saveUser(user);
      const { token, cookie } = setSessionCookie(user);
      return sendJSON(res, 200, {
        user: sanitizeUser(user),
        progress: user.progress,
        token,
        securityAlerts: (user.securityAlerts || []).filter((a) => !a.read)
      }, { 'Set-Cookie': cookie });
    } catch (e) {
      return sendJSON(res, 400, { error: 'Yêu cầu không hợp lệ.' });
    }
  }

  if (pathname === '/api/auth/logout' && req.method === 'POST') {
    return sendJSON(res, 200, { ok: true }, {
      'Set-Cookie': 'hqmt_session=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0'
    });
  }

  if (pathname === '/api/auth/me' && req.method === 'GET') {
    const user = getAuthUser(req);
    if (!user) return sendJSON(res, 401, { error: 'Chưa đăng nhập' });
    return sendJSON(res, 200, { user: sanitizeUser(user), progress: user.progress });
  }

  if (pathname === '/api/auth/change-password' && req.method === 'POST') {
    const user = getAuthUser(req);
    if (!user) return sendJSON(res, 401, { error: 'Vui lòng đăng nhập' });
    const body = await readBody(req);
    if (!storage.verifyPassword(String(body.oldPassword || ''), user.passwordHash)) {
      return sendJSON(res, 400, { error: 'Mật khẩu hiện tại không đúng.' });
    }
    const newPass = String(body.newPassword || '');
    if (newPass.length < 6) return sendJSON(res, 400, { error: 'Mật khẩu mới tối thiểu 6 ký tự.' });
    storage.updatePassword(user, newPass);
    recordSecurityEvent(user, req, 'Đổi mật khẩu', 'Cập nhật mật khẩu tài khoản', true);
    storage.saveUser(user);
    return sendJSON(res, 200, { ok: true });
  }

  // Security & 2FA (Google / Microsoft Authenticator)
  if (pathname === '/api/security/overview' && req.method === 'GET') {
    const user = getAuthUser(req);
    if (!user) return sendJSON(res, 401, { error: 'Vui lòng đăng nhập' });
    return sendJSON(res, 200, {
      twoFactorEnabled: Boolean(user.twoFactorEnabled),
      currentDevice: parseDeviceLabel(req),
      logs: user.securityLogs || [],
      alerts: (user.securityAlerts || []).filter((a) => !a.read)
    });
  }

  if (pathname === '/api/security/clear-alerts' && req.method === 'POST') {
    const user = getAuthUser(req);
    if (!user) return sendJSON(res, 401, { error: 'Vui lòng đăng nhập' });
    user.securityAlerts = (user.securityAlerts || []).map((a) => ({ ...a, read: true }));
    storage.saveUser(user);
    return sendJSON(res, 200, { ok: true });
  }

  if (pathname === '/api/auth/2fa/setup' && req.method === 'POST') {
    const user = getAuthUser(req);
    if (!user) return sendJSON(res, 401, { error: 'Vui lòng đăng nhập' });
    const body = await readBody(req);
    if (!storage.verifyPassword(String(body.password || ''), user.passwordHash)) {
      return sendJSON(res, 400, { error: 'Mật khẩu hiện tại không đúng.' });
    }
    const secret = generateBase32Secret(20);
    user.pendingTwoFactorSecret = secret;
    storage.saveUser(user);
    const label = encodeURIComponent(`HQMT English Hub:${user.email}`);
    const otpauthUrl = `otpauth://totp/${label}?secret=${secret}&issuer=${encodeURIComponent('HQMT English Hub')}`;
    return sendJSON(res, 200, { secret, otpauthUrl });
  }

  if (pathname === '/api/auth/2fa/verify' && req.method === 'POST') {
    const user = getAuthUser(req);
    if (!user) return sendJSON(res, 401, { error: 'Vui lòng đăng nhập' });
    const body = await readBody(req);
    const secret = user.pendingTwoFactorSecret || user.twoFactorSecret;
    if (!verifyTotp(secret, body.code)) {
      return sendJSON(res, 400, { error: 'Mã 6 số không đúng. Vui lòng kiểm tra lại ứng dụng Authenticator.' });
    }
    user.twoFactorSecret = secret;
    user.pendingTwoFactorSecret = '';
    user.twoFactorEnabled = true;
    recordSecurityEvent(user, req, 'Bật xác thực 2 lớp', 'Google / Microsoft Authenticator', false);
    storage.saveUser(user);
    return sendJSON(res, 200, { ok: true, twoFactorEnabled: true });
  }

  if (pathname === '/api/auth/2fa/disable' && req.method === 'POST') {
    const user = getAuthUser(req);
    if (!user) return sendJSON(res, 401, { error: 'Vui lòng đăng nhập' });
    const body = await readBody(req);
    if (!storage.verifyPassword(String(body.password || ''), user.passwordHash)) {
      return sendJSON(res, 400, { error: 'Mật khẩu hiện tại không đúng.' });
    }
    user.twoFactorEnabled = false;
    user.twoFactorSecret = '';
    user.pendingTwoFactorSecret = '';
    recordSecurityEvent(user, req, 'Tắt xác thực 2 lớp', 'Đã tắt 2FA', true);
    storage.saveUser(user);
    return sendJSON(res, 200, { ok: true, twoFactorEnabled: false });
  }

  if (pathname === '/api/profile' && req.method === 'PUT') {
    const user = getAuthUser(req);
    if (!user) return sendJSON(res, 401, { error: 'Vui lòng đăng nhập' });
    const body = await readBody(req);
    if (body.name) user.name = String(body.name).trim().slice(0, 60);
    if (body.targetBand) user.targetBand = String(body.targetBand).slice(0, 10);
    if (body.examDate !== undefined) user.progress.examDate = String(body.examDate).slice(0, 20);
    if (body.dailyGoal !== undefined) user.progress.dailyGoal = Math.max(1, Math.min(50, parseInt(body.dailyGoal, 10) || 3));
    const saved = storage.saveUser(user);
    return sendJSON(res, 200, { user: sanitizeUser(saved), progress: saved.progress });
  }

  if (pathname === '/api/vocab' && req.method === 'GET') {
    const user = getAuthUser(req);
    const center = storage.getCenterVocab();
    const custom = user && Array.isArray(user.progress.customWords) ? user.progress.customWords : [];
    return sendJSON(res, 200, { vocab: [...custom, ...center, ...BASE_VOCAB] });
  }

  if (pathname === '/api/progress' && req.method === 'GET') {
    const user = getAuthUser(req);
    if (!user) return sendJSON(res, 401, { error: 'Vui lòng đăng nhập' });
    return sendJSON(res, 200, { progress: user.progress, xp: storage.computeXP(user.progress) });
  }

  if (pathname === '/api/progress/sync' && req.method === 'POST') {
    const body = await readBody(req);
    const user = getAuthUser(req, body.token || '');
    if (!user) return sendJSON(res, 401, { error: 'Vui lòng đăng nhập' });
    user.progress = mergeProgress(user.progress, body.progress || body);
    const saved = storage.saveUser(user);
    return sendJSON(res, 200, {
      ok: true,
      syncedAt: saved.updatedAt,
      xp: storage.computeXP(saved.progress),
      progress: saved.progress
    });
  }

  if (pathname === '/api/writing/submit' && req.method === 'POST') {
    const user = getAuthUser(req);
    if (!user) return sendJSON(res, 401, { error: 'Vui lòng đăng nhập để lưu bài viết' });
    const body = await readBody(req);
    const essay = evaluateEssay(body.text, body.promptKey);
    if (essay.wordCount < 10) return sendJSON(res, 400, { error: 'Bài viết quá ngắn (tối thiểu 10 từ).' });
    user.progress.essays = [essay, ...(user.progress.essays || [])].slice(0, 30);
    const today = new Date().toISOString().slice(0, 10);
    user.progress.activityLog[today] = (user.progress.activityLog[today] || 0) + 3;
    const saved = storage.saveUser(user);
    return sendJSON(res, 200, { essay, essays: saved.progress.essays, xp: storage.computeXP(saved.progress) });
  }

  if (pathname === '/api/placement/submit' && req.method === 'POST') {
    const user = getAuthUser(req);
    const body = await readBody(req);
    const score = Math.max(0, Math.min(10, parseInt(body.score, 10) || 0));
    let level = 'B1 Foundation';
    let recommendedBand = '5.5';
    if (score >= 8) { level = 'C1-C2 Mastery'; recommendedBand = '7.5+'; }
    else if (score >= 5) { level = 'B2 Intensive'; recommendedBand = '6.5'; }
    const placement = { completed: true, score, level, recommendedBand, takenAt: new Date().toISOString() };
    if (user) {
      user.progress.placement = placement;
      storage.saveUser(user);
    }
    return sendJSON(res, 200, { placement });
  }

  if (pathname === '/api/leaderboard' && req.method === 'GET') {
    const users = storage.listAllUsers()
      .filter((u) => u.role !== 'admin')
      .map((u) => ({
        name: u.name,
        xp: storage.computeXP(u.progress),
        masteredCount: (u.progress.mastered || []).length,
        streak: u.progress.streak || 1,
        level: (u.progress.placement && u.progress.placement.level) || 'B1 Foundation'
      }))
      .sort((a, b) => b.xp - a.xp)
      .slice(0, 15);
    return sendJSON(res, 200, { leaderboard: users });
  }

  if (pathname === '/api/announcements' && req.method === 'GET') {
    return sendJSON(res, 200, { announcements: storage.getAnnouncements() });
  }

  if (pathname.startsWith('/api/admin/')) {
    const user = getAuthUser(req);
    if (!user || user.role !== 'admin') {
      return sendJSON(res, 403, { error: 'Chỉ Quản trị viên / Giáo viên mới có quyền truy cập.' });
    }
    if (pathname === '/api/admin/overview' && req.method === 'GET') {
      const students = storage.listAllUsers().map((u) => ({
        id: u.id,
        name: u.name,
        email: u.email,
        role: u.role,
        targetBand: u.targetBand,
        xp: storage.computeXP(u.progress),
        masteredCount: (u.progress.mastered || []).length,
        daysDone: (u.progress.daysDone || []).length,
        essaysCount: (u.progress.essays || []).length,
        streak: u.progress.streak || 1,
        updatedAt: u.updatedAt
      }));
      return sendJSON(res, 200, {
        stats: {
          totalUsers: students.length,
          baseVocabCount: BASE_VOCAB.length,
          centerVocabCount: storage.getCenterVocab().length,
          dataDir: storage.DATA_DIR
        },
        students
      });
    }
    if (pathname === '/api/admin/vocab' && req.method === 'POST') {
      const body = await readBody(req);
      const word = String(body.word || '').trim();
      const vi = String(body.vi || '').trim();
      if (!word || !vi) return sendJSON(res, 400, { error: 'Thiếu từ tiếng Anh hoặc nghĩa tiếng Việt.' });
      const item = {
        w: parseInt(body.w, 10) || 0,
        word,
        pos: String(body.pos || 'academic').trim(),
        ipa: String(body.ipa || '').trim(),
        en: String(body.en || '').trim(),
        vi,
        ex_en: String(body.ex_en || '').trim(),
        ex_vi: String(body.ex_vi || '').trim()
      };
      const list = storage.addCenterVocab(item);
      return sendJSON(res, 201, { ok: true, count: list.length, item });
    }
    if (pathname === '/api/admin/announcements' && req.method === 'POST') {
      const body = await readBody(req);
      const title = String(body.title || '').trim();
      const content = String(body.content || '').trim();
      if (!title || !content) return sendJSON(res, 400, { error: 'Thiếu tiêu đề hoặc nội dung.' });
      const list = storage.addAnnouncement({
        id: 'ann_' + Date.now(),
        title,
        content,
        createdAt: new Date().toISOString()
      });
      return sendJSON(res, 201, { ok: true, announcements: list });
    }
  }

  // Certificate Issue & Lookup Registry (persisted in DATA_DIR)
  const certsFile = path.join(storage.DATA_DIR, 'certificates.json');
  if (pathname === '/api/certificates/issue' && req.method === 'POST') {
    const body = await readBody(req);
    const user = getAuthUser(req, body.token);
    const code = String(body.code || '').trim().toUpperCase();
    if (!code) return sendJSON(res, 400, { error: 'Thiếu mã chứng nhận.' });
    let certs = [];
    try { if (fs.existsSync(certsFile)) certs = JSON.parse(fs.readFileSync(certsFile, 'utf8')); } catch (e) {}
    if (!Array.isArray(certs)) certs = [];
    const existing = certs.find((c) => c.code === code);
    const record = {
      code,
      userId: user ? user.id : 'guest',
      studentName: String(body.studentName || (user && user.name) || 'Học viên HQMT').slice(0, 80),
      level: String(body.level || 'CEFR B1').slice(0, 40),
      masteredCount: Number(body.masteredCount) || 0,
      daysDone: Number(body.daysDone) || 0,
      xp: Number(body.xp) || 0,
      targetLevel: String(body.targetLevel || 'CEFR B2').slice(0, 30),
      issueDate: String(body.issueDate || new Date().toLocaleDateString('vi-VN')).slice(0, 30),
      createdAt: existing ? existing.createdAt : new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    const next = [record, ...certs.filter((c) => c.code !== code)].slice(0, 2000);
    storage.atomicWriteJSON(certsFile, next);
    return sendJSON(200, { ok: true, certificate: record });
  }

  if (pathname === '/api/certificates/lookup' && req.method === 'GET') {
    const parsed = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    const code = String(parsed.searchParams.get('code') || '').trim().toUpperCase();
    if (!code) return sendJSON(res, 400, { error: 'Vui lòng nhập mã chứng nhận.' });
    let certs = [];
    try { if (fs.existsSync(certsFile)) certs = JSON.parse(fs.readFileSync(certsFile, 'utf8')); } catch (e) {}
    const found = Array.isArray(certs) ? certs.find((c) => c.code === code) : null;
    if (!found) return sendJSON(res, 404, { error: 'Không tìm thấy mã chứng nhận này trên hệ thống.' });
    return sendJSON(200, { ok: true, certificate: found });
  }

  return sendJSON(res, 404, { error: 'API endpoint not found' });
}

function serveStatic(req, res, pathname) {
  let reqPath = pathname === '/' ? '/index.html' : pathname;
  if (
    reqPath.includes('..') ||
    reqPath.startsWith('/src') ||
    reqPath.startsWith('/data') ||
    reqPath.startsWith('/php-api') ||
    reqPath.startsWith('/storage-data') ||
    reqPath.endsWith('.env') ||
    reqPath.endsWith('package.json') ||
    reqPath.endsWith('server.js')
  ) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('Forbidden');
  }

  let filePath = path.join(PUBLIC_DIR, reqPath);
  if (!filePath.startsWith(PUBLIC_DIR) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(PUBLIC_DIR, 'index.html');
  }

  const ext = path.extname(filePath).toLowerCase();
  const mime = MIME_TYPES[ext] || 'application/octet-stream';
  const headers = {
    'Content-Type': mime,
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'SAMEORIGIN',
    'Content-Disposition': 'inline'
  };
  if (reqPath === '/sw.js') {
    headers['Service-Worker-Allowed'] = '/';
    headers['Cache-Control'] = 'no-cache';
  }
  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(500);
      return res.end('Server Error');
    }
    res.writeHead(200, headers);
    res.end(content);
  });
}

const server = http.createServer(async (req, res) => {
  try {
    const parsedUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    const pathname = decodeURIComponent(parsedUrl.pathname);
    const apiIdx = pathname.indexOf('/api/');
    if (apiIdx !== -1) {
      return await handleApi(req, res, pathname.slice(apiIdx));
    }
    return serveStatic(req, res, pathname);
  } catch (e) {
    console.error('Server error:', e);
    if (!res.headersSent) {
      sendJSON(res, 500, { error: 'Internal Server Error' });
    }
  }
});

const listenTarget = /^\d+$/.test(String(PORT)) ? Number(PORT) : PORT;
if (typeof listenTarget === 'number') {
  server.listen(listenTarget, HOST, () => {
    console.log(`HQMT • English Hub (Node ${process.version}) running on http://${HOST}:${listenTarget}`);
    console.log(`Persistent User Data Directory: ${storage.DATA_DIR}`);
  });
} else {
  server.listen(listenTarget, () => {
    console.log(`HQMT • English Hub (Node ${process.version}) listening on ${listenTarget}`);
    console.log(`Persistent User Data Directory: ${storage.DATA_DIR}`);
  });
}

process.on('SIGTERM', () => server.close(() => process.exit(0)));
process.on('SIGINT', () => server.close(() => process.exit(0)));

module.exports = server;
