'use strict';

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const CURRENT_SCHEMA_VERSION = 4;

function resolveDataDir() {
  if (process.env.DATA_DIR && process.env.DATA_DIR.trim()) {
    return path.resolve(process.env.DATA_DIR.trim());
  }
  const parentNew = path.resolve(__dirname, '..', '..', 'hqmt-english-data');
  const parentLegacy = path.resolve(__dirname, '..', '..', 'ielts-hub-data');
  const target = fs.existsSync(parentLegacy) && !fs.existsSync(parentNew) ? parentLegacy : parentNew;
  try {
    if (!fs.existsSync(target)) fs.mkdirSync(target, { recursive: true });
    fs.accessSync(target, fs.constants.W_OK);
    return target;
  } catch (e) {
    // Fallback inside gitignored local folder if shared hosting restricts parent dir
    const localFallback = path.resolve(__dirname, '..', 'storage-data');
    if (!fs.existsSync(localFallback)) fs.mkdirSync(localFallback, { recursive: true });
    return localFallback;
  }
}

const DATA_DIR = resolveDataDir();
const USERS_DIR = path.join(DATA_DIR, 'users');
const BACKUPS_DIR = path.join(DATA_DIR, 'backups');
const USERS_INDEX_FILE = path.join(DATA_DIR, 'users_index.json');
const CENTER_VOCAB_FILE = path.join(DATA_DIR, 'center_vocab.json');
const ANNOUNCEMENTS_FILE = path.join(DATA_DIR, 'announcements.json');
const SCHEMA_META_FILE = path.join(DATA_DIR, 'schema_meta.json');

function ensureDirs() {
  [DATA_DIR, USERS_DIR, BACKUPS_DIR].forEach((dir) => {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  });
  if (!fs.existsSync(USERS_INDEX_FILE)) atomicWriteJSON(USERS_INDEX_FILE, {});
  if (!fs.existsSync(CENTER_VOCAB_FILE)) atomicWriteJSON(CENTER_VOCAB_FILE, []);
  if (!fs.existsSync(ANNOUNCEMENTS_FILE)) {
    atomicWriteJSON(ANNOUNCEMENTS_FILE, [
      {
        id: 'welcome-1',
        title: 'Chào mừng đến với HQMT • English Hub',
        content: 'Mọi tiến độ học tập của bạn được tự động đồng bộ theo thời gian thực lên máy chủ. Hãy làm bài Kiểm tra đầu vào để nhận lộ trình riêng!',
        createdAt: new Date().toISOString()
      }
    ]);
  }
  if (!fs.existsSync(SCHEMA_META_FILE)) {
    atomicWriteJSON(SCHEMA_META_FILE, {
      schemaVersion: CURRENT_SCHEMA_VERSION,
      brand: 'HQMT • English Hub',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
  }
}

function atomicWriteJSON(filePath, data) {
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  const tmpPath = filePath + '.tmp.' + process.pid + '.' + Date.now() + '.' + Math.random().toString(36).slice(2, 6);
  fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(tmpPath, filePath);
}

function readJSON(filePath, fallback) {
  try {
    if (!fs.existsSync(filePath)) return fallback;
    const raw = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(raw);
  } catch (e) {
    return fallback;
  }
}

function defaultProgress() {
  const today = new Date().toISOString().slice(0, 10);
  return {
    mastered: [],
    bookmarks: [],
    daysDone: [],
    bestQuiz: 0,
    speakingScores: [],
    speechRate: 0.9,
    voiceURI: '',
    darkMode: false,
    streak: 1,
    lastStudyDate: today,
    customWords: [],
    weakWords: [],
    wordNotes: {},
    examDate: '',
    dailyGoal: 3,
    todayCount: 0,
    todayDate: today,
    srsDue: {},
    blitzBest: 0,
    activityLog: {},
    essays: [],
    grammarDone: [],
    readingDone: [],
    missionsDone: {},
    placement: {
      completed: false,
      level: 'B1 Foundation',
      score: 0,
      recommendedBand: '5.5'
    }
  };
}

function migrateUserRecord(user) {
  const baseProg = defaultProgress();
  const curProg = (user && user.progress && typeof user.progress === 'object') ? user.progress : {};
  const mergedProg = { ...baseProg, ...curProg };

  ['mastered', 'bookmarks', 'daysDone', 'speakingScores', 'customWords', 'weakWords', 'essays', 'grammarDone', 'readingDone'].forEach((k) => {
    if (!Array.isArray(mergedProg[k])) mergedProg[k] = [];
  });
  ['wordNotes', 'srsDue', 'activityLog', 'missionsDone'].forEach((k) => {
    if (!mergedProg[k] || typeof mergedProg[k] !== 'object' || Array.isArray(mergedProg[k])) mergedProg[k] = {};
  });
  if (!mergedProg.placement || typeof mergedProg.placement !== 'object') {
    mergedProg.placement = baseProg.placement;
  }

  return {
    id: user.id,
    email: user.email,
    name: user.name || 'Học viên',
    role: user.role === 'admin' ? 'admin' : 'student',
    targetBand: user.targetBand || '7.0',
    passwordHash: user.passwordHash,
    twoFactorEnabled: Boolean(user.twoFactorEnabled),
    twoFactorSecret: user.twoFactorSecret || '',
    pendingTwoFactorSecret: user.pendingTwoFactorSecret || '',
    securityLogs: Array.isArray(user.securityLogs) ? user.securityLogs : [],
    securityAlerts: Array.isArray(user.securityAlerts) ? user.securityAlerts : [],
    schemaVersion: CURRENT_SCHEMA_VERSION,
    createdAt: user.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    progress: mergedProg
  };
}

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

function verifyPassword(password, storedHash) {
  const parts = String(storedHash || '').split(':');
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  const keyBuf = Buffer.from(keyHex, 'hex');
  const derived = crypto.scryptSync(password, salt, 64);
  if (keyBuf.length !== derived.length) return false;
  return crypto.timingSafeEqual(keyBuf, derived);
}

function getUsersIndex() {
  return readJSON(USERS_INDEX_FILE, {});
}

function getUserById(id) {
  const file = path.join(USERS_DIR, `${id}.json`);
  const user = readJSON(file, null);
  if (!user) return null;
  if ((user.schemaVersion || 0) < CURRENT_SCHEMA_VERSION) {
    const migrated = migrateUserRecord(user);
    atomicWriteJSON(file, migrated);
    return migrated;
  }
  return user;
}

function getUserByEmail(email) {
  const norm = String(email || '').trim().toLowerCase();
  const idx = getUsersIndex();
  const id = idx[norm];
  if (!id) return null;
  return getUserById(id);
}

function createUser({ email, password, name, role = 'student', targetBand = '7.0' }) {
  ensureDirs();
  const norm = String(email || '').trim().toLowerCase();
  const idx = getUsersIndex();
  if (idx[norm]) {
    throw new Error('EMAIL_EXISTS');
  }
  const id = 'u_' + crypto.randomBytes(8).toString('hex');
  const user = migrateUserRecord({
    id,
    email: norm,
    name: String(name || 'Học viên').trim().slice(0, 60),
    role,
    targetBand,
    passwordHash: hashPassword(password),
    createdAt: new Date().toISOString()
  });
  atomicWriteJSON(path.join(USERS_DIR, `${id}.json`), user);
  idx[norm] = id;
  atomicWriteJSON(USERS_INDEX_FILE, idx);
  return user;
}

function saveUser(user) {
  const migrated = migrateUserRecord(user);
  atomicWriteJSON(path.join(USERS_DIR, `${migrated.id}.json`), migrated);
  return migrated;
}

function updatePassword(user, newPassword) {
  user.passwordHash = hashPassword(newPassword);
  return saveUser(user);
}

function listAllUsers() {
  ensureDirs();
  const idx = getUsersIndex();
  const users = [];
  for (const id of Object.values(idx)) {
    const u = getUserById(id);
    if (u) users.push(u);
  }
  return users;
}

function computeXP(progress) {
  const p = progress || {};
  const m = Array.isArray(p.mastered) ? p.mastered.length : 0;
  const d = Array.isArray(p.daysDone) ? p.daysDone.length : 0;
  const s = Array.isArray(p.speakingScores) ? p.speakingScores.length : 0;
  const e = Array.isArray(p.essays) ? p.essays.length : 0;
  const q = typeof p.bestQuiz === 'number' ? p.bestQuiz : 0;
  return (m * 10) + (d * 25) + (s * 5) + (e * 20) + Math.round(q / 2);
}

function getCenterVocab() {
  return readJSON(CENTER_VOCAB_FILE, []);
}

function addCenterVocab(item) {
  const list = getCenterVocab();
  list.unshift(item);
  atomicWriteJSON(CENTER_VOCAB_FILE, list);
  return list;
}

function getAnnouncements() {
  return readJSON(ANNOUNCEMENTS_FILE, []);
}

function addAnnouncement(item) {
  const list = getAnnouncements();
  list.unshift(item);
  atomicWriteJSON(ANNOUNCEMENTS_FILE, list.slice(0, 20));
  return list;
}

function runDailyBackupIfNeeded() {
  try {
    ensureDirs();
    const today = new Date().toISOString().slice(0, 10);
    const snapFile = path.join(BACKUPS_DIR, `snapshot-${today}.json`);
    if (fs.existsSync(snapFile)) return;
    const users = listAllUsers();
    atomicWriteJSON(snapFile, {
      date: today,
      userCount: users.length,
      centerVocab: getCenterVocab(),
      users
    });
  } catch (e) {}
}

function ensureDefaultAdmin() {
  ensureDirs();
  const adminEmail = (process.env.ADMIN_EMAIL || 'admin@hqmthub.local').toLowerCase();
  const adminPass = process.env.ADMIN_PASSWORD || 'Admin@2026!';
  if (!getUserByEmail(adminEmail)) {
    try {
      createUser({
        email: adminEmail,
        password: adminPass,
        name: 'Quản trị HQMT • English Hub',
        role: 'admin',
        targetBand: '8.5'
      });
    } catch (e) {}
  }
}

module.exports = {
  DATA_DIR,
  CURRENT_SCHEMA_VERSION,
  ensureDirs,
  ensureDefaultAdmin,
  runDailyBackupIfNeeded,
  defaultProgress,
  migrateUserRecord,
  getUserById,
  getUserByEmail,
  createUser,
  saveUser,
  updatePassword,
  listAllUsers,
  computeXP,
  getCenterVocab,
  addCenterVocab,
  getAnnouncements,
  addAnnouncement,
  verifyPassword
};
